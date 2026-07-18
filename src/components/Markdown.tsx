import React from "react";

interface MarkdownProps {
  children: string;
}

export default function Markdown({ children }: MarkdownProps) {
  const lines = children.split("\n");
  let inList = false;
  let inTable = false;
  let tableHeaders: string[] = [];
  
  const renderedElements = lines.map((line, index) => {
    const trimmed = line.trim();

    // Reset list state if line is empty or doesn't start with list characters
    if (inList && !trimmed.startsWith("*") && !trimmed.startsWith("-") && !trimmed.startsWith("1.")) {
      inList = false;
    }

    // Reset table state
    if (inTable && !trimmed.startsWith("|")) {
      inTable = false;
      tableHeaders = [];
    }

    // Empty lines
    if (trimmed === "") {
      return <div key={index} className="h-4" />;
    }

    // 1. Heading 1
    if (trimmed.startsWith("# ")) {
      const text = parseInlineStyles(trimmed.slice(2));
      return (
        <h1 key={index} className="text-3xl font-sans font-bold tracking-tight text-slate-900 mt-8 mb-4">
          {text}
        </h1>
      );
    }

    // 2. Heading 2
    if (trimmed.startsWith("## ")) {
      const text = parseInlineStyles(trimmed.slice(3));
      return (
        <h2 key={index} className="text-2xl font-sans font-semibold tracking-tight text-slate-900 mt-6 mb-3 border-b border-slate-100 pb-2">
          {text}
        </h2>
      );
    }

    // 3. Heading 3
    if (trimmed.startsWith("### ")) {
      const text = parseInlineStyles(trimmed.slice(4));
      return (
        <h3 key={index} className="text-xl font-sans font-semibold tracking-tight text-slate-900 mt-5 mb-2">
          {text}
        </h3>
      );
    }

    // 4. Blockquotes
    if (trimmed.startsWith("> ")) {
      const text = parseInlineStyles(trimmed.slice(2));
      return (
        <blockquote key={index} className="border-l-4 border-blue-500 bg-slate-50 pl-4 py-2 my-4 text-slate-700 italic rounded-r-md">
          {text}
        </blockquote>
      );
    }

    // 5. Divider
    if (trimmed === "---") {
      return <hr key={index} className="my-8 border-t border-slate-200" />;
    }

    // 6. Checklist (e.g. 1. [x] Checklist item)
    if (trimmed.match(/^(\*|-)\s+\[([ xX])\]/)) {
      const checked = trimmed.includes("[x]") || trimmed.includes("[X]");
      const text = parseInlineStyles(trimmed.replace(/^(\*|-)\s+\[([ xX])\]/, "").trim());
      return (
        <div key={index} className="flex items-center gap-3 py-1 ml-4">
          <input
            type="checkbox"
            checked={checked}
            readOnly
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 accent-blue-600 cursor-not-allowed"
          />
          <span className={`text-sm text-slate-700 ${checked ? "line-through text-slate-400" : ""}`}>{text}</span>
        </div>
      );
    }

    // 7. Bullet lists
    if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      inList = true;
      const text = parseInlineStyles(trimmed.slice(2));
      return (
        <li key={index} className="list-disc list-inside text-slate-700 leading-relaxed pl-4 py-1 ml-2">
          {text}
        </li>
      );
    }

    // 8. Numbered lists
    const numberMatch = trimmed.match(/^(\d+)\.\s(.*)/);
    if (numberMatch) {
      inList = true;
      const text = parseInlineStyles(numberMatch[2]);
      return (
        <li key={index} className="list-decimal list-inside text-slate-700 leading-relaxed pl-4 py-1 ml-2">
          {text}
        </li>
      );
    }

    // 9. Tables
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cols = trimmed.split("|").map(c => c.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1);
      
      // Separator row like | :--- | :--- |
      if (cols.every(col => col.match(/^-+$/) || col.match(/^:-+$/) || col.match(/^-+:$/) || col.match(/^:-+:$/))) {
        return null; // Skip divider row
      }

      if (!inTable) {
        inTable = true;
        tableHeaders = cols;
        return (
          <div key={index} className="overflow-x-auto my-6 border border-slate-200 rounded-lg shadow-sm">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  {cols.map((col, cIdx) => (
                    <th key={cIdx} className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
            </table>
          </div>
        );
      } else {
        return (
          <div key={index} className="overflow-x-auto -mt-6 border-x border-b border-slate-200 rounded-b-lg mb-6">
            <table className="min-w-full">
              <tbody>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  {cols.map((col, cIdx) => (
                    <td key={cIdx} className="px-6 py-4 text-sm text-slate-700 border-t border-slate-100">
                      {parseInlineStyles(col)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        );
      }
    }

    // Default to Paragraph
    return (
      <p key={index} className="text-slate-700 leading-relaxed mb-4 text-base">
        {parseInlineStyles(trimmed)}
      </p>
    );
  });

  return <div className="font-sans text-slate-800 space-y-1">{renderedElements}</div>;
}

// Function to handle bold (**), italic (*), and links ([text](url))
function parseInlineStyles(text: string): React.ReactNode[] {
  // Regex mapping pattern to capture styling tokens
  const parts: React.ReactNode[] = [];
  let currentText = text;
  let keyIdx = 0;

  while (currentText.length > 0) {
    // 1. Parse Links: [label](url)
    const linkMatch = currentText.match(/\[([^\]]+)\]\(([^)]+)\)/);
    // 2. Parse Bold: **text**
    const boldMatch = currentText.match(/\*\*([^*]+)\*\*/);

    // Pick whichever match comes first in the string
    const linkIdx = linkMatch && linkMatch.index !== undefined ? linkMatch.index : Infinity;
    const boldIdx = boldMatch && boldMatch.index !== undefined ? boldMatch.index : Infinity;

    if (linkIdx === Infinity && boldIdx === Infinity) {
      parts.push(<span key={keyIdx++}>{currentText}</span>);
      break;
    }

    if (linkIdx < boldIdx && linkMatch) {
      // Append text preceding the link
      if (linkIdx > 0) {
        parts.push(<span key={keyIdx++}>{currentText.slice(0, linkIdx)}</span>);
      }
      
      const label = linkMatch[1];
      const url = linkMatch[2];
      parts.push(
        <a
          key={keyIdx++}
          href={url}
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium break-all"
        >
          {label}
        </a>
      );
      
      currentText = currentText.slice(linkIdx + linkMatch[0].length);
    } else if (boldMatch) {
      // Append text preceding the bold block
      if (boldIdx > 0) {
        parts.push(<span key={keyIdx++}>{currentText.slice(0, boldIdx)}</span>);
      }
      
      const boldText = boldMatch[1];
      parts.push(
        <strong key={keyIdx++} className="font-bold text-slate-900">
          {boldText}
        </strong>
      );
      
      currentText = currentText.slice(boldIdx + boldMatch[0].length);
    }
  }

  return parts;
}
