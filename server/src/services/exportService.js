import PDFDocument from "pdfkit";
import Generation from "../models/Generation.js";
import { getProjectForUser } from "./projectService.js";

export const getProjectExportData = async (userId, projectId) => {
  const project = await getProjectForUser(userId, projectId);
  const generations = await Generation.find({ projectId: project._id }).sort({ createdAt: -1 });
  return { project, generations };
};

export const buildMarkdownExport = ({ project, generations }) => [
  `# ${project.projectName}`,
  "",
  "## Repository Summary",
  project.repositorySummary || "No repository analysis available.",
  "",
  "## Detected Technologies",
  (project.detectedTechnologies || []).map((item) => `- ${item}`).join("\n") || "- None detected",
  "",
  "## Generated Tests",
  ...generations.map((generation) => [
    "",
    `### ${generation.generationType} - ${generation.createdAt.toISOString()}`,
    "",
    generation.generatedContent
  ].join("\n"))
].join("\n");

export const streamPdfExport = ({ project, generations }, res) => {
  const doc = new PDFDocument({ margin: 48 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${project.projectName}-tests.pdf"`);
  doc.pipe(res);
  doc.fontSize(20).text(project.projectName);
  doc.moveDown();
  doc.fontSize(12).text(project.repositorySummary || "No repository analysis available.");
  generations.forEach((generation) => {
    doc.addPage();
    doc.fontSize(16).text(`${generation.generationType} tests`);
    doc.moveDown();
    doc.fontSize(10).text(generation.generatedContent, { lineGap: 3 });
  });
  doc.end();
};
