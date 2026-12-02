"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Copy } from "@moticon/react";
import { iconMeta } from "@/lib/icons";
import { INSTALL_COMMAND } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(INSTALL_COMMAND).catch(() => {});
    trackEvent("install_copied", { from: "hero" });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <section className="hero-glow">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Link href="/changelog" className="pill transition-colors hover:border-border-strong hover:text-foreground">
            <span className="pill-dot">New</span>
            Expressive motion across all {iconMeta.length} icons
            <ArrowRight size={14} />
          </Link>

          <h1 className="font-display mt-6 text-[40px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[68px]">
            Icons that move like <span className="text-faint">the real thing.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-muted">
            {iconMeta.length} animated React icons. A bell swings from its top, a box squashes before it jumps,
            and each one plays when people hover, focus or tap the button it sits in.
          </p>

          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={copy}
              className="group flex h-12 w-full items-center gap-3 rounded-2xl border border-border-strong bg-surface pl-4 pr-2 font-mono text-sm text-foreground shadow-[var(--shadow)] transition-colors hover:border-foreground/30 sm:w-auto"
              aria-label={`Copy install command: ${INSTALL_COMMAND}`}
            >
              <span className="text-accent">$</span>
              <span className="flex-1 truncate text-left">{INSTALL_COMMAND}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-surface-raised text-muted group-hover:text-foreground">
                {copied ? <Check size={15} trigger="none" /> : <Copy size={15} />}
              </span>
            </button>
            <Link href="/docs" className="btn btn-primary h-12 w-full rounded-2xl px-6 sm:w-auto">
              Get started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
