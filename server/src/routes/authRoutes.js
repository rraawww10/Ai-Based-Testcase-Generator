import express from "express";
import { login, me, signup } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { loginValidator, signupValidator } from "../validators/requestValidators.js";

const router = express.Router();

router.post("/signup", validate(signupValidator), signup);
router.post("/login", validate(loginValidator), login);
router.get("/me", protect, me);

export default router;
