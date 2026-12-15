import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
import { LEAF_PATH, LOGO_VIEWBOX, WORDMARK_PATH } from "@/components/logo-paths";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const [bold, italic] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/BricolageGrotesque-Bold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/InstrumentSerif-Italic.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f3ec",
          padding: "64px 72px",
          fontFamily: "Bricolage",
          color: "#0c1a13",
        }}
      >
        <svg viewBox={LOGO_VIEWBOX} width={300} height={61}>
          <path fill="#0c1a13" d={WORDMARK_PATH} />
          <path fill="#1e7a4c" d={LEAF_PATH} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 132, lineHeight: 0.9, letterSpacing: -5 }}>
          <span>Hacemos que</span>
          <span style={{ display: "flex", alignItems: "baseline" }}>
            lo
            <span
              style={{
                fontFamily: "Instrument",
                color: "#1e7a4c",
                marginLeft: 28,
                fontSize: 148,
                letterSpacing: -3,
                background: "#d5f35b",
                borderRadius: 40,
                padding: "0 22px",
              }}
            >
              bueno
            </span>
            <span style={{ marginLeft: 20 }}>crezca.</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#0e3b2b" }}>
          <span>{site.city}</span>
          <span style={{ background: "#0e3b2b", color: "#d5f35b", padding: "10px 24px", borderRadius: 999 }}>
            Doná con Mercado Pago →
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: bold, weight: 700, style: "normal" },
        { name: "Instrument", data: italic, weight: 400, style: "italic" },
      ],
    },
  );
}
