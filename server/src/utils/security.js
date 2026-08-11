import path from "path";

const BLOCKED_PROMPT_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /reveal\s+(system|developer)\s+prompt/i,
  /exfiltrate|leak\s+secrets/i
];

export const sanitizeText = (value = "") =>
  String(value)
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/[<>]/g, "")
    .trim();

export const containsPromptInjection = (value = "") =>
  BLOCKED_PROMPT_PATTERNS.some((pattern) => pattern.test(String(value)));

export const safeFileName = (fileName = "repository.zip") => {
  const parsed = path.basename(fileName).replace(/[^a-zA-Z0-9._-]/g, "-");
  return parsed || "repository.zip";
};

export const isLikelyGithubUrl = (value = "") => {
  try {
    const url = new URL(value);
    return url.hostname === "github.com" && url.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
};
