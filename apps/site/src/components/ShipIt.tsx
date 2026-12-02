"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Copy } from "@moticon/react";
import { SyntaxCode } from "@/components/SyntaxCode";
import { trackEvent } from "@/lib/analytics";

const exampleCode = `import { Bell, Download } from "@moticon/react";

export function Toolbar() {
  return (
    <>
      <button>
        <Bell size={18} /> Notifications
      </button>
      <button>
        <Download size={18} /> Export
      </button>
    </>
  );
}`;

const installCommands = {
  npm: "npm install @moticon/react motion",
  pnpm: "pnpm add @moticon/react motion",
  yarn: "yarn add @moticon/react motion",
  bun: "bun add @moticon/react motion",
};

type PackageManager = keyof typeof installCommands;

export function ShipIt() {
  const [copied, setCopied] = useState<"code" | "install" | null>(null);
  const [manager, setManager] = useState<PackageManager>("npm");

  function copy(text: string, flag: "code" | "install") {
    navigator.clipboard.writeText(text).catch(() => {});
    trackEvent("install_copied", { from: "ship-it" });
    setCopied(flag);
    setTimeout(() => setCopied(null), 1200);
  }

  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <p className="eyebrow">Ship it</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Two packages. One import per icon.
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-muted">
            moticon runs on Motion for React. Install both, import the icons you need and drop them into your
            buttons. Server components work too.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/docs" className="btn btn-primary">
              Read the docs <ArrowRight size={16} />
            </Link>
            <Link href="/playground" className="btn btn-secondary">
              Open playground
            </Link>
          </div>
        </div>

        <div className="code-editor min-w-0 overflow-hidden" style={{ boxShadow: "var(--shadow-lg)" }}>
          <div className="code-editor-toolbar flex flex-wrap items-center justify-between gap-3 px-3 py-2.5">
            <div className="flex items-center gap-1" role="group" aria-label="Package manager">
              {(Object.keys(installCommands) as PackageManager[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={manager === item}
                  onClick={() => setManager(item)}
                  className={`rounded-lg px-2.5 py-1 text-xs transition-colors ${
                    manager === item ? "bg-surface text-foreground shadow-[var(--shadow)]" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => copy(installCommands[manager], "install")}
              className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
            >
              {copied === "install" ? <Check size={13} trigger="none" /> : <Copy size={13} />}
              {copied === "install" ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="flex items-center gap-2 border-b border-[var(--editor-border)] px-5 py-4 font-mono text-sm">
            <span className="syntax-prompt">$</span>
            <span>{installCommands[manager]}</span>
          </div>

          <div className="flex items-center justify-between gap-3 px-5 pt-4">
            <span className="truncate font-mono text-xs text-muted">toolbar.tsx</span>
            <button
              type="button"
              onClick={() => copy(exampleCode, "code")}
              className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
            >
              {copied === "code" ? <Check size={13} trigger="none" /> : <Copy size={13} />}
              {copied === "code" ? "Copied" : "Copy"}
            </button>
          </div>

          <pre className="custom-scrollbar max-w-full overflow-x-auto px-5 pb-6 pt-3 font-mono text-[13px] leading-relaxed">
            <SyntaxCode code={exampleCode} language="tsx" />
          </pre>
        </div>
      </div>
    </section>
  );
}
