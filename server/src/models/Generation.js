import mongoose from "mongoose";

const generationSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, index: true },
    generationType: { type: String, required: true },
    testingGoal: { type: String, default: "" },
    generatedContent: { type: String, required: true },
    qualityScore: { type: Number, default: 0 },
    feedback: {
      status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
      rating: { type: Number, min: 0, max: 5, default: 0 },
      notes: { type: String, default: "" }
    },
    metadata: {
      model: String,
      usedMemoryCount: Number
    }
  },
  { timestamps: true }
);

export default mongoose.model("Generation", generationSchema);
