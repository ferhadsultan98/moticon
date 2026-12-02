"use client";

import type { IconMeta } from "@/lib/icons";
import { IconCell } from "@/components/IconCell";

/**
 * Grid of icons for a category or motion page. Each cell links to the icon's
 * page, so these pages act as crawlable hubs across the icon set.
 */
export function TaxonomyGrid({ icons }: { icons: IconMeta[] }) {
  return (
    <div className="grid grid-cols-3 gap-1 min-[480px]:grid-cols-4 sm:grid-cols-6 lg:grid-cols-8">
      {icons.map((meta) => (
        <IconCell key={meta.name} meta={meta} size={28} />
      ))}
    </div>
  );
}
