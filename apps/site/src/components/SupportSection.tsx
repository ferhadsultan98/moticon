import { Code, Coffee, Heart, Star } from "@moticon/react";
import { GITHUB_URL } from "@/lib/site";

const supportOptions = [
  {
    title: "Star it on GitHub",
    body: "The quickest way to help more people find the library.",
    label: "Open GitHub",
    href: GITHUB_URL,
    Icon: Star,
  },
  {
    title: "Sponsor moticon",
    body: "Help fund new icons, motion and accessibility work.",
    label: "Coming soon",
    Icon: Heart,
  },
  {
    title: "Buy me a coffee",
    body: "A small thank-you for keeping the library open source.",
    label: "Coming soon",
    Icon: Coffee,
  },
];

export function SupportSection() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="eyebrow">Support</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              Open source stays open with your help.
            </h2>
          </div>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn btn-secondary w-fit">
            <Code size={16} /> View source
          </a>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {supportOptions.map(({ title, body, label, href, Icon }) => {
            const content = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-raised text-foreground">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
                <span className={`mt-6 inline-flex text-sm font-medium ${href ? "text-accent" : "text-faint"}`}>{label}</span>
              </>
            );
            return href ? (
              <a key={title} href={href} target="_blank" rel="noreferrer" className="card block p-6 transition-shadow hover:shadow-[var(--shadow)]">
                {content}
              </a>
            ) : (
              <article key={title} data-moticon-trigger className="card p-6">
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
