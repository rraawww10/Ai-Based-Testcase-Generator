import Generation from "../models/Generation.js";
import { generateTestsWithAI } from "../ai/testGenerator.js";
import { retrieveSimilarMemory, storeGenerationEmbedding } from "../embeddings/memoryService.js";
import { ApiError } from "../utils/ApiError.js";
import { getProjectForUser } from "./projectService.js";

export const generateTests = async (userId, input) => {
  const project = await getProjectForUser(userId, input.projectId);
  const memory = await retrieveSimilarMemory({
    projectId: project._id,
    query: `${input.testingGoal}\n${input.codeSnippet}\n${input.instructions}`
  });
  const aiResult = await generateTestsWithAI({ project, memory, input });

  const generation = await Generation.create({
    projectId: project._id,
    generationType: input.generationType,
    testingGoal: input.testingGoal,
    generatedContent: aiResult.content,
    qualityScore: memory.length ? 70 + Math.min(memory.length * 5, 20) : 65,
    metadata: { model: aiResult.model, usedMemoryCount: memory.length }
  });

  await storeGenerationEmbedding({ projectId: project._id, generation });
  return generation;
};

export const regenerateTests = async (userId, input) => {
  const previous = await Generation.findById(input.generationId);
  if (!previous) throw new ApiError(404, "Generation not found");
  const project = await getProjectForUser(userId, previous.projectId);

  return generateTests(userId, {
    projectId: project._id,
    generationType: previous.generationType,
    testingGoal: previous.testingGoal || "Improve the previous test generation",
    codeSnippet: previous.generatedContent,
    instructions: input.instructions || "Improve quality, assertions, edge cases, and maintainability."
  });
};

export const updateGenerationFeedback = async ({ userId, generationId, feedback }) => {
  const generation = await Generation.findById(generationId);
  if (!generation) throw new ApiError(404, "Generation not found");
  await getProjectForUser(userId, generation.projectId);

  generation.feedback = {
    status: feedback.status || generation.feedback.status,
    rating: Number(feedback.rating || generation.feedback.rating || 0),
    notes: feedback.notes || generation.feedback.notes
  };
  generation.qualityScore = Math.min(100, Math.max(0, generation.feedback.rating * 20));
  await generation.save();
  return generation;
};
