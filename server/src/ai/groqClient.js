import OpenAI from "openai";

export const getGroqClient = () => {
  if (!process.env.GROQ_API_KEY) return null;

  return new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
  });
};

export const completeWithGroq = async ({ messages, temperature = 0.25 }) => {
  const client = getGroqClient();
  if (!client) return null;

  const response = await client.chat.completions.create({
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    messages,
    temperature
  });

  return response.choices?.[0]?.message?.content || "";
};
