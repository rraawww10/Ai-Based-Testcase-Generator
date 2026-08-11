import mongoose from "mongoose";

const embeddingSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, index: true },
    embedding: [{ type: Number, required: true }],
    content: { type: String, required: true },
    metadata: {
      source: String,
      generationId: mongoose.Schema.Types.ObjectId,
      generationType: String,
      qualityScore: Number
    }
  },
  { timestamps: true }
);

export default mongoose.model("Embedding", embeddingSchema);
