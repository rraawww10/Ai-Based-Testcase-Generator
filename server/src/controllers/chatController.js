import * as chatService from "../services/chatService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const chat = asyncHandler(async (req, res) => {
  const message = await chatService.createChatResponse(req.user._id, req.body);
  res.status(201).json({ message });
});
