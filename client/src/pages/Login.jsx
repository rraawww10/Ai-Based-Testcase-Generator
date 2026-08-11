import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import { useAuthStore } from "../store/authStore.js";

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (event) => {
    event.preventDefault();
    await login(form);
    navigate("/dashboard");
  };

  return (
    <section className="container flex min-h-[calc(100vh-88px)] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <h1 className="section-title">Login</h1>
        <p className="muted mt-2">Continue to your test generation workspace.</p>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input className="field" id="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input className="field" id="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          </div>
          {error ? <p className="text-sm font-bold text-red-500">{error}</p> : null}
          <Button className="w-full" disabled={loading} type="submit">
            <LogIn size={17} /> {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <p className="muted mt-5 text-sm">
          New here? <Link className="font-bold text-sky-600 dark:text-sky-300" to="/signup">Create an account</Link>
        </p>
      </Card>
    </section>
  );
}
