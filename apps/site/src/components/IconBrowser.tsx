"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { iconComponents, iconMeta, type IconMeta } from "@/lib/icons";
import { clearCollection, toggleInCollection, useCollection } from "@/lib/collection";
import { IconCell } from "@/components/IconCell";
import { SelectMenu } from "@/components/SelectMenu";
import { searchIcons } from "@/lib/search";
import Link from "next/link";
import { ArrowRight, Check, Copy, Search, X } from "@moticon/react";

const CATEGORIES = [...new Set(iconMeta.map((item) => item.category))].sort();
const MECHANICS = [...new Set(iconMeta.map((item) => item.mechanic))].sort();
const COUNTS = iconMeta.reduce<Record<string, number>>((acc, item) => {
  acc[item.category] = (acc[item.category] ?? 0) + 1;
  return acc;
}, {});

/** The newest release that added icons: its icons get the "New" filter. */
const versionKey = (v: string) => v.split(".").map((n) => n.padStart(4, "0")).join(".");
const LATEST = iconMeta.map((m) => m.added).sort((a, b) => versionKey(b).localeCompare(versionKey(a)))[0];

type Kind = "all" | "once" | "pose" | "toggle" | "new";
function kindOf(meta: IconMeta): Exclude<Kind, "all" | "new"> {
  const motion = iconComponents[meta.name]?.motion;
  if (motion?.toggle) return "toggle";
  return motion?.mode === "hold" ? "pose" : "once";
}

/** Words people search for most, offered under the search box. */
const POPULAR = ["notification", "delete", "loading", "menu", "like", "settings", "upload", "success", "dark mode", "chat"];

/** What the home page shows before anyone searches: the icons people reach for most. */
const FEATURED = [
  "Bell", "Heart", "Search", "Settings", "Mail", "Trash", "Download", "Upload", "Check", "X",
  "Plus", "ArrowRight", "Home", "User", "Calendar", "Clock", "Camera", "Lock", "Star", "Send",
  "Share", "Copy", "Filter", "Wifi", "Battery", "Rocket", "CloudRain", "Sun", "Moon", "Sparkles",
];

