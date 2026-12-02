import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { IconDetail } from "@/components/IconDetail";
import { IconAbout } from "@/components/IconAbout";
import { IconJsonLd } from "@/components/IconJsonLd";
import { iconMeta } from "@/lib/icons";
import { getIconDetail, humanizeName, metaDescription, pageHeading, pageTitle } from "@/lib/icon-copy";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return iconMeta.map((item) => ({ name: item.name }));
}

export async function generateMetadata({ params }: PageProps<"/icons/[name]">): Promise<Metadata> {
  const { name } = await params;
  const meta = iconMeta.find((item) => item.name === name);
  if (!meta) return {};

  const title = pageTitle(meta);
  const description = metaDescription(meta);
  const human = humanizeName(meta.name).toLowerCase();

  return {
    title,
    description,
    keywords: [
      `animated ${human} icon`,
      `${human} icon react`,
      `react ${human} icon`,
      `${human} 3d icon`,
      `${meta.mechanic} animated icon`,
      "animated react icons",
      ...meta.tags,
      ...meta.aliases,
    ],
    alternates: { canonical: `/icons/${meta.name}` },
    openGraph: { title: `${title} — moticon`, description, url: absoluteUrl(`/icons/${meta.name}`), type: "article" },
    twitter: { card: "summary_large_image", title: `${title} — moticon`, description },
  };
}

export default async function IconPage({ params }: PageProps<"/icons/[name]">) {
  const { name } = await params;
  const meta = iconMeta.find((item) => item.name === name);
  if (!meta) notFound();

  return (
    <>
      <IconJsonLd meta={meta} detail={getIconDetail(name)} heading={pageHeading(meta)} />
      <IconDetail name={name} />
      <IconAbout meta={meta} />
      <div className="h-20" />
      <Footer />
    </>
  );
}
