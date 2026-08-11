import { Link } from "react-router-dom";
import { ArrowRight, Bot, BrainCircuit, FileJson, GitBranch, ShieldCheck, Sparkles } from "lucide-react";
import Card from "../components/Card.jsx";

const features = [
  { icon: GitBranch, title: "Repository aware", text: "ZIP and GitHub analysis detects routes, services, models, and stack signals." },
  { icon: BrainCircuit, title: "Memory embeddings", text: "Historical generations are stored as vectors and retrieved for better future outputs." },
  { icon: Bot, title: "AI QA assistant", text: "Ask for edge cases, assertions, coverage gaps, and test explanations inside each workspace." },
  { icon: FileJson, title: "Export ready", text: "Ship generated tests as Markdown, PDF, JSON, or copied clipboard content." }
];

export default function Landing() {
  return (
    <>
      <section className="container hero">
        <div>
          <span className="pill mb-4">Modern AI developer tooling</span>
          <h1>Autonomous test case generation for serious engineering teams.</h1>
          <p className="muted mt-6 max-w-2xl text-lg leading-8">
            Generate unit, integration, API, validation, negative, and edge-case tests from prompts, code, repository context, and reusable AI memory.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-primary" to="/signup">
              Start generating <ArrowRight size={17} />
            </Link>
            <Link className="btn btn-secondary" to="/login">
              Login
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="AI generated test dashboard preview">
          <div className="code-window">
            <pre>{`describe("POST /api/generate/tests", () => {
  it("returns repository-aware test cases", async () => {
    const response = await request(app)
      .post("/api/generate/tests")
      .set("Authorization", token)
      .send({ testingGoal: "validate auth edge cases" });

    expect(response.status).toBe(201);
    expect(response.body.generation.generatedContent)
      .toContain("Mock Data");
  });
});`}</pre>
          </div>
          <div className="grid grid-cols-3 gap-3 px-5 pb-5">
            {["Routes", "Models", "Memory"].map((item, index) => (
              <div className="soft-panel p-3" key={item}>
                <Sparkles size={16} color={index === 0 ? "var(--accent)" : index === 1 ? "var(--warning)" : "var(--success)"} />
                <strong className="mt-2 block">{item}</strong>
                <span className="muted text-sm">{index === 0 ? "24 found" : index === 1 ? "8 mapped" : "42 vectors"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container pb-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Built for QA workflows</h2>
            <p className="muted mt-2">From repository intake to feedback-aware regeneration.</p>
          </div>
          <ShieldCheck className="hidden sm:block" color="var(--success)" />
        </div>
        <div className="grid-auto">
          {features.map((feature) => (
            <Card key={feature.title}>
              <feature.icon color="var(--accent)" size={22} />
              <h3 className="mt-4 text-xl font-black">{feature.title}</h3>
              <p className="muted mt-2 leading-7">{feature.text}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
