import type { Icon3DHandle } from "@/components/three/Icon3D";

function save(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.click();
}

/** A transparent 1024 px PNG of the icon at rest, in its current colors. */
export function downloadPng(handle: Icon3DHandle | null, name: string) {
  const url = handle?.snapshot(1024);
  if (url) save(url, `${name}-3d.png`);
}

/** The icon as a binary glTF model, in its current colors. */
export async function downloadGlb(handle: Icon3DHandle | null, name: string) {
  const data = await handle?.glb();
  if (!data) return;
  const url = URL.createObjectURL(new Blob([data], { type: "model/gltf-binary" }));
  save(url, `${name}-3d.glb`);
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** How to use a 3D icon from the package, with the props the user picked. */
export function code3D(name: string, { color, speed = 1 }: { color?: string; speed?: number } = {}) {
  const props = ["size={160}", color ? `color="${color}"` : null, speed !== 1 ? `speed={${speed}}` : null].filter(Boolean);
  return `import { ${name} } from "@moticon/react/3d";

export function Example() {
  return <${name} ${props.join(" ")} />;
}`;
}
