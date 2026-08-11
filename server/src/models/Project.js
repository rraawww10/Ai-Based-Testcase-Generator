import mongoose from "mongoose";

const routeSchema = new mongoose.Schema(
  {
    method: String,
    path: String,
    file: String
  },
  { _id: false }
);

const namedFileSchema = new mongoose.Schema(
  {
    name: String,
    file: String
  },
  { _id: false }
);

const folderEntrySchema = new mongoose.Schema(
  {
    path: String,
    type: String
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    projectName: { type: String, required: true, trim: true, default: "Untitled project" },
    repositoryUrl: { type: String, trim: true },
    repositorySummary: { type: String, default: "" },
    detectedTechnologies: [{ type: String }],
    analysis: {
      routes: [routeSchema],
      models: [namedFileSchema],
      services: [namedFileSchema],
      folderStructure: [folderEntrySchema],
      architectureSummary: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
