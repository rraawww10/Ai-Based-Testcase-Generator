import express from "express";
import { generateTests, regenerateTests, updateFeedback } from "../controllers/generationController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { generationValidator, regenerateValidator } from "../validators/requestValidators.js";

const router = express.Router();

router.use(protect);
router.post("/tests", validate(generationValidator), generateTests);
router.post("/regenerate", validate(regenerateValidator), regenerateTests);
router.patch("/:id/feedback", updateFeedback);

export default router;
