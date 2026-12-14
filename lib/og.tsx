import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { tokens } from "./tokens";
import { getOpenToLabel } from "./season";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
  "Nicole Wang, data analyst at Zoox and Data Science and Economics student at UC Berkeley. I like seeing how data drives the decisions behind real work.";

const blob = (color: string, left: number, top: number, size: number) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width: size,
      height: size,
      borderRadius: 9999,
      backgroundImage: `radial-gradient(circle at 50% 50%, ${color} 0%, ${color} 38%, rgba(255,255,255,0) 70%)`,
    }}
  />
);

// Shared renderer for the Open Graph and Twitter cards (the link preview).
// Mirrors the landing page: white field, light blobs, serif name, hero photo.
export async function renderOgImage() {
  const dir = process.cwd();
  const [serif, serifItalic, mono, photo] = await Promise.all([
    readFile(join(dir, "assets/InstrumentSerif-Regular.ttf")),
    readFile(join(dir, "assets/InstrumentSerif-Italic.ttf")),
    readFile(join(dir, "assets/IBMPlexMono-Regular.ttf")),
    readFile(join(dir, "public/me/hero.jpg")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffffff",
          color: tokens.ink,
          fontFamily: "Instrument Serif",
        }}
      >
        {blob(tokens.butter, 760, -260, 620)}
        {blob(tokens.blush, 880, 330, 480)}
        {blob(tokens.chartreuse, -160, 360, 420)}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 84px",
            width: 760,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: `1.5px solid ${tokens.sage}`,
              background: "rgba(255,255,255,0.7)",
              fontFamily: "IBM Plex Mono",
              fontSize: 22,
              color: tokens.inkMuted,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, background: tokens.roseInk }} />
            Open to {getOpenToLabel()} roles
          </div>

          <div style={{ display: "flex", marginTop: 26, fontSize: 132, lineHeight: 1, letterSpacing: -3 }}>
            Nicole&nbsp;<span style={{ fontStyle: "italic", color: tokens.moss }}>Wang</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 50, lineHeight: 1.12 }}>
            <div style={{ display: "flex" }}>I like seeing how data</div>
            <div style={{ display: "flex" }}>
              <span style={{ fontStyle: "italic", color: tokens.roseInk }}>drives the decisions</span>
            </div>
            <div style={{ display: "flex" }}>behind real work.</div>
          </div>

          <div style={{ display: "flex", marginTop: 34, fontFamily: "IBM Plex Mono", fontSize: 21, color: tokens.inkMuted }}>
            Data Analyst, Zoox / UC Berkeley
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, paddingRight: 40 }}>
          <div
            style={{
              display: "flex",
              padding: 10,
              background: "#ffffff",
              borderRadius: 22,
              boxShadow: "0 24px 50px -20px rgba(46,55,44,0.35)",
              transform: "rotate(2deg)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc}
              alt=""
              width={330}
              height={440}
              style={{ borderRadius: 14, objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "IBM Plex Mono", data: mono, style: "normal", weight: 400 },
      ],
    }
  );
}
