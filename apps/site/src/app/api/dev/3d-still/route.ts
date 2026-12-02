// Development-only: saves pre-rendered 3D icon images into public/3d.
// The /3d/render page posts one image per icon here. Not available in production.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const NAME = /^[A-Za-z0-9]+$/;

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const { name, dataUrl } = (await request.json()) as { name?: string; dataUrl?: string };
  if (!name || !NAME.test(name) || !dataUrl?.startsWith("data:image/webp;base64,")) {
    return new Response("Bad request", { status: 400 });
  }
  const dir = path.join(process.cwd(), "public", "3d");
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(dataUrl.slice("data:image/webp;base64,".length), "base64");
  await writeFile(path.join(dir, `${name}.webp`), bytes);
  return Response.json({ ok: true, bytes: bytes.length });
}
