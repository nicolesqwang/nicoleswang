// Mirror of the color tokens in app/globals.css, for the image routes
// (icon, apple-icon, OG/Twitter cards), which render outside the DOM and
// can't read CSS variables. Keep both in sync.
export const tokens = {
  paper: "#FBFAF3",
  wash: "#EEF1DE",
  ink: "#2E372C",
  inkMuted: "#5C6555",
  rose: "#E3AEB8",
  roseInk: "#A8566A",
  sage: "#C3C7A6",
  moss: "#5E6B4F",
  butter: "#F1F0C8",
  mint: "#D9E4E0",
  sky: "#CBDDE0",
  blush: "#F0D6DB",
  chartreuse: "#E9ECCF",
} as const;
