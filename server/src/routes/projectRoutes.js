import express from "express";
import { createProject, getProject, listProjects } from "../controllers/projectController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { projectValidator } from "../validators/requestValidators.js";

const router = express.Router();

router.use(protect);
router.post("/", validate(projectValidator), createProject);
router.get("/", listProjects);
router.get("/:id", getProject);

export default router;
