import { completeWithGroq } from "./groqClient.js";
import { buildTestGenerationPrompt } from "./promptBuilder.js";

export const generateTestsWithAI = async ({ project, memory, input }) => {
  const messages = buildTestGenerationPrompt({ project, memory, input });
  const content = await completeWithGroq({ messages, temperature: 0.2 });

  if (content) {
    return { content, model: process.env.GROQ_MODEL || "groq" };
  }

  return {
    model: "local-fallback",
    content: [
      `# ${input.generationType.toUpperCase()} Test Plan`,
      "",
      "## Strategy",
      `Focus on ${input.testingGoal}. Use the detected stack: ${(project.detectedTechnologies || []).join(", ") || "unknown"}.`,
      "",
      "## Test Cases",
      "1. Validate the happy path with representative input.",
      "2. Validate missing or malformed required fields.",
      "3. Validate authorization and ownership boundaries.",
      "4. Validate persistence side effects and response shape.",
      "5. Validate error handling for downstream service failures.",
      "",
      "## Mock Data",
      "Create realistic fixtures for authenticated users, projects, API payloads, and failure responses.",
      "",
      "## Expected Outputs",
      "Assertions should verify status codes, returned data shape, database changes, and user-visible error messages.",
      "",
      "## Edge Cases",
      "- Empty payloads",
      "- Duplicate records",
      "- Invalid object IDs",
      "- Network timeouts",
      "- Large repository inputs",
      "",
      "## Implementation Notes",
      "Set GROQ_API_KEY in server/.env to enable full AI-generated test content."
    ].join("\n")
  };
};
