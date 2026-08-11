import * as repositoryService from "../services/repositoryService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadRepository = asyncHandler(async (req, res) => {
  const project = await repositoryService.analyzeUploadedRepository({
    userId: req.user._id,
    projectId: req.body.projectId,
    file: req.file
  });
  res.json({ project });
});

export const importGithub = asyncHandler(async (req, res) => {
  const project = await repositoryService.importGithubRepository({
    userId: req.user._id,
    ...req.body
  });
  res.json({ project });
});
