import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Playground } from "@/components/Playground";

export const metadata: Metadata = {
  title: "Playground",
  description: "Customize and preview all 415 moticon animated React icons, flat or in 3D.",
};

export default function PlaygroundPage() {
  return (
    <>
      <Playground />
      <Footer />
    </>
  );
}
