import { renderOgImage } from "@/lib/og";

export const alt =
  "Nicole Wang. Data Science and Economics at UC Berkeley. I build data and AI tools that show their work.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
