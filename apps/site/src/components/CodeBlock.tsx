"use client";

import { useState } from "react";
import { Check, Copy } from "@moticon/react";
import { SyntaxCode } from "@/components/SyntaxCode";

const LABELS: Record<string, string> = {
  tsx: "TSX",
  ts: "TypeScript",
  js: "JavaScript",
  bash: "Terminal",
  html: "HTML",
  kotlin: "Kotlin",
  swift: "Swift",
  dart: "Dart",
};

export function CodeBlock({ code, lang = "tsx" }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="code-editor w-full min-w-0 overflow-hidden">
      <div className="code-editor-toolbar flex items-center justify-between px-4 py-2">
        <span className="text-xs text-muted">{LABELS[lang] ?? lang}</span>
        <button type="button" onClick={copy} className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground">
          {copied ? <Check size={13} trigger="none" /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="custom-scrollbar max-w-full overflow-x-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:px-5">
        <SyntaxCode code={code} language={lang === "bash" ? "bash" : lang === "ts" ? "ts" : "tsx"} />
      </pre>
    </div>
  );
}
