import { ImageResponse } from "next/og";
import { tokens } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: tokens.paper,
        }}
      >
        <svg width="118" height="76" viewBox="0 0 100 64" fill="none">
          <path
            d="M8,8 L8,56 M8,8 L34,56 M34,8 L34,56 L54,18 L74,56 L94,8"
            stroke={tokens.ink}
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
