import type { Metadata } from "next";
import Link from "next/link";
import { ExampleGallery } from "@/components/ExampleGallery";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Examples",
  description: "Practical interface patterns built with moticon animated icons, flat and in 3D.",
};

export default function ExamplesPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">Examples</p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Motion belongs in the interface.</h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Patterns for actions, status and feedback, flat and in 3D. Hover, focus or tap the controls to see how the motion supports what they do.
          </p>
        </div>

        <ExampleGallery />

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/playground" className="btn btn-primary">
            Build your own
          </Link>
          <Link href="/docs" className="btn btn-secondary">
            Read the docs
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
