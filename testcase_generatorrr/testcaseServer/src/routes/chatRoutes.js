import express from "express";
import { chat } from "../controllers/chatController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { chatValidator } from "../validators/requestValidators.js";

const router = express.Router();

router.post("/", protect, validate(chatValidator), chat);

export default router;
