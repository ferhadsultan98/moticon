import Link from "next/link";
import type { IconMeta } from "@/lib/icons";
import {
  getIconDetail,
  humanizeName,
  interactionRows,
  motionSentence,
  purposeSentence,
  recommendedUses,
} from "@/lib/icon-copy";
import { slugify } from "@/lib/site";
import { hasMechanicPage } from "@/lib/taxonomy";

/**
 * Server-rendered, icon-specific prose and spec table, so every icon page is a
 * real documentation page for readers and crawlers, not just a live preview.
 */
export function IconAbout({ meta }: { meta: IconMeta }) {
  const detail = getIconDetail(meta.name);
  const human = humanizeName(meta.name);
  const uses = recommendedUses(meta);
  const rows = interactionRows(meta, detail);

  return (
    <section className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6" aria-label={`About the ${human} icon`}>
      <div className="grid gap-10 border-t border-border pt-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-8 text-[15px] leading-7 text-muted">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground">What the {human} icon is for</h2>
            <p className="mt-3">{purposeSentence(meta)}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground">How it moves</h2>
            <p className="mt-3">{motionSentence(meta, detail)}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground">Best used for</h2>
            <ul className="mt-3 space-y-1.5">
              {uses.map((use) => (
                <li key={use} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="first-letter:uppercase">{use}</span>
                </li>
              ))}
            </ul>
          </div>
          <p>
            More in{" "}
            <Link href={`/icons/category/${slugify(meta.category)}`} className="text-foreground underline underline-offset-4">
              {meta.category}
            </Link>
            {hasMechanicPage(meta.mechanic) && (
              <>
                {" "}and other icons that{" "}
                <Link href={`/icons/motion/${slugify(meta.mechanic)}`} className="text-foreground underline underline-offset-4">
                  {meta.mechanic}
                </Link>
              </>
            )}
            .
          </p>
        </div>
        <aside className="min-w-0">
          <h2 className="eyebrow">Animation spec</h2>
          <dl className="mt-3 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 px-4 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-mono text-xs text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
