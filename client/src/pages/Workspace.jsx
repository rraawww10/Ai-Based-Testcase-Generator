import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clipboard, Download, FileArchive, GitBranch, RefreshCcw, Send, WandSparkles } from "lucide-react";
import { api, downloadExport } from "../api/client.js";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import CodeBlock from "../components/CodeBlock.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import { formatDate } from "../utils/format.js";

export default function Workspace() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [generations, setGenerations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [chatting, setChatting] = useState(false);
  const [chat, setChat] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [zipFile, setZipFile] = useState(null);
  const [github, setGithub] = useState({ repositoryUrl: "", branch: "main" });
  const [genForm, setGenForm] = useState({ generationType: "unit", testingGoal: "", codeSnippet: "", instructions: "" });
  const [chatMessage, setChatMessage] = useState("");
  const [repositoryNotice, setRepositoryNotice] = useState({ type: "", message: "" });

  const selectedGeneration = useMemo(
    () => generations.find((generation) => generation._id === selectedId) || generations[0],
    [generations, selectedId]
  );

  const loadProject = async () => {
    setLoading(true);
    const { data } = await api.get(`/projects/${id}`);
    setProject(data.project);
    setGenerations(data.generations || []);
    setSelectedId(data.generations?.[0]?._id || "");
    setGithub((current) => ({ ...current, repositoryUrl: data.project.repositoryUrl || "" }));
    setLoading(false);
  };

  useEffect(() => {
    loadProject().catch(() => setLoading(false));
  }, [id]);

  const uploadRepository = async (event) => {
    event.preventDefault();
    if (!zipFile) return;
    const payload = new FormData();
    payload.append("projectId", id);
    payload.append("repository", zipFile);
    setUploading(true);
    setRepositoryNotice({ type: "", message: "" });
    try {
      const { data } = await api.post("/repositories/upload", payload);
      setProject(data.project);
      setZipFile(null);
      setRepositoryNotice({ type: "success", message: data.project.repositorySummary || "Repository ZIP analyzed successfully." });
    } catch (error) {
      setRepositoryNotice({ type: "error", message: error.response?.data?.message || "Repository ZIP analysis failed." });
    } finally {
      setUploading(false);
    }
  };

  const importGithub = async (event) => {
    event.preventDefault();
    setUploading(true);
    setRepositoryNotice({ type: "", message: "" });
    try {
      const { data } = await api.post("/repositories/github", { projectId: id, ...github });
      setProject(data.project);
      setRepositoryNotice({ type: "success", message: data.project.repositorySummary || "GitHub repository imported successfully." });
    } catch (error) {
      setRepositoryNotice({ type: "error", message: error.response?.data?.message || "GitHub repository import failed." });
    } finally {
      setUploading(false);
    }
  };

  const generate = async (event) => {
    event.preventDefault();
    setGenerating(true);
    const { data } = await api.post("/generate/tests", { projectId: id, ...genForm });
    setGenerations([data.generation, ...generations]);
    setSelectedId(data.generation._id);
    setGenerating(false);
  };

  const regenerate = async () => {
    if (!selectedGeneration) return;
    setGenerating(true);
    const { data } = await api.post("/generate/regenerate", {
      generationId: selectedGeneration._id,
      instructions: genForm.instructions || "Strengthen assertions and edge cases."
    });
    setGenerations([data.generation, ...generations]);
    setSelectedId(data.generation._id);
    setGenerating(false);
  };

  const sendChat = async (event) => {
    event.preventDefault();
    if (!chatMessage.trim()) return;
    const outgoing = chatMessage;
    setChatMessage("");
    setChat((items) => [...items, { userMessage: outgoing, assistantMessage: "Thinking..." }]);
    setChatting(true);
    const { data } = await api.post("/chat", { projectId: id, message: outgoing });
    setChat((items) => [...items.slice(0, -1), data.message]);
    setChatting(false);
  };

  const approve = async (status) => {
    if (!selectedGeneration) return;
    const rating = status === "approved" ? 5 : 1;
    const { data } = await api.patch(`/generate/${selectedGeneration._id}/feedback`, { status, rating });
    setGenerations((items) => items.map((item) => (item._id === data.generation._id ? data.generation : item)));
  };

  const copyContent = async () => {
    if (selectedGeneration?.generatedContent) {
      await navigator.clipboard.writeText(selectedGeneration.generatedContent);
    }
  };

  if (loading) {
    return (
      <section className="container py-10">
        <LoadingSkeleton count={5} />
      </section>
    );
  }

  return (
    <section className="container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link className="muted text-sm font-bold no-underline" to="/dashboard">Dashboard</Link>
          <h1 className="section-title mt-2">{project?.projectName}</h1>
          <p className="muted mt-2">{project?.repositorySummary || "Analyze a repository to unlock richer generation context."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="btn btn-secondary" to={`/projects/${id}/analysis`}>Analysis</Link>
          {["markdown", "pdf", "json"].map((format) => (
            <button className="btn btn-secondary" key={format} onClick={() => downloadExport(id, format)} type="button">
              <Download size={16} /> {format.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="workspace-grid">
        <div className="space-y-5">
          <Card>
            <div className="tabs mb-5">
              {["unit", "integration", "api", "edge-case", "validation", "negative"].map((type) => (
                <button
                  className={`tab ${genForm.generationType === type ? "active" : ""}`}
                  key={type}
                  onClick={() => setGenForm({ ...genForm, generationType: type })}
                  type="button"
                >
                  {type}
                </button>
              ))}
            </div>
            <form className="space-y-4" onSubmit={generate}>
              <div>
                <label className="label" htmlFor="goal">Testing goal</label>
                <input className="field" id="goal" value={genForm.testingGoal} onChange={(event) => setGenForm({ ...genForm, testingGoal: event.target.value })} placeholder="Generate API tests for auth validation" required />
              </div>
              <div>
                <label className="label" htmlFor="snippet">Code snippet or API definition</label>
                <textarea className="field min-h-32 font-mono text-sm" id="snippet" value={genForm.codeSnippet} onChange={(event) => setGenForm({ ...genForm, codeSnippet: event.target.value })} />
              </div>
              <div>
                <label className="label" htmlFor="instructions">Optional testing instructions</label>
                <input className="field" id="instructions" value={genForm.instructions} onChange={(event) => setGenForm({ ...genForm, instructions: event.target.value })} placeholder="Use Vitest and mock database calls" />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button disabled={generating} type="submit">
                  <WandSparkles size={17} /> {generating ? "Generating..." : "Generate tests"}
                </Button>
                <button className="btn btn-secondary" disabled={!selectedGeneration || generating} onClick={regenerate} type="button">
                  <RefreshCcw size={16} /> Regenerate
                </button>
              </div>
            </form>
          </Card>

          <Card>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black">Generated output</h2>
                <p className="muted text-sm">{selectedGeneration ? formatDate(selectedGeneration.createdAt) : "No generations yet"}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary" onClick={copyContent} type="button" title="Copy to clipboard">
                  <Clipboard size={16} /> Copy
                </button>
                <button className="btn btn-secondary" onClick={() => approve("approved")} type="button">Approve</button>
                <button className="btn btn-secondary" onClick={() => approve("rejected")} type="button">Reject</button>
              </div>
            </div>
            <textarea
              className="field mb-4 min-h-40 font-mono text-sm"
              onChange={(event) => {
                const value = event.target.value;
                setGenerations((items) => items.map((item) => (item._id === selectedGeneration?._id ? { ...item, generatedContent: value } : item)));
              }}
              value={selectedGeneration?.generatedContent || ""}
              placeholder="Generated tests will appear here."
            />
            <CodeBlock value={selectedGeneration?.generatedContent} />
          </Card>
        </div>

        <aside className="space-y-5">
          <Card>
            <h2 className="text-xl font-black">Repository context</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(project?.detectedTechnologies || []).length ? project.detectedTechnologies.map((item) => <span className="pill" key={item}>{item}</span>) : <span className="pill">No stack detected</span>}
            </div>
            {repositoryNotice.message ? (
              <div className={`mt-4 notice notice-${repositoryNotice.type}`}>
                {repositoryNotice.message}
              </div>
            ) : null}
            <form className="mt-5 space-y-3" onSubmit={uploadRepository}>
              <label className="label" htmlFor="zip">Upload ZIP repository</label>
              <input className="field" id="zip" type="file" accept=".zip" onChange={(event) => setZipFile(event.target.files?.[0] || null)} />
              <Button disabled={uploading || !zipFile} type="submit">
                <FileArchive size={17} /> {uploading ? "Analyzing..." : "Analyze ZIP"}
              </Button>
            </form>
            <form className="mt-5 space-y-3" onSubmit={importGithub}>
              <label className="label" htmlFor="github">GitHub repository</label>
              <input className="field" id="github" value={github.repositoryUrl} onChange={(event) => setGithub({ ...github, repositoryUrl: event.target.value })} placeholder="https://github.com/org/repo" />
              <input className="field" value={github.branch} onChange={(event) => setGithub({ ...github, branch: event.target.value })} placeholder="main" />
              <Button disabled={uploading || !github.repositoryUrl} type="submit">
                <GitBranch size={17} /> Import GitHub
              </Button>
            </form>
          </Card>

          <Card>
            <h2 className="text-xl font-black">Generation history</h2>
            <div className="mt-3">
              {generations.length ? generations.map((generation) => (
                <button className="list-row w-full bg-transparent text-left text-inherit" key={generation._id} onClick={() => setSelectedId(generation._id)} type="button">
                  <span>
                    <strong>{generation.generationType}</strong>
                    <span className="muted block text-sm">{generation.feedback?.status || "pending"} - score {generation.qualityScore || 0}</span>
                  </span>
                  <span className="muted text-xs">{formatDate(generation.createdAt)}</span>
                </button>
              )) : <p className="muted">No generations saved yet.</p>}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-black">AI assistant</h2>
            <div className="mt-4 max-h-72 space-y-3 overflow-auto">
              {chat.map((item, index) => (
                <div className="soft-panel p-3" key={index}>
                  <strong className="block">You</strong>
                  <p className="muted mb-2">{item.userMessage}</p>
                  <strong className="block">Assistant</strong>
                  <p className="muted whitespace-pre-wrap">{item.assistantMessage}</p>
                </div>
              ))}
            </div>
            <form className="mt-4 flex gap-2" onSubmit={sendChat}>
              <input className="field" value={chatMessage} onChange={(event) => setChatMessage(event.target.value)} placeholder="Ask about coverage gaps" />
              <button className="btn btn-primary" disabled={chatting} type="submit" title="Send message">
                <Send size={17} />
              </button>
            </form>
          </Card>
        </aside>
      </div>
    </section>
  );
}