export function IconBrowser({
  full = false,
  autoFocus = false,
  limit,
}: {
  /** The full catalogue page adds mechanic filter, sort and URL category. */
  full?: boolean;
  autoFocus?: boolean;
  /** Show at most this many icons and link to the full catalogue for the rest. */
  limit?: number;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [mechanic, setMechanic] = useState("all");
  const [sort, setSort] = useState<"name" | "mechanic" | "category">("name");
  const [size, setSize] = useState(28);
  const [kind, setKind] = useState<Kind>("all");
  const [gridColor, setGridColor] = useState("");
  const [gridStroke, setGridStroke] = useState(1.75);
  const [copiedSet, setCopiedSet] = useState<string | null>(null);
  const collection = useCollection();
  const picked = useMemo(() => new Set(collection), [collection]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!full) return;
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("category");
    const q = params.get("q");
    const frame = window.requestAnimationFrame(() => {
      if (initial && CATEGORIES.includes(initial)) setCategory(initial);
      if (q) setQuery(q);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [full]);

  useEffect(() => {
    if (autoFocus && window.matchMedia("(min-width: 768px)").matches) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  // Typing stays instant; the grid catches up right after.
  const deferredQuery = useDeferredValue(query);
  const filtered = useMemo(() => {
    const q = deferredQuery.trim();
    const found = searchIcons(iconMeta, q).filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (mechanic === "all" || item.mechanic === mechanic) &&
        (kind === "all" || (kind === "new" ? item.added === LATEST : kindOf(item) === kind))
    );
    // While searching, the default order is best match first.
    if (q && sort === "name") return found;
    return found
      .toSorted((a, b) =>
        sort === "name"
          ? a.name.localeCompare(b.name)
          : sort === "category"
            ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
            : a.mechanic.localeCompare(b.mechanic) || a.name.localeCompare(b.name)
      );
  }, [category, mechanic, deferredQuery, sort, kind]);

  const order = useMemo(() => new Map(filtered.map((item, i) => [item.name, i])), [filtered]);
  const hasFilters = query || category !== "all" || mechanic !== "all" || kind !== "all";

  // Home page: a short, curated set; searching or picking a category shows the first matches.
  const limited = useMemo(() => {
    if (!limit) return null;
    const pool = !deferredQuery.trim() && category === "all" ? FEATURED.map((n) => iconMeta.find((m) => m.name === n)!).filter(Boolean) : filtered;
    return pool.slice(0, limit);
  }, [limit, deferredQuery, category, filtered]);
  const allHref = (() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "all") params.set("category", category);
    const s = params.toString();
    return s ? `/icons?${s}` : "/icons";
  })();

  function clearFilters() {
    setQuery("");
    setCategory("all");
    setMechanic("all");
    setKind("all");
  }

  function copyCollection(what: "import" | "jsx") {
    const imports = `import { ${collection.join(", ")} } from "@moticon/react";`;
    const text = what === "import" ? imports : `${imports}\n\n${collection.map((n) => `<${n} />`).join("\n")}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedSet(what);
    window.setTimeout(() => setCopiedSet(null), 1200);
  }

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 border-b border-transparent bg-background/85 px-4 pb-3 pt-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <label className="flex h-14 items-center gap-3 rounded-2xl border border-border-strong bg-surface px-4 shadow-[var(--shadow)] transition-colors focus-within:border-accent">
          <Search size={20} className="shrink-0 text-muted" trigger="none" />
          <input
            ref={inputRef}
            id="icon-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${iconMeta.length} icons by name, tag or motion`}
            className="focus-shell-input min-w-0 flex-1 bg-transparent text-[16px] text-foreground placeholder:text-faint"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-surface-raised hover:text-foreground"
            >
              <X size={16} trigger="none" />
            </button>
          ) : (
            <span className="num hidden text-sm text-faint sm:inline">{filtered.length} icons</span>
          )}
        </label>

        {full && !query && (
          <div className="no-scrollbar mt-2.5 flex items-center gap-1.5 overflow-x-auto text-xs" aria-label="Popular searches">
            <span className="shrink-0 text-faint">Popular:</span>
            {POPULAR.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => setQuery(word)}
                className="shrink-0 rounded-full border border-border px-2.5 py-1 text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                {word}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center gap-3">
          <div className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto" role="group" aria-label="Categories">
            <button type="button" className="chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
              All <span className="chip-count">{iconMeta.length}</span>
            </button>
            {CATEGORIES.map((value) => (
              <button key={value} type="button" className="chip" aria-pressed={category === value} onClick={() => setCategory(value)}>
                {value} <span className="chip-count">{COUNTS[value]}</span>
              </button>
            ))}
          </div>
          <label className="hidden shrink-0 items-center gap-2 text-xs text-muted lg:flex">
            Size
            <input
              id="icon-size"
              type="range"
              min="20"
              max="40"
              step="2"
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
              className="w-24"
            />
            <span className="num w-9 text-foreground">{size}px</span>
          </label>
        </div>

        {full && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <SelectMenu
              value={mechanic}
              onChange={setMechanic}
              ariaLabel="Filter by motion"
              className="w-48"
              options={[{ value: "all", label: "All motions" }, ...MECHANICS.map((value) => ({ value, label: value }))]}
            />
            <SelectMenu
              value={kind}
              onChange={(value) => setKind(value as Kind)}
              ariaLabel="Filter by how icons play"
              className="w-48"
              options={[
                { value: "all", label: "Every kind" },
                { value: "once", label: "Plays once" },
                { value: "pose", label: "Holds a pose" },
                { value: "toggle", label: "Two states (toggles)" },
                { value: "new", label: `New in ${LATEST}` },
              ]}
            />
            <SelectMenu
              value={sort}
              onChange={(value) => setSort(value as "name" | "mechanic" | "category")}
              ariaLabel="Sort icons"
              className="w-44"
              options={[
                { value: "name", label: "Sort by name" },
                { value: "mechanic", label: "Sort by motion" },
                { value: "category", label: "Sort by category" },
              ]}
            />
            <label className="flex items-center gap-2 text-xs text-muted">
              Color
              <input
                type="color"
                value={/^#[0-9a-f]{6}$/i.test(gridColor) ? gridColor : "#0a8a55"}
                onChange={(event) => setGridColor(event.target.value)}
                aria-label="Color for every icon"
                className="h-8 w-9 cursor-pointer rounded-lg border border-border bg-transparent p-0.5"
              />
              {gridColor && (
                <button type="button" onClick={() => setGridColor("")} className="text-xs text-muted hover:text-foreground">
                  Reset
                </button>
              )}
            </label>
            <label className="flex items-center gap-2 text-xs text-muted">
              Stroke
              <input
                type="range"
                min="1"
                max="3"
                step="0.25"
                value={gridStroke}
                onChange={(event) => setGridStroke(Number(event.target.value))}
                aria-label="Stroke for every icon"
                className="w-20"
              />
              <span className="num w-8 text-foreground">{gridStroke.toFixed(2)}</span>
            </label>
            <span className="num ml-auto text-sm text-muted">{filtered.length} results</span>
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="btn btn-ghost btn-sm">
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border-strong px-6 py-20 text-center">
          <Search size={28} className="text-faint" />
          <p className="text-base font-medium">No icon matches &ldquo;{query}&rdquo;</p>
          <p className="max-w-sm text-sm text-muted">
            Try a shorter word, a motion like &ldquo;swing&rdquo; or &ldquo;draw&rdquo;, or clear the filters.
          </p>
          <button type="button" onClick={clearFilters} className="btn btn-secondary btn-sm mt-2">
            Clear filters
          </button>
        </div>
      )}
      {limited ? (
        <>
          <div className="mt-4 grid grid-cols-3 gap-1 min-[480px]:grid-cols-5 sm:grid-cols-6 lg:grid-cols-10">
            {limited.map((meta) => (
              <IconCell key={meta.name} meta={meta} size={size} />
            ))}
          </div>
          {filtered.length > 0 && (
            <div className="mt-6 flex flex-col items-center gap-3 text-center">
              <Link href={allHref} className="btn btn-secondary h-11 rounded-2xl px-6">
                {hasFilters ? `See all ${filtered.length} matches` : `Browse all ${iconMeta.length} icons`}
                <ArrowRight size={16} />
              </Link>
              <p className="num text-xs text-faint">
                Showing {limited.length} of {hasFilters ? filtered.length : iconMeta.length}
              </p>
            </div>
          )}
        </>
      ) : (
        /* Every icon stays mounted: filters and sorting only hide and reorder,
           so typing or switching categories never rebuilds 415 animated icons. */
        <div className="mt-4 grid grid-cols-3 gap-1 min-[480px]:grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-10">
          {iconMeta.map((meta) => (
            <IconCell
              key={meta.name}
              meta={meta}
              size={size}
              hidden={!order.has(meta.name)}
              order={order.get(meta.name) ?? 0}
              color={gridColor}
              strokeWidth={gridStroke}
              picked={picked.has(meta.name)}
              onPick={toggleInCollection}
            />
          ))}
        </div>
      )}

      {full && collection.length > 0 && (
        <div
          className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-3xl flex-wrap items-center gap-3 rounded-2xl border border-border-strong bg-surface/95 px-4 py-3 shadow-[var(--shadow)] backdrop-blur-xl"
          role="region"
          aria-label="Your collection"
        >
          <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
            <span className="num shrink-0 text-sm font-semibold">{collection.length} in collection</span>
            {collection.map((name) => {
              const Icon = iconComponents[name];
              return Icon ? (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleInCollection(name)}
                  title={`Remove ${name}`}
                  aria-label={`Remove ${name} from collection`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-raised text-foreground"
                >
                  <Icon size={16} trigger="self" />
                </button>
              ) : null;
            })}
          </div>
          <button type="button" onClick={() => copyCollection("import")} className="btn btn-secondary btn-sm">
            {copiedSet === "import" ? <Check size={14} trigger="none" /> : <Copy size={14} />} Copy import
          </button>
          <button type="button" onClick={() => copyCollection("jsx")} className="btn btn-primary btn-sm">
            {copiedSet === "jsx" ? <Check size={14} trigger="none" /> : <Copy size={14} />} Copy JSX
          </button>
          <button type="button" onClick={clearCollection} className="btn btn-ghost btn-sm">
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
