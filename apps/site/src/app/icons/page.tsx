import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { IconBrowser } from "@/components/IconBrowser";
import { iconMeta } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Icons",
  description: "Browse, search and copy every moticon animated React icon.",
};

export default function IconsPage() {
  return (
    <>
      <main className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div className="mb-6 max-w-2xl">
          <p className="eyebrow">Library</p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
            All {iconMeta.length} icons
          </h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Hover an icon to see its motion, click it to tune and copy it.
          </p>
        </div>
        <IconBrowser full autoFocus />
      </main>
      <Footer />
    </>
  );
}
