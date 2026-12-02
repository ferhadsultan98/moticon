import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Icon3DDetail } from "@/components/three/Icon3DDetail";
import { iconMeta } from "@/lib/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return iconMeta.map((item) => ({ name: item.name }));
}

export async function generateMetadata({ params }: PageProps<"/3d/[name]">): Promise<Metadata> {
  const { name } = await params;
  const meta = iconMeta.find((item) => item.name === name);
  if (!meta) return {};
  const description = `${meta.name} as a glossy, animated 3D icon. Download it as a transparent PNG or a GLB model.`;
  return {
    title: `${meta.name} in 3D`,
    description,
    openGraph: { title: `${meta.name} in 3D — moticon`, description, images: [] },
    twitter: { card: "summary", title: `${meta.name} in 3D — moticon`, description, images: [] },
  };
}

export default async function Icon3DPage({ params }: PageProps<"/3d/[name]">) {
  const { name } = await params;
  if (!iconMeta.some((item) => item.name === name)) notFound();
  return (
    <>
      <Icon3DDetail name={name} />
      <Footer />
    </>
  );
}
