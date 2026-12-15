import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.legalName} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const root = process.cwd();
  const [black, medium, logo] = await Promise.all([
    readFile(join(root, "assets/fonts/Montserrat-Black.ttf")),
    readFile(join(root, "assets/fonts/Raleway-Medium.ttf")),
    readFile(join(root, "public/brand/logo-sonrisas-del-corazon.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#ffffff" }}>
        {/* Bloque azul + línea negra: el juego con el borde */}
        <div style={{ position: "absolute", right: 70, top: 0, width: 230, height: 250, background: "#6282B0" }} />
        <div style={{ position: "absolute", right: 300, top: 0, bottom: 0, width: 6, background: "#111111" }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 70, background: "#FDDE55", borderTop: "6px solid #111111" }} />

        {/* Moño dorado */}
        <svg width="150" height="225" viewBox="0 0 48 72" fill="none" style={{ position: "absolute", right: 110, bottom: 120 }}>
          <path d="M21.5 37 39 69" stroke="#E2B900" strokeWidth="9" />
          <path d="M9 69 26.5 37C33 25 33.5 5 24 5S15 25 21.5 37" stroke="#FCD200" strokeWidth="9" strokeLinejoin="round" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 64px", width: 820 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={430} height={183} alt="" />
          <div
            style={{
              marginTop: 36,
              fontFamily: "Montserrat",
              fontSize: 50,
              lineHeight: 1.02,
              textTransform: "uppercase",
              color: "#111111",
            }}
          >
            Transformamos momentos difíciles en recuerdos que acompañan toda la vida.
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            display: "flex",
            left: 64,
            bottom: 18,
            fontFamily: "Raleway",
            fontSize: 26,
            color: "#111111",
          }}
        >
          {`Fundación · ${site.years} años acompañando a chicos en tratamiento oncológico`}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Montserrat", data: black, weight: 900, style: "normal" },
        { name: "Raleway", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
