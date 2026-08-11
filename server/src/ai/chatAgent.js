import { completeWithGroq } from "./groqClient.js";
import { buildChatPrompt } from "./promptBuilder.js";

export const answerWithAI = async ({ project, memory, history, message }) => {
  const content = await completeWithGroq({
    messages: buildChatPrompt({ project, memory, history, message }),
    temperature: 0.25
  });

  if (content) return { content, model: process.env.GROQ_MODEL || "groq" };

  return {
    model: "local-fallback",
    content:
      "I can help refine tests, edge cases, assertions, and coverage gaps once GROQ_API_KEY is configured. Based on the current project context, start by testing authentication, repository analysis parsing, generation persistence, feedback updates, and export formats."
  };
};
