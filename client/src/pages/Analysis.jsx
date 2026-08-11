import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Database, FolderTree, Network, Wrench } from "lucide-react";
import { api } from "../api/client.js";
import Card from "../components/Card.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";

export default function Analysis() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/projects/${id}`).then(({ data }) => {
      setProject(data.project);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <section className="container py-10">
        <LoadingSkeleton count={4} />
      </section>
    );
  }

  const analysis = project?.analysis || {};
  const panels = [
    { title: "Detected routes", icon: Network, items: analysis.routes || [], render: (item) => `${item.method} ${item.path} - ${item.file}` },
    { title: "Detected models", icon: Database, items: analysis.models || [], render: (item) => `${item.name} - ${item.file}` },
    { title: "Detected services", icon: Wrench, items: analysis.services || [], render: (item) => `${item.name} - ${item.file}` }
  ];

  return (
    <section className="container py-10">
      <div className="mb-8">
        <Link className="muted text-sm font-bold no-underline" to={`/projects/${id}`}>Workspace</Link>
        <h1 className="section-title mt-2">Repository analysis</h1>
        <p className="muted mt-2">{analysis.architectureSummary || "No repository analysis available yet."}</p>
      </div>

      <div className="grid-auto mb-6">
        {(project?.detectedTechnologies || []).map((tech) => (
          <Card key={tech}>
            <span className="pill">{tech}</span>
            <p className="muted mt-3">Detected technology</p>
          </Card>
        ))}
      </div>

      <div className="grid-auto">
        {panels.map((panel) => (
          <Card key={panel.title}>
            <panel.icon color="var(--accent)" size={20} />
            <h2 className="mt-3 text-xl font-black">{panel.title}</h2>
            <div className="mt-4 max-h-72 overflow-auto">
              {panel.items.length ? panel.items.map((item, index) => (
                <div className="list-row" key={`${panel.title}-${index}`}>
                  <span className="text-sm">{panel.render(item)}</span>
                </div>
              )) : <p className="muted">Nothing detected yet.</p>}
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <FolderTree color="var(--accent)" size={20} />
        <h2 className="mt-3 text-xl font-black">Folder structure</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {(analysis.folderStructure || []).slice(0, 180).map((item) => (
            <div className="soft-panel overflow-hidden p-2 font-mono text-xs" key={item.path}>
              {item.type === "directory" ? "/" : ""}{item.path}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
