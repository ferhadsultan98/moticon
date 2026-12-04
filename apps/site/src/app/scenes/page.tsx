import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { ScenesGallery } from "@/components/ScenesGallery";

export const metadata: Metadata = {
  title: "Scenes",
  description: "Animated empty, success and error state illustrations built from moticon icons, for React.",
};

export default function ScenesPage() {
  return (
    <>
      <main className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">Scenes</p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Empty states that move</h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Small illustrations for an empty inbox, no results, a success, an error or a lost connection. Each one is built from
            moticon icons with their own motion, plays when it scrolls into view and again on hover. Pick an accent, copy the
            code, and put your own words under it.{" "}
            <Link href="/docs#scenes" className="text-foreground underline underline-offset-4">
              How to use them
            </Link>
          </p>
        </div>
        <ScenesGallery />
      </main>
      <Footer />
    </>
  );
}
