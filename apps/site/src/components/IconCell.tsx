"use client";

import Link from "next/link";
import { memo, useMemo, useState } from "react";
import { iconComponents, type IconMeta } from "@/lib/icons";
import { Check, Copy } from "@moticon/react";
import { trackEvent } from "@/lib/analytics";

export const IconCell = memo(function IconCell({
  meta,
  size = 28,
  hidden = false,
  order,
}: {
  meta: IconMeta;
  size?: number;
  hidden?: boolean;
  /** Position in the current sort; the grid reorders with CSS instead of remounting. */
  order?: number;
}) {
  const Icon = iconComponents[meta.name];
  const [copied, setCopied] = useState(false);
  // Same element between renders, so showing or hiding a tile never re-renders its animated icon.
  const glyph = useMemo(() => (Icon ? <Icon size={size} strokeWidth={1.75} trigger="auto" /> : null), [Icon, size]);

  if (!Icon) return null;

  function copyCode() {
    const text = `import { ${meta.name} } from "@moticon/react";\n\n<${meta.name} size={24} />`;
    navigator.clipboard.writeText(text).catch(() => {});
    trackEvent("icon_import_copied", { from: "grid" });
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <article
      className="icon-tile group"
      title={`${meta.name} · ${meta.mechanic}`}
      hidden={hidden}
      style={order !== undefined ? { order } : undefined}
    >
      <Link
        href={`/icons/${meta.name}`}
        className="flex w-full min-w-0 flex-col items-center gap-3 rounded-xl focus-visible:outline-offset-4"
      >
        <span className="icon-tile-glyph flex h-12 items-center justify-center">
          {glyph}
        </span>
        <span className="w-full truncate text-center text-[12px] text-muted transition-colors group-hover:text-foreground">
          {meta.name}
        </span>
      </Link>
      <button
        type="button"
        onClick={copyCode}
        aria-label={`Copy ${meta.name} code`}
        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg text-faint transition-all hover:bg-surface-raised hover:text-foreground focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        {copied ? <Check size={13} trigger="none" /> : <Copy size={13} trigger="self" />}
      </button>
    </article>
  );
});
