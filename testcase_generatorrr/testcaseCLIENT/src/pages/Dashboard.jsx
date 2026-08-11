import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FolderPlus, History, Layers3, Plus, Sparkles } from "lucide-react";
import { api } from "../api/client.js";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import { compactNumber, formatDate } from "../utils/format.js";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ projectName: "", repositoryUrl: "" });
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    setLoading(true);
    const { data } = await api.get("/projects");
    setProjects(data.projects);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects().catch(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const generationTotal = projects.reduce((sum, project) => sum + (project.generationCount || 0), 0);
    const analyzed = projects.filter((project) => project.repositorySummary).length;
    return [
      { label: "Projects", value: projects.length, icon: Layers3 },
      { label: "Generations", value: generationTotal, icon: Sparkles },
      { label: "Analyzed repos", value: analyzed, icon: History }
    ];
  }, [projects]);

  const createProject = async (event) => {
    event.preventDefault();
    setSaving(true);
    await api.post("/projects", form);
    setForm({ projectName: "", repositoryUrl: "" });
    setSaving(false);
    loadProjects();
  };

  return (
    <section className="container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">Dashboard</h1>
          <p className="muted mt-2">Manage project workspaces, repository analysis, and saved generations.</p>
        </div>
      </div>

      <div className="grid-auto mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <stat.icon color="var(--accent)" size={20} />
            <div className="mt-3 text-3xl font-black">{compactNumber(stat.value)}</div>
            <p className="muted">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="dashboard-grid">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">Projects</h2>
              <p className="muted text-sm">Open a workspace to generate and export tests.</p>
            </div>
          </div>
          {loading ? (
            <LoadingSkeleton count={3} />
          ) : projects.length ? (
            <div>
              {projects.map((project) => (
                <Link className="list-row text-inherit no-underline" key={project._id} to={`/projects/${project._id}`}>
                  <span>
                    <strong>{project.projectName}</strong>
                    <span className="muted mt-1 block text-sm">{project.repositorySummary || "Repository not analyzed yet"}</span>
                  </span>
                  <span className="text-right">
                    <span className="pill">{project.generationCount || 0} tests</span>
                    <span className="muted mt-2 block text-xs">{formatDate(project.createdAt)}</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="soft-panel p-6 text-center">
              <FolderPlus className="mx-auto" color="var(--accent)" />
              <h3 className="mt-3 text-xl font-black">No projects yet</h3>
              <p className="muted mt-2">Create a project to start analyzing code and generating tests.</p>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="text-2xl font-black">Create project</h2>
          <p className="muted mt-2">Add a workspace now, then upload a ZIP or import from GitHub.</p>
          <form className="mt-6 space-y-4" onSubmit={createProject}>
            <div>
              <label className="label" htmlFor="projectName">Project name</label>
              <input className="field" id="projectName" value={form.projectName} onChange={(event) => setForm({ ...form, projectName: event.target.value })} required />
            </div>
            <div>
              <label className="label" htmlFor="repositoryUrl">GitHub repository URL</label>
              <input className="field" id="repositoryUrl" value={form.repositoryUrl} onChange={(event) => setForm({ ...form, repositoryUrl: event.target.value })} placeholder="https://github.com/org/repo" />
            </div>
            <Button disabled={saving} type="submit">
              <Plus size={17} /> {saving ? "Creating..." : "Create project"}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
