import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { FlaskConical, LogOut } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { useAuthStore } from "../store/authStore.js";

export default function MainLayout() {
  const navigate = useNavigate();
  const { token, user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="app-shell">
      <header className="nav">
        <div className="container nav-inner">
          <Link className="brand" to={token ? "/dashboard" : "/"}>
            <span className="brand-mark"><FlaskConical size={18} /></span>
            TestForge AI
          </Link>
          <nav className="flex flex-wrap items-center gap-2">
            {token ? (
              <>
                <NavLink className={({ isActive }) => `tab ${isActive ? "active" : ""}`} to="/dashboard">
                  Dashboard
                </NavLink>
                <span className="pill">{user?.name || "Developer"}</span>
                <ThemeToggle />
                <button className="btn btn-secondary" onClick={handleLogout} type="button">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <NavLink className="tab" to="/login">Login</NavLink>
                <NavLink className="btn btn-primary" to="/signup">Signup</NavLink>
                <ThemeToggle />
              </>
            )}
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
