import Embedding from "../models/Embedding.js";
import { cosineSimilarity, createEmbedding } from "./vector.js";

export const storeGenerationEmbedding = async ({ projectId, generation }) => {
  const embedding = createEmbedding(generation.generatedContent);
  return Embedding.create({
    projectId,
    embedding,
    content: generation.generatedContent,
    metadata: {
      source: "generation",
      generationId: generation._id,
      generationType: generation.generationType,
      qualityScore: generation.qualityScore
    }
  });
};

export const retrieveSimilarMemory = async ({ projectId, query, limit = 4 }) => {
  const queryEmbedding = createEmbedding(query);
  const records = await Embedding.find({ projectId }).sort({ createdAt: -1 }).limit(80);

  return records
    .map((record) => ({
      content: record.content,
      metadata: record.metadata,
      score: cosineSimilarity(queryEmbedding, record.embedding)
    }))
    .sort((left, right) => right.score - left.score)
    .slice(0, limit);
};
