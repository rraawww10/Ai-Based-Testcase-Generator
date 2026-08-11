import { buildMarkdownExport, getProjectExportData, streamPdfExport } from "../services/exportService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const exportMarkdown = asyncHandler(async (req, res) => {
  const data = await getProjectExportData(req.user._id, req.params.projectId);
  res.setHeader("Content-Type", "text/markdown");
  res.setHeader("Content-Disposition", `attachment; filename="${data.project.projectName}-tests.md"`);
  res.send(buildMarkdownExport(data));
});

export const exportJson = asyncHandler(async (req, res) => {
  res.json(await getProjectExportData(req.user._id, req.params.projectId));
});

export const exportPdf = asyncHandler(async (req, res) => {
  const data = await getProjectExportData(req.user._id, req.params.projectId);
  streamPdfExport(data, res);
});
