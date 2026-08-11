import { containsPromptInjection, isLikelyGithubUrl, sanitizeText } from "../utils/security.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fail = (errors) => ({ ok: false, errors });
const pass = (value) => ({ ok: true, value });

export const signupValidator = (body) => {
  const value = {
    name: sanitizeText(body.name),
    email: sanitizeText(body.email).toLowerCase(),
    password: String(body.password || "")
  };
  const errors = {};
  if (!value.name) errors.name = "Name is required";
  if (!emailPattern.test(value.email)) errors.email = "A valid email is required";
  if (value.password.length < 8) errors.password = "Password must be at least 8 characters";
  return Object.keys(errors).length ? fail(errors) : pass(value);
};

export const loginValidator = (body) => {
  const value = {
    email: sanitizeText(body.email).toLowerCase(),
    password: String(body.password || "")
  };
  const errors = {};
  if (!emailPattern.test(value.email)) errors.email = "A valid email is required";
  if (!value.password) errors.password = "Password is required";
  return Object.keys(errors).length ? fail(errors) : pass(value);
};

export const projectValidator = (body) => {
  const value = {
    projectName: sanitizeText(body.projectName),
    repositoryUrl: sanitizeText(body.repositoryUrl || "")
  };
  const errors = {};
  if (!value.projectName) errors.projectName = "Project name is required";
  if (value.repositoryUrl && !isLikelyGithubUrl(value.repositoryUrl)) {
    errors.repositoryUrl = "Repository URL must be a GitHub repository URL";
  }
  return Object.keys(errors).length ? fail(errors) : pass(value);
};

export const githubImportValidator = (body) => {
  const value = {
    projectId: sanitizeText(body.projectId),
    repositoryUrl: sanitizeText(body.repositoryUrl),
    branch: sanitizeText(body.branch || "main")
  };
  const errors = {};
  if (!value.projectId) errors.projectId = "Project ID is required";
  if (!isLikelyGithubUrl(value.repositoryUrl)) errors.repositoryUrl = "Repository URL must be a GitHub repository URL";
  return Object.keys(errors).length ? fail(errors) : pass(value);
};

export const generationValidator = (body) => {
  const value = {
    projectId: sanitizeText(body.projectId),
    generationType: sanitizeText(body.generationType || "unit"),
    testingGoal: sanitizeText(body.testingGoal),
    codeSnippet: sanitizeText(body.codeSnippet || ""),
    instructions: sanitizeText(body.instructions || "")
  };
  const errors = {};
  if (!value.projectId) errors.projectId = "Project ID is required";
  if (!value.testingGoal) errors.testingGoal = "Testing goal is required";
  if (containsPromptInjection(`${value.testingGoal} ${value.instructions}`)) {
    errors.instructions = "Prompt injection-like instructions are not allowed";
  }
  return Object.keys(errors).length ? fail(errors) : pass(value);
};

export const regenerateValidator = (body) => {
  const value = {
    generationId: sanitizeText(body.generationId),
    instructions: sanitizeText(body.instructions || "")
  };
  const errors = {};
  if (!value.generationId) errors.generationId = "Generation ID is required";
  if (containsPromptInjection(value.instructions)) errors.instructions = "Prompt injection-like instructions are not allowed";
  return Object.keys(errors).length ? fail(errors) : pass(value);
};

export const chatValidator = (body) => {
  const value = {
    projectId: sanitizeText(body.projectId),
    message: sanitizeText(body.message)
  };
  const errors = {};
  if (!value.projectId) errors.projectId = "Project ID is required";
  if (!value.message) errors.message = "Message is required";
  if (containsPromptInjection(value.message)) errors.message = "Prompt injection-like messages are not allowed";
  return Object.keys(errors).length ? fail(errors) : pass(value);
};
