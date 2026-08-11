import axios from "axios";
import fs from "fs/promises";
import path from "path";
import Project from "../models/Project.js";
import { analyzeZipRepository } from "../parsing/repositoryParser.js";
import { ApiError } from "../utils/ApiError.js";
import { safeFileName } from "../utils/security.js";

const getAnalysisUpdate = (analysis, repositoryUrl = undefined) => {
  const update = {
    repositorySummary: analysis.repositorySummary,
    detectedTechnologies: analysis.detectedTechnologies,
    analysis: {
      routes: analysis.routes,
      models: analysis.models,
      services: analysis.services,
      folderStructure: analysis.folderStructure,
      architectureSummary: analysis.architectureSummary
    }
  };

  if (repositoryUrl !== undefined) {
    update.repositoryUrl = repositoryUrl;
  }

  return update;
};

const saveRepositoryAnalysis = async ({ userId, projectId, analysis, repositoryUrl }) => {
  const project = await Project.findOneAndUpdate(
    { _id: projectId, userId },
    { $set: getAnalysisUpdate(analysis, repositoryUrl) },
    { new: true }
  );

  if (!project) throw new ApiError(404, "Project not found");
  return project;
};

const parseGithubRepositoryUrl = (repositoryUrl) => {
  let url;
  try {
    url = new URL(repositoryUrl);
  } catch {
    throw new ApiError(400, "Repository URL must be a valid GitHub repository URL");
  }

  const [owner, rawRepo] = url.pathname.split("/").filter(Boolean);
  const repo = rawRepo?.replace(/\.git$/i, "");

  if (url.hostname !== "github.com" || !owner || !repo) {
    throw new ApiError(400, "Repository URL must be a GitHub repository URL");
  }

  return { owner, repo };
};

const getGithubHeaders = () => {
  const headers = {
    "User-Agent": "testforge-ai-repository-importer",
    Accept: "application/vnd.github+json"
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
};

const encodePathSegments = (value) =>
  String(value)
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");

const getDefaultGithubBranch = async ({ owner, repo }) => {
  const response = await axios.get(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: getGithubHeaders(),
    timeout: 15000
  });

  return response.data?.default_branch;
};

const downloadGithubZip = async ({ owner, repo, branch }) => {
  const requestedBranch = String(branch || "").trim();
  const candidates = [];

  if (requestedBranch) candidates.push(requestedBranch);

  try {
    const defaultBranch = await getDefaultGithubBranch({ owner, repo });
    if (defaultBranch && !candidates.includes(defaultBranch)) candidates.push(defaultBranch);
  } catch {
    if (!candidates.includes("main")) candidates.push("main");
    if (!candidates.includes("master")) candidates.push("master");
  }

  let lastError;
  for (const candidate of candidates) {
    try {
      const ref = encodePathSegments(`refs/heads/${candidate}`);
      const zipUrl = `https://codeload.github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/zip/${ref}`;
      const response = await axios.get(zipUrl, {
        responseType: "arraybuffer",
        headers: getGithubHeaders(),
        timeout: 30000
      });
      return { data: response.data, branch: candidate };
    } catch (error) {
      lastError = error;
      if (error.response?.status && error.response.status !== 404) break;
    }
  }

  const status = lastError?.response?.status;
  if (status === 404) {
    throw new ApiError(404, "GitHub repository or branch was not found");
  }

  throw new ApiError(502, "Unable to download GitHub repository");
};

export const analyzeUploadedRepository = async ({ userId, projectId, file }) => {
  const project = await Project.exists({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");
  if (!file?.path) throw new ApiError(400, "Repository ZIP is required");

  try {
    const analysis = await analyzeZipRepository(file.path);
    return await saveRepositoryAnalysis({ userId, projectId, analysis });
  } finally {
    await fs.unlink(file.path).catch(() => null);
  }
};

export const importGithubRepository = async ({ userId, projectId, repositoryUrl, branch }) => {
  const project = await Project.exists({ _id: projectId, userId });
  if (!project) throw new ApiError(404, "Project not found");

  const { owner, repo } = parseGithubRepositoryUrl(repositoryUrl);
  const response = await downloadGithubZip({ owner, repo, branch });
  await fs.mkdir("uploads", { recursive: true });
  const zipPath = path.join("uploads", `${Date.now()}-${safeFileName(`${owner}-${repo}-${response.branch}.zip`)}`);

  try {
    await fs.writeFile(zipPath, response.data);
    const analysis = await analyzeZipRepository(zipPath);
    return await saveRepositoryAnalysis({ userId, projectId, analysis, repositoryUrl });
  } finally {
    await fs.unlink(zipPath).catch(() => null);
  }
};
