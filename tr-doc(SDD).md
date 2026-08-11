# tr-doc(SDD)

# Spec Driven Development — Technical Reading Document

## Building an AI-Powered Test-Case Generator with SDD

---

## Table of Contents

1. [Slide 1: Introduction and Session Flow](#slide-1-introduction-and-session-flow)
2. [Slide 2: What Spec Driven Development Means](#slide-2-what-spec-driven-development-means)
3. [Slide 3: Why SDD Matters](#slide-3-why-sdd-matters)
4. [Slide 4: What You Are Going to Build Today](#slide-4-what-you-are-going-to-build-today)
5. [Slide 5: The Parameters of a Good Specification](#slide-5-the-parameters-of-a-good-specification)
6. [Slide 6: Complete Specification — Project Overview and Tech Stack](#slide-6-complete-specification--project-overview-and-tech-stack)
7. [Slide 7: Complete Specification — Authentication, Projects, and Repository Analysis](#slide-7-complete-specification--authentication-projects-and-repository-analysis)
8. [Slide 8: Complete Specification — AI Generation, Memory, Feedback, Chat, and Export](#slide-8-complete-specification--ai-generation-memory-feedback-chat-and-export)
9. [Slide 9: Complete Specification — Frontend Pages](#slide-9-complete-specification--frontend-pages)
10. [Slide 10: Complete Specification — Backend Architecture and Database Collections](#slide-10-complete-specification--backend-architecture-and-database-collections)
11. [Slide 11: Complete Specification — API Endpoints](#slide-11-complete-specification--api-endpoints)
12. [Slide 12: Complete Specification — Folder Structure and Development Phases](#slide-12-complete-specification--folder-structure-and-development-phases)
13. [Slide 13: Complete Specification — UI, Security, Outcome, and Codex Instructions](#slide-13-complete-specification--ui-security-outcome-and-codex-instructions)
14. [Slide 14: Where Each Specification Parameter Shows Up](#slide-14-where-each-specification-parameter-shows-up)
15. [Slide 15: Setting Up Codex Chat or GitHub Copilot in VS Code](#slide-15-setting-up-codex-chat-or-github-copilot-in-vs-code)
16. [Slide 16: How to Properly Write Specs for AI Coding Agents](#slide-16-how-to-properly-write-specs-for-ai-coding-agents)
17. [Slide 17: How to Build the Project Using the Specification](#slide-17-how-to-build-the-project-using-the-specification)
18. [Slide 18: Why a Single Spec Is Not Enough](#slide-18-why-a-single-spec-is-not-enough)
19. [Slide 19: Closing Thought](#slide-19-closing-thought)

---

## Slide 1: Introduction and Session Flow

### Spec Driven Development

### Building an AI-Powered Test-Case Generator with SDD

This reading material explains how to use Spec Driven Development to build a full-stack AI-powered Test Case Generator. The aim is practical. After reading this, you should be able to take the project specification provided here, hand it to an AI coding agent inside VS Code, and produce the same kind of working full-stack application.

### Session Flow

1. What Spec Driven Development Means
2. Why SDD Matters
3. What You Are Going to Build Today
4. The Parameters of a Good Specification
5. Setting Up Codex Chat or GitHub Copilot in VS Code
6. How to Properly Write Specs for AI Coding Agents
7. How to Build the Project Using the Specification
8. Why a Single Spec Is Not Enough

---

## Slide 2: What Spec Driven Development Means

Spec Driven Development, often shortened to SDD, is a development approach where the specification is written before any code is produced. The core principle is simple: **Specification first, Code second.**

In traditional development, a developer often opens an editor and starts writing code with only a rough idea of the requirements. In SDD, the developer pauses before writing code and writes a complete document that explains what the product does, who it is for, which technologies are being used, which features must exist, which pages and data models are required, how authentication and AI calls should work, how the project should be organized, and how the final product should be verified.

Once this specification is complete, the actual implementation is generated from it. The specification acts as the single source of truth for the entire build. Whenever the agent is unsure, it returns to the spec rather than guessing.

---

## Slide 3: Why SDD Matters

SDD matters most when you are working with AI coding agents. A vague prompt produces vague code. If you ask an AI to "build me a test case generator", the agent has to guess everything, and it usually picks random libraries, skips authentication, invents API routes, and produces a frontend that does not match the backend.

A clear specification eliminates almost all of this. The agent has a fixed contract to follow, so it stops drifting between prompts, stops hallucinating endpoints that do not exist, and produces code that is easier to maintain. The specification also doubles as documentation, which means new contributors can read it and understand the project without reading every file.

For a small weekend prototype, prompt-based exploration is fine. For a full-stack project with authentication, repository scanning, embeddings, AI generation, chat, and exports, SDD is essential.

---

## Slide 4: What You Are Going to Build Today

Today you are going to build a full-stack AI-powered application called the AI-Powered Test-Case Generator. It is a developer-focused workspace where a user can sign up, create a project, upload a repository or connect a GitHub repository, and have an AI generate intelligent test cases for that codebase.

The platform analyses the repository, detects the frontend and backend frameworks, identifies routes and database models, and uses that context to generate unit tests, integration tests, API tests, edge-case tests, validation tests, and negative tests. Every generation is editable, regeneratable, and exportable as Markdown, PDF, or JSON. An AI chat assistant lets the user ask follow-up questions about the generated tests, and a memory embedding layer stores past generations so that future outputs keep improving.

The stack is React with Vite, Tailwind, Zustand, and Axios on the frontend, and Node.js, Express, MongoDB, and Mongoose on the backend, with Groq powering the AI calls and MongoDB storing the vector embeddings. The end result should feel like modern AI developer tooling: clean, dark-mode-friendly, and responsive.

---

## Slide 5: The Parameters of a Good Specification

Not every document qualifies as a good spec. A specification that an AI can reliably build from should meet a few quality bars:

- **Clarity** — every sentence has one meaning, with no vague words like "etc." or "and so on".
- **Completeness** — product purpose, stack, features, pages, data models, routes, folder structure, and verification are all covered.
- **Consistency** — names used in the frontend match the names used in the backend.
- **Concrete technology choices** — the stack is named explicitly, not described in general terms.
- **Structured sections** — related information lives under clear headings that are easy to scan.
- **Phased delivery** — the build is broken into reviewable phases instead of one giant deliverable.
- **Authoritative tone** — words like "must" and "should" are preferred over soft suggestions.

The specification below for the AI-Powered Test Case Generator was written with these parameters in mind. Read it as a reference, then look at the short notes at the end of this section that map each parameter back to where it shows up in the spec.

### Important SDD Spec Topics to Include in Every Project

These topics are highlighted in the AI-Powered Test Case Generator specification, but they are not limited to this project. When creating any project using SDD, the specification should clearly mention these common sections:

- **Project Overview**
- **Tech Stack**
- **Core Features**
- **Authentication**
- **Frontend Pages**
- **Backend Architecture**
- **Database Collections**
- **API Endpoints**
- **Folder Structure**
- **Development Phases**
- **UI and UX Requirements**
- **Security Requirements**
- **Final Expected Outcome**

---

## Slide 6: Complete Specification — Project Overview and Tech Stack

### Project Overview

Build a full-stack AI-powered platform that generates intelligent test cases using user prompts, repository context, uploaded code, API definitions, historical generations, and AI memory embeddings. The platform must help developers automatically generate unit tests, integration tests, API tests, edge-case tests, validation tests, and negative test cases. The system must continuously improve generation quality through feedback loops, embedding memory, and prompt refinement.

### Tech Stack

Frontend uses React, Vite, Tailwind CSS, React Router, Axios, and Zustand. Backend uses Node.js, Express.js, MongoDB, Mongoose, and JWT authentication. AI integration is done through the Groq API using an OpenAI-compatible SDK. Vector embeddings are stored in MongoDB.

---

## Slide 7: Complete Specification — Authentication, Projects, and Repository Analysis

### Core Features

### Authentication

The authentication system must support signup, login, logout, JWT authentication, protected routes, and persistent sessions.

### Project Management

For project management, users must be able to create projects, upload repositories as ZIP files, connect GitHub repositories, view saved generations, and manage project workspaces.

### Repository Analysis

For repository analysis, the backend must scan repository files, detect the frontend framework, detect the backend framework, detect API routes, detect database models, detect services, and generate folder structure summaries. Supported ecosystems are React, Node.js, Express.js, MongoDB, JavaScript, and TypeScript.

---

## Slide 8: Complete Specification — AI Generation, Memory, Feedback, Chat, and Export

### AI Test Generation

For AI test generation, users provide a testing goal, a code snippet or repository, and optional testing instructions. The AI must generate unit tests, integration tests, API tests, edge-case tests, validation tests, mock data, and expected outputs. All generated outputs must be editable, support regeneration, and support export.

### Memory Embedding System

For the memory embedding system, the platform must store generated test cases, generate embeddings for each generation, retrieve similar historical generations, and improve future AI outputs through context retrieval.

### Feedback Loop

For the feedback loop, users must be able to approve, reject, rate, and regenerate generations. All feedback must be stored so future prompts can be optimized.

### AI Chat Assistant

The AI chat assistant must respond to questions such as "explain this test", "generate additional edge cases", "improve assertions", "identify missing tests", and "explain coverage gaps". It must use repository context, previous generations, and embedding retrieval to form its answers.

### Export System

The export system must support Markdown export, PDF export, JSON export, and copy-to-clipboard.

---

## Slide 9: Complete Specification — Frontend Pages

The landing page contains a hero section, a product introduction, a feature showcase, and authentication buttons.

Authentication is split into a signup page and a login page.

The dashboard displays all user projects, recent generations, project statistics, and empty states.

The project workspace contains the repository overview, generated tests, generation form, AI chat panel, export controls, and generation history.

The repository analysis view displays detected technologies, detected routes, the folder structure, and an architecture summary.

---

## Slide 10: Complete Specification — Backend Architecture and Database Collections

### Backend Architecture

The routes layer is responsible for API routing, middleware usage, and request validation. The controllers layer handles requests and formats responses. The services layer is responsible for AI orchestration, repository analysis, embedding workflows, and test generation logic. The AI engine is responsible for prompt construction, context retrieval, generation refinement, and AI communication.

### Database Collections

- **Users** — name, email, password, createdAt.
- **Projects** — userId, projectName, repositoryUrl, repositorySummary, detectedTechnologies, createdAt.
- **Generations** — projectId, generationType, generatedContent, qualityScore, feedback, createdAt.
- **Embeddings** — projectId, embedding, content, metadata.
- **Chats** — projectId, userMessage, assistantMessage, createdAt.

---

## Slide 11: Complete Specification — API Endpoints

- **POST /api/auth/signup** — create account.
- **POST /api/auth/login** — log in.
- **POST /api/projects** — create a project.
- **GET /api/projects** — list projects.
- **GET /api/projects/:id** — get project details.
- **POST /api/repositories/upload** — upload a ZIP repository.
- **POST /api/repositories/github** — import a GitHub repository.
- **POST /api/generate/tests** — generate test cases.
- **POST /api/generate/regenerate** — regenerate test cases.
- **POST /api/chat** — project-aware AI assistant.
- **GET /api/export/markdown/:projectId** — Markdown export.
- **GET /api/export/pdf/:projectId** — PDF export.
- **GET /api/export/json/:projectId** — JSON export.

---

## Slide 12: Complete Specification — Folder Structure and Development Phases

### Folder Structure

The frontend root is `client/src/` and contains folders for api, components, pages, store, hooks, layouts, routes, and utils. The backend root is `server/src/` and contains folders for config, routes, controllers, services, middlewares, models, ai, embeddings, parsing, utils, and validators.

### Development Phases

- **Phase 1** — frontend and backend initialization, MongoDB connection, and authentication system.
- **Phase 2** — dashboard, project CRUD, and repository upload.
- **Phase 3** — file scanning, technology detection, and architecture summaries.
- **Phase 4** — prompt system, AI integration, test generation, and regeneration.
- **Phase 5** — embedding generation, semantic retrieval, and historical context enhancement.
- **Phase 6** — AI chat assistant, Markdown export, PDF export, and JSON export.

---

## Slide 13: Complete Specification — UI, Security, Outcome, and Codex Instructions

### UI and UX Requirements

The UI must support dark mode, be fully responsive, include loading states and skeleton loaders, include syntax-highlighted code blocks, support editable generated content, and use a clean developer-focused design.

### Security Requirements

The application must hash passwords, validate JWT tokens, sanitize uploads, validate repository URLs, secure environment variables, prevent prompt injection, and validate request payloads.

### Final Expected Outcome

The completed platform must intelligently understand repositories, generate high-quality test cases, improve generation quality over time, support AI-assisted QA workflows, and scale to support developer productivity workflows. The final application should feel like modern AI developer tooling.

### Codex Implementation Instructions

The AI coding agent must build the application phase by phase, follow the folder structure strictly, maintain modular architecture, generate production-grade code, use reusable abstractions, implement scalable React architecture, maintain REST API consistency, implement proper error handling, use environment variables properly, keep AI logic separated from controllers, implement clean service layers, and keep the codebase readable and maintainable. Implementation priorities are scalability, maintainability, readability, developer experience, and clean architecture.

---

## Slide 14: Where Each Specification Parameter Shows Up

Looking at the spec above, you can see how the parameters of a good specification appear in practice.

The Project Overview and Final Expected Outcome sections demonstrate clarity, because they describe the product in single-meaning sentences.

Completeness comes from the combination of stack, features, pages, database collections, API endpoints, and verification — there is no major area left undefined.

Consistency is visible in the way every collection field, route parameter, and frontend store name uses the same casing and naming convention across sections.

The Tech Stack section locks down concrete technology choices instead of leaving them open.

The whole document is laid out under structured sections with clear headings, which makes it easy for both a human reader and an AI agent to scan.

The Development Phases section enforces phased delivery, breaking a large build into six reviewable checkpoints.

And the language throughout uses an authoritative tone — "must", "should", and "is required" — instead of soft suggestions that an AI might silently drop.

---

## Slide 15: Setting Up Codex Chat or GitHub Copilot in VS Code

To build this project using SDD, you need an AI coding agent inside VS Code that can read your specification, edit files in your workspace, and run commands. Two practical options are Codex Chat and GitHub Copilot Chat.

### Using Codex Chat

1. Install VS Code if it is not already on your machine.
2. Install the Codex extension from the marketplace and sign in.
3. Open an empty folder, for example `testcase-generator`, and trust the workspace.
4. Create a file named `spec.md` at the root of the project.
5. Paste the complete specification from Section 4 into `spec.md`.
6. Open the Codex chat panel and ask it to read `spec.md`.
7. Ask Codex to summarize the project back to you before writing any code. If the summary is wrong, the spec is wrong and should be fixed first.
8. Ask Codex to propose the folder structure, review it, and only then proceed to phase-by-phase coding.

### Using GitHub Copilot Chat

1. Install the GitHub Copilot and Copilot Chat extensions from the marketplace.
2. Sign in with a GitHub account that has Copilot access.
3. Open the same empty folder and create `spec.md` exactly as above.
4. Open the Copilot Chat panel and pin or reference `spec.md` so Copilot treats it as the source of truth.
5. Ask Copilot to summarize the spec, propose the folder structure, and then build phase by phase.

In both cases the workflow is identical. The agent never starts coding until it has read and summarized the spec, and you only move from one phase to the next after verifying the previous phase actually works.

---

## Slide 16: How to Properly Write Specs for AI Coding Agents

When you sit down to write a specification for an AI coding agent, keep these short guidelines in mind:

- Start by naming the product and stating who the primary user is.
- Lock the stack early, before describing any features.
- Phrase features as user actions, not abstract system capabilities.
- Define every data model with explicit fields.
- Define every API route with its method, path, and a one-line description.
- Show the folder structure so the agent knows where each file belongs.
- Describe each page in terms of what the user sees and can do.
- List required environment variables for both frontend and backend.
- Break the build into phases that each end in a runnable checkpoint.
- End with verification steps that describe exactly what "working" looks like.
- Avoid pasting code into the spec — the spec is a contract, not an implementation.
- Iterate on the spec first; only then bring the code back in line with it.

A specification written this way reads almost like an engineering requirements document, which is the point.

---

## Slide 17: How to Build the Project Using the Specification

Once the specification from Section 4 is saved as `spec.md` in your project root, the build follows a predictable rhythm. You open the agent chat panel, point it at `spec.md`, and ask it to read and summarize the entire document. If the summary matches your intent, you ask the agent to scaffold the folder structure and create the empty `client/` and `server/` skeletons before any real code is written.

From there, work moves phase by phase. In Phase 1 the agent initializes the frontend and backend, connects to MongoDB, and implements signup, login, and JWT-protected routes. You run the result and confirm authentication works end to end. In Phase 2 the agent builds the dashboard, project CRUD, and repository upload, and you verify that creating a project and uploading a ZIP both succeed. In Phase 3 the agent implements repository scanning, technology detection, and the architecture summary view. In Phase 4 it wires up the Groq API and the test generation and regeneration flows. In Phase 5 it adds embedding storage and similarity retrieval so historical generations begin to influence new outputs. In Phase 6 it adds the AI chat assistant and all three exports — Markdown, PDF, and JSON.

The build is only considered complete after a full end-to-end check: signing up, logging in, creating a project, uploading a repository, generating tests, regenerating a test, asking the chat assistant a question, and exporting the results. Every step in that list must succeed.

Throughout the build, the agent should be reminded to treat `spec.md` as the source of truth, keep client and server code separated, use environment variables for secrets, keep frontend API calls aligned with backend responses, and report which files were created or changed after each phase.

---

## Slide 18: Why a Single Spec Is Not Enough

Even with a well-written specification, the agent will rarely produce a fully working product on the first pass. SDD is not a magic wand. A few features will always need targeted follow-up prompts — short, focused mini-specs that fix one specific behavior at a time.

These follow-ups should be treated as small spec updates rather than random "fix this" prompts. Each one should name the exact feature that is broken, describe the expected behavior in one or two sentences, mention any inputs the feature should accept, and reference a screenshot if the issue is visual. Scope is important — the prompt should ask the agent to fix only that specific area without refactoring unrelated code.

While building the Autonomous Test Case Generator, for example, the Repository Context feature did not work after the first pass. Uploading a ZIP file did not feed the repository content into the generation pipeline, and the GitHub link path had the same problem. A short follow-up mini-spec was written that named the feature, described the expected behavior for both the ZIP upload and the GitHub link, and pointed the agent at the existing UI so the fix would respect the current layout. That single follow-up was enough for the agent to repair the missing wiring between the upload endpoint and the analysis service.

The same pattern applies to any other gap that appears during the build. An export edge case, a dark-mode style issue, a missing loading state — each one becomes a short mini-spec. Over a full build you can expect several of these. This is normal. SDD does not eliminate iteration; it just makes each iteration cheaper and more targeted.

---

## Slide 19: Closing Thought

Spec Driven Development turns the AI coding agent from a guess-driven assistant into a contract-driven builder. The specification is the contract. The clearer the contract, the closer the generated product comes to what you actually wanted. Write the spec well, hand it to the agent, build in phases, verify each phase, and patch the gaps with short focused mini-specs. That is the entire workflow, and it is enough to build a real, full-stack AI product like the Ai-Powered Test-Case Generator.
