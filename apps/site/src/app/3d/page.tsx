import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ThreeGallery } from "@/components/three/ThreeGallery";

export const metadata: Metadata = {
  title: "3D icons",
  description: "Every moticon icon as a glossy, animated real-time 3D shape.",
};

export default function ThreeDPage() {
  return (
    <>
      <main className="w-full min-w-0">
        <ThreeGallery />
      </main>
      <Footer />
    </>
  );
}
