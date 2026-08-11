import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "../hooks/useTheme.js";

export default function ThemeToggle() {
  return (
    <button className="btn btn-secondary" onClick={toggleTheme} title="Toggle theme" type="button">
      <Sun size={17} className="dark:hidden" />
      <Moon size={17} className="hidden dark:block" />
    </button>
  );
}
