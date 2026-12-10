import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export async function ogAssets() {
  const [font, medium, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/rugis.ttf")),
    readFile(join(process.cwd(), "assets/Satoshi-Medium.ttf")),
    readFile(join(process.cwd(), "assets/Satoshi-Bold.ttf")),
  ]);
  return {
    font,
    fonts: [
      { name: "Rugis", data: font, style: "normal" as const, weight: 400 as const },
      { name: "Satoshi", data: medium, style: "normal" as const, weight: 500 as const },
      { name: "Satoshi", data: bold, style: "normal" as const, weight: 700 as const },
    ],
  };
}

export async function imageData(publicPath: string) {
  const buf = await readFile(join(process.cwd(), "public", publicPath));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

/** Coin inversé dessiné pour les images Open Graph (le même motif que le site). */
export function OgNotch({ corner, size, color }: { corner: "br" | "tl"; size: number; color: string }) {
  const at = corner === "br" ? "0 0" : "100% 100%";
  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        ...(corner === "br" ? { right: 0, bottom: 0 } : { left: 0, top: 0 }),
        backgroundImage: `radial-gradient(circle at ${at}, transparent ${size - 0.5}px, ${color} ${size}px)`,
      }}
    />
  );
}
