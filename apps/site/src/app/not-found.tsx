import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";

// Next.js already emits `<meta name="robots" content="noindex">` for not-found
// responses, so we only need to fix the title and drop the inherited
// `canonical: "/"` from the root layout (a 404 has no canonical).
export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-32 text-center">
        <p className="eyebrow">404</p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">This page doesn&rsquo;t exist</h1>
        <p className="mt-3 text-base leading-7 text-muted">
          The icon or page you were looking for isn&rsquo;t here. It may have been renamed, or the name is misspelled.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/icons" className="btn btn-primary">
            Browse all icons
          </Link>
          <Link href="/" className="btn btn-secondary">
            Go home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
