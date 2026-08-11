import Chat from "../models/Chat.js";
import { answerWithAI } from "../ai/chatAgent.js";
import { retrieveSimilarMemory } from "../embeddings/memoryService.js";
import { getProjectForUser } from "./projectService.js";

export const createChatResponse = async (userId, input) => {
  const project = await getProjectForUser(userId, input.projectId);
  const [memory, history] = await Promise.all([
    retrieveSimilarMemory({ projectId: project._id, query: input.message, limit: 4 }),
    Chat.find({ projectId: project._id }).sort({ createdAt: -1 }).limit(6)
  ]);
  const aiResult = await answerWithAI({ project, memory, history: history.reverse(), message: input.message });
  return Chat.create({
    projectId: project._id,
    userMessage: input.message,
    assistantMessage: aiResult.content
  });
};
