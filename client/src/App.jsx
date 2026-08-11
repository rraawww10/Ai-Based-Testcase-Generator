import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes.jsx";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
  useTheme();

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
