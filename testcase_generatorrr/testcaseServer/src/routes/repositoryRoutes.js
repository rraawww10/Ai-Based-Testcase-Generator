import express from "express";
import { importGithub, uploadRepository } from "../controllers/repositoryController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { uploadZip } from "../middlewares/uploadMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { githubImportValidator } from "../validators/requestValidators.js";

const router = express.Router();

router.use(protect);
router.post("/upload", uploadZip.single("repository"), uploadRepository);
router.post("/github", validate(githubImportValidator), importGithub);

export default router;
