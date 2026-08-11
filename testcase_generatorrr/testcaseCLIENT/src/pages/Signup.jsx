import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { useAuthStore } from "../store/authStore.js";

export default function Signup() {
  const navigate = useNavigate();
  const { signup, loading, error } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async (event) => {
    event.preventDefault();
    await signup(form);
    navigate("/dashboard");
  };

  return (
    <section className="container flex min-h-[calc(100vh-88px)] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <h1 className="section-title">Create account</h1>
        <p className="muted mt-2">Set up a persistent AI QA workspace.</p>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input className="field" id="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input className="field" id="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input className="field" id="password" minLength={8} type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          </div>
          {error ? <p className="text-sm font-bold text-red-500">{error}</p> : null}
          <Button className="w-full" disabled={loading} type="submit">
            <UserPlus size={17} /> {loading ? "Creating..." : "Create account"}
          </Button>
        </form>
        <p className="muted mt-5 text-sm">
          Already registered? <Link className="font-bold text-sky-600 dark:text-sky-300" to="/login">Login</Link>
        </p>
      </Card>
    </section>
  );
}
