import * as generationService from "../services/generationService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const generateTests = asyncHandler(async (req, res) => {
  const generation = await generationService.generateTests(req.user._id, req.body);
  res.status(201).json({ generation });
});

export const regenerateTests = asyncHandler(async (req, res) => {
  const generation = await generationService.regenerateTests(req.user._id, req.body);
  res.status(201).json({ generation });
});

export const updateFeedback = asyncHandler(async (req, res) => {
  const generation = await generationService.updateGenerationFeedback({
    userId: req.user._id,
    generationId: req.params.id,
    feedback: req.body
  });
  res.json({ generation });
});
