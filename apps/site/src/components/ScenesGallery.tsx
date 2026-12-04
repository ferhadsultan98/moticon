"use client";

import { useRef, useState } from "react";
import * as Scenes from "@moticon/react/scenes";
import type { MoticonScene, MoticonSceneHandle } from "@moticon/react/scenes";
import { Check, Copy, RefreshCw } from "@moticon/react";

const SCENES = Object.entries(Scenes)
  .filter((entry): entry is [string, MoticonScene] => entry[0].startsWith("Scene") && Boolean((entry[1] as MoticonScene).layers))
  .map(([name, Scene]) => ({ name, Scene, label: name.replace(/^Scene/, "").replace(/([a-z])([A-Z])/g, "$1 $2") }));

const ACCENTS = ["#18c37a", "#4f7dff", "#ff4f8b", "#ffb21f", "#8b5cf6"];

export function ScenesGallery() {
  const [accent, setAccent] = useState(ACCENTS[0]);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Accent color">
        <span className="mr-1 text-sm text-muted">Accent</span>
        {ACCENTS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setAccent(c)}
            aria-label={`Accent ${c}`}
            aria-pressed={accent === c}
            className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${accent === c ? "border-foreground" : "border-transparent"}`}
            style={{ background: c }}
          />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SCENES.map(({ name, Scene, label }) => (
          <SceneCard key={name} name={name} label={label} Scene={Scene} accent={accent} />
        ))}
      </div>
    </>
  );
}

function SceneCard({ name, label, Scene, accent }: { name: string; label: string; Scene: MoticonScene; accent: string }) {
  const ref = useRef<MoticonSceneHandle>(null);
  const [copied, setCopied] = useState(false);
  const code = `import { ${name} } from "@moticon/react/scenes";\n\n<${name} size={160} accent="${accent}" />`;
  return (
    <article className="card flex flex-col overflow-hidden">
      <button
        type="button"
        onClick={() => ref.current?.play()}
        aria-label={`Replay ${label}`}
        className="motion-preview-surface flex h-56 items-center justify-center text-foreground"
      >
        <Scene ref={ref} size={160} accent={accent} />
      </button>
      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">{label}</p>
          <p className="truncate font-mono text-xs text-muted">{name}</p>
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" onClick={() => ref.current?.play()} className="btn btn-ghost btn-sm" aria-label={`Replay ${label}`}>
            <RefreshCw size={14} trigger="self" />
          </button>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(code).catch(() => {});
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            }}
            className="btn btn-secondary btn-sm"
          >
            {copied ? <Check size={14} trigger="none" /> : <Copy size={14} />} Code
          </button>
        </div>
      </div>
    </article>
  );
}
