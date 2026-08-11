Autonomous Test Case Generator — SDD Implementation Specification
1. Project Overview
Build a full-stack AI-powered platform that generates intelligent test cases using:

user prompts
repository context
uploaded code
API definitions
historical generations
AI memory embeddings

The platform should help developers automatically generate:

unit tests
integration tests
API tests
edge-case tests
validation tests
negative test cases

The system must continuously improve generation quality using:

feedback loops
embedding memory
prompt refinement


2. Tech Stack
Frontend
React
Vite
Tailwind CSS
React Router
Axios
Zustand
Backend
Node.js
Express.js
MongoDB
Mongoose
JWT Authentication
AI Integration
Groq API
OpenAI-compatible SDK
Embeddings
vector embeddings using MongoDB storage


3. Core Features
Authentication
The application must support:
signup
login
logout
JWT authentication
protected routes
persistent sessions
Project Management

Users must be able to:

create projects
upload repositories as ZIP files
connect GitHub repositories
view saved generations
manage project workspaces
Repository Analysis

The backend must:

scan repository files
detect frontend framework
detect backend framework
detect API routes
detect database models
detect services
generate folder structure summaries

Supported ecosystems:

React
Node.js
Express.js
MongoDB
JavaScript
TypeScript
AI Test Generation

Users should provide:

testing goal
code snippet or repository
optional testing instructions

The AI must generate:

unit tests
integration tests
API tests
edge-case tests
validation tests
mock data
expected outputs

Generated outputs must:

be editable
support regeneration
support export
Memory Embedding System

The system must:

store generated test cases
generate embeddings for generations
retrieve similar historical generations
improve future AI outputs using context retrieval
Feedback Loop

Users must be able to:

approve generations
reject generations
rate generations
regenerate outputs

The system should store feedback for future prompt optimization.

AI Chat Assistant

Users must be able to ask:

explain this test
generate additional edge cases
improve assertions
identify missing tests
explain coverage gaps

The AI assistant should respond using:

repository context
previous generations
embedding retrieval
Export System

The platform must support:

Markdown export
PDF export
JSON export
copy-to-clipboard


4. Frontend Pages
Landing Page
Contains:
hero section
product introduction
feature showcase
authentication buttons
Authentication Pages

Includes:

signup page
login page
Dashboard

Displays:

all user projects
recent generations
project statistics
empty states
Project Workspace

Contains:

repository overview
generated tests
generation form
AI chat panel
export controls
generation history
Repository Analysis View

Displays:

detected technologies
detected routes
folder structure
architecture summary


5. Backend Architecture
Routes Layer

Responsibilities:

API routing
middleware usage
request validation
Controllers Layer

Responsibilities:

request handling
response formatting
Services Layer

Responsibilities:

AI orchestration
repository analysis
embedding workflows
test generation logic
AI Engine

Responsibilities:

prompt construction
context retrieval
generation refinement
AI communication


6. Database Collections
Users

Fields:

name
email
password
createdAt
Projects

Fields:

userId
projectName
repositoryUrl
repositorySummary
detectedTechnologies
createdAt
Generations

Fields:

projectId
generationType
generatedContent
qualityScore
feedback
createdAt
Embeddings

Fields:

projectId
embedding
content
metadata
Chats

Fields:

projectId
userMessage
assistantMessage
createdAt


7. API Endpoints

Authentication APIs
POST /api/auth/signup

Create account

POST /api/auth/login

Login user

Project APIs
POST /api/projects

Create project

GET /api/projects

Get all projects

GET /api/projects/:id

Get project details

Repository APIs
POST /api/repositories/upload

Upload ZIP repository

POST /api/repositories/github

Import GitHub repository

Generation APIs
POST /api/generate/tests

Generate test cases

POST /api/generate/regenerate

Regenerate test cases

Chat APIs
POST /api/chat

Project-aware AI assistant

Export APIs
GET /api/export/markdown/:projectId
GET /api/export/pdf/:projectId
GET /api/export/json/:projectId


8. Folder Structure
Frontend
client/
 ├── src/
 │    ├── api/
 │    ├── components/
 │    ├── pages/
 │    ├── store/
 │    ├── hooks/
 │    ├── layouts/
 │    ├── routes/
 │    └── utils/
Backend
server/
 ├── src/
 │    ├── config/
 │    ├── routes/
 │    ├── controllers/
 │    ├── services/
 │    ├── middlewares/
 │    ├── models/
 │    ├── ai/
 │    ├── embeddings/
 │    ├── parsing/
 │    ├── utils/
 │    └── validators/



9. Development Phases
Phase 1

Project setup:

frontend initialization
backend initialization
MongoDB connection
authentication system
Phase 2

Project workspace:

dashboard
project CRUD
repository upload
Phase 3

Repository analysis:

file scanning
technology detection
architecture summaries
Phase 4

AI generation:

prompt system
AI integration
test generation
regeneration
Phase 5

Embedding memory:

embedding generation
semantic retrieval
historical context enhancement
Phase 6

AI chat + exports:

AI assistant
Markdown export
PDF export
JSON export


10. UI/UX Requirements
The UI should:

support dark mode
be fully responsive
include loading states
include skeleton loaders
include syntax-highlighted code blocks
support editable generated content
use clean developer-focused design



11. Security Requirements

The application must:

hash passwords
validate JWT tokens
sanitize uploads
validate repository URLs
secure environment variables
prevent prompt injection
validate request payloads


12. Final Expected Outcome

The completed platform should:

intelligently understand repositories
generate high-quality test cases
improve generation quality over time
support AI-assisted QA workflows
support scalable developer productivity workflows

The final application should feel like:

modern AI developer tooling
enterprise engineering software
startup-grade AI infrastructure


13. Codex Implementation Instructions

The AI coding agent must:

build the application phase-by-phase
follow the folder structure strictly
maintain modular architecture
generate production-grade code
use reusable abstractions
implement scalable React architecture
maintain REST API consistency
implement proper error handling
use environment variables properly
keep AI logic separated from controllers
implement clean service layers
maintain readable and maintainable code

The implementation should prioritize:

scalability
maintainability
readability
developer experience
clean architecture