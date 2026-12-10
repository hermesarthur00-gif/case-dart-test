import { ImageResponse } from "next/og";
import { OG_SIZE, imageData, ogAssets } from "@/lib/og";

export const alt = "Case d'art — Des œuvres uniques qui se racontent";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const { font } = await ogAssets();
  const [a, b, c] = await Promise.all([imageData("images/heritage.jpg"), imageData("images/la-danseuse.jpg"), imageData("images/silence-blanc.jpg")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5F5F3", padding: 40, fontFamily: "Rugis" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#0E0E0E", color: "#fff", borderRadius: 999, padding: "14px 26px", fontSize: 26, letterSpacing: 1 }}>
            CASE D&apos;ART
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#4F6BFF" }} />
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#6B6B68", fontFamily: "sans-serif", letterSpacing: 3 }}>MAISON D&apos;ART · PIÈCES UNIQUES</div>
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, color: "#0E0E0E", marginTop: 34, maxWidth: 1000 }}>Des œuvres uniques qui se racontent</div>
        <div style={{ display: "flex", gap: 16, marginTop: "auto", height: 250 }}>
          {[a, b, c].map((src, i) => (
            <div key={i} style={{ display: "flex", position: "relative", flex: i === 1 ? 1.3 : 1, borderRadius: 28, overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" width={460} height={250} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              {i === 1 && (
                <div style={{ position: "absolute", right: 0, bottom: 0, display: "flex", background: "#F5F5F3", borderTopLeftRadius: 24, padding: "10px 0 0 10px" }}>
                  <div style={{ width: 54, height: 54, borderRadius: 54, background: "#2340D8", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 28 }}></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Rugis", data: font, style: "normal", weight: 400 }] },
  );
}
