import { notFound } from "next/navigation";
import { StillRenderer } from "@/components/three/StillRenderer";

// Development tool: renders every 3D icon to public/3d/<Name>.webp.
// Open /3d/render while `npm run dev` runs, after changing icons or the 3D look.
export default function RenderStillsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <StillRenderer />;
}
