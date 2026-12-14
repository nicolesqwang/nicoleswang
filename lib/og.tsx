import { ImageResponse } from "next/og";
import { tokens } from "./tokens";
import { getOpenToLabel } from "./season";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
  "Nicole Wang. Data Science and Economics at UC Berkeley. I like seeing how data drives the decisions behind real work.";

// Shared renderer for the Open Graph and Twitter cards.
export function renderOgImage() {
  const dots = `radial-gradient(${tokens.sage} 1.5px, transparent 1.5px)`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 100px",
          background: tokens.paper,
          backgroundImage: dots,
          backgroundSize: "28px 28px",
          color: tokens.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: tokens.inkMuted }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: tokens.rose }} />
          Open to {getOpenToLabel()} roles
        </div>
        <div style={{ marginTop: 28, fontSize: 128, letterSpacing: -3, lineHeight: 1 }}>Nicole Wang</div>
        <div style={{ marginTop: 28, fontSize: 40, color: tokens.ink, maxWidth: 900 }}>
          I like seeing how data drives the decisions behind real work.
        </div>
        <div style={{ marginTop: 20, fontSize: 26, color: tokens.moss }}>
          Data Science and Economics, UC Berkeley
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
