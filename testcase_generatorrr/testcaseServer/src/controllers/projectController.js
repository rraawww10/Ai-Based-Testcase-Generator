import * as projectService from "../services/projectService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.user._id, req.body);
  res.status(201).json({ project });
});

export const listProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.listProjects(req.user._id);
  res.json({ projects });
});

export const getProject = asyncHandler(async (req, res) => {
  res.json(await projectService.getProjectDetails(req.user._id, req.params.id));
});
