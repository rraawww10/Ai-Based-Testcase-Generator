import express from "express";
import { exportJson, exportMarkdown, exportPdf } from "../controllers/exportController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/markdown/:projectId", exportMarkdown);
router.get("/pdf/:projectId", exportPdf);
router.get("/json/:projectId", exportJson);

export default router;
