import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, index: true },
    userMessage: { type: String, required: true },
    assistantMessage: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Chat", chatSchema);
