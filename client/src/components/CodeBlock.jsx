import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight, vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({ value }) {
  const isDark = document.documentElement.classList.contains("dark");
  return (
    <SyntaxHighlighter
      language="markdown"
      style={isDark ? vscDarkPlus : oneLight}
      customStyle={{ borderRadius: 8, border: "1px solid var(--line)", margin: 0, fontSize: "0.9rem" }}
      wrapLongLines
    >
      {value || "No generated content yet."}
    </SyntaxHighlighter>
  );
}
