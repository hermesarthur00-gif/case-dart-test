import { ImageResponse } from "next/og";
import { OG_SIZE, imageData, ogAssets } from "@/lib/og";
import { ARTWORKS, catLabel, getArtwork } from "@/lib/data";
import { formatPrice } from "@/lib/i18n";

export const alt = "Œuvre Case d'art";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ARTWORKS.map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = getArtwork(slug) ?? ARTWORKS[0];
  const { font } = await ogAssets();
  const src = await imageData(w.image.replace(/^\//, ""));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F5F5F3", padding: 32, gap: 32, fontFamily: "Rugis" }}>
        <div style={{ display: "flex", position: "relative", width: 470, height: "100%", borderRadius: 32, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={470} height={566} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 0, top: 0, display: "flex", background: "#F5F5F3", borderBottomRightRadius: 24, padding: "0 10px 10px 0" }}>
            <div style={{ display: "flex", background: "#0E0E0E", color: "#fff", borderRadius: 999, padding: "10px 18px", fontSize: 18, fontFamily: "sans-serif", fontWeight: 600 }}>
              Pièce unique
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, background: "#0E0E0E", borderRadius: 32, padding: 44, color: "#fff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", fontSize: 26, letterSpacing: 1 }}>CASE D&apos;ART</div>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#4F6BFF" }} />
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#8C8C88", marginTop: "auto", fontFamily: "sans-serif", letterSpacing: 3 }}>
            {catLabel(w.category, "fr").toUpperCase()} · {w.year}
          </div>
          <div style={{ display: "flex", fontSize: w.title.fr.length > 10 ? 64 : 84, lineHeight: 1, marginTop: 14 }}>{w.title.fr}</div>
          <div style={{ display: "flex", fontSize: 24, color: "#B5B5B1", marginTop: 18, fontFamily: "sans-serif" }}>
            {w.medium.fr} · {w.dimensions}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 34, borderTop: "1px solid #262626", paddingTop: 26 }}>
            <div style={{ display: "flex", fontSize: 50 }}>{formatPrice(w.price, "fr")}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#2340D8", borderRadius: 999, padding: "14px 24px", fontSize: 22, fontFamily: "sans-serif", fontWeight: 600 }}>
              Découvrir l&apos;œuvre
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Rugis", data: font, style: "normal", weight: 400 }] },
  );
}
