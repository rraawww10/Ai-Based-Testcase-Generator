import fs from "fs/promises";
import AdmZip from "adm-zip";

const SOURCE_EXTENSIONS = [".js", ".jsx", ".ts", ".tsx", ".json", ".mjs", ".cjs"];
const IGNORED_PARTS = ["node_modules", ".git", "dist", "build", "coverage", ".next"];

const isSourceFile = (path) => SOURCE_EXTENSIONS.some((extension) => path.endsWith(extension));
const shouldIgnore = (path) => IGNORED_PARTS.some((part) => path.includes(`/${part}/`) || path.includes(`${part}/`));

const detectTechnologies = (files) => {
  const names = files.map((file) => file.path.toLowerCase());
  const content = files.map((file) => file.content).join("\n").toLowerCase();
  const tech = new Set();

  if (content.includes("react") || names.some((name) => name.endsWith(".jsx") || name.endsWith(".tsx"))) tech.add("React");
  if (content.includes("express")) tech.add("Express.js");
  if (content.includes("mongoose")) tech.add("MongoDB");
  if (names.some((name) => name.endsWith(".ts") || name.endsWith(".tsx") || name.includes("tsconfig"))) tech.add("TypeScript");
  if (names.some((name) => name.includes("package.json"))) tech.add("Node.js");
  if (names.some((name) => name.includes("vite.config"))) tech.add("Vite");
  if (content.includes("tailwind")) tech.add("Tailwind CSS");
  if (content.includes("axios")) tech.add("Axios");

  return Array.from(tech);
};

const detectRoutes = (files) => {
  const routePattern = /\.(get|post|put|patch|delete)\(\s*["'`]([^"'`]+)["'`]/gi;
  const routerPattern = /router\.(get|post|put|patch|delete)\(\s*["'`]([^"'`]+)["'`]/gi;
  const routes = [];

  files.forEach((file) => {
    [...file.content.matchAll(routePattern), ...file.content.matchAll(routerPattern)].forEach((match) => {
      routes.push({ method: match[1].toUpperCase(), path: match[2], file: file.path });
    });
  });

  return routes.slice(0, 80);
};

const detectModels = (files) =>
  files
    .filter((file) => /mongoose\.model|new\s+mongoose\.Schema|model\(/i.test(file.content))
    .map((file) => ({ name: file.path.split("/").pop()?.replace(/\.[^.]+$/, "") || "Model", file: file.path }))
    .slice(0, 40);

const detectServices = (files) =>
  files
    .filter((file) => /service/i.test(file.path) || /export\s+(const|async function|function).*(Service|service)/.test(file.content))
    .map((file) => ({ name: file.path.split("/").pop()?.replace(/\.[^.]+$/, "") || "Service", file: file.path }))
    .slice(0, 40);

const summarizeFolders = (entries) =>
  entries
    .filter((entry) => !shouldIgnore(entry.entryName))
    .slice(0, 220)
    .map((entry) => ({ path: entry.entryName, type: entry.isDirectory ? "directory" : "file" }));

export const analyzeZipRepository = async (zipPath) => {
  const zipBuffer = await fs.readFile(zipPath);
  const zip = new AdmZip(zipBuffer);
  const entries = zip.getEntries();
  const folderStructure = summarizeFolders(entries);
  const files = entries
    .filter((entry) => !entry.isDirectory && isSourceFile(entry.entryName) && !shouldIgnore(entry.entryName))
    .slice(0, 300)
    .map((entry) => ({
      path: entry.entryName,
      content: entry.getData().toString("utf8").slice(0, 15000)
    }));

  const detectedTechnologies = detectTechnologies(files);
  const routes = detectRoutes(files);
  const models = detectModels(files);
  const services = detectServices(files);
  const repositorySummary = [
    `${files.length} source/config files scanned.`,
    detectedTechnologies.length ? `Detected ${detectedTechnologies.join(", ")}.` : "No major framework detected.",
    routes.length ? `${routes.length} API routes found.` : "No API routes found.",
    models.length ? `${models.length} data models found.` : "No data models found.",
    services.length ? `${services.length} service files found.` : "No service files found."
  ].join(" ");

  return {
    repositorySummary,
    detectedTechnologies,
    routes,
    models,
    services,
    folderStructure,
    architectureSummary: `Repository appears to use ${detectedTechnologies.join(", ") || "a JavaScript/TypeScript stack"} with ${routes.length} route handlers, ${models.length} models, and ${services.length} service modules.`
  };
};
