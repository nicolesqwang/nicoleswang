// Generated from each screenshot's accent color: a very light pastel used
// to fill the frame around images that don't match its aspect ratio.

export const VISUAL_TINTS: Record<string, string> = {
  "/work/avicii/hero.jpg": "#e9e2ef",
  "/work/avicii/library.jpg": "#e9e2ef",
  "/work/avicii/player.jpg": "#e2f5ed",
  "/work/avicii/processing.jpg": "#e9e2ef",
  "/work/bloomtasks/daily-tasks.jpg": "#f6e2e3",
  "/work/bloomtasks/landing.jpg": "#f6e2e2",
  "/work/bloomtasks/tasks-list.jpg": "#f6e2e3",
  "/work/econ4ua/donate.jpg": "#e2e3ef",
  "/work/econ4ua/home.jpg": "#e2e3ef",
  "/work/econ4ua/initiatives.jpg": "#e2e3ef",
  "/work/flightnu/analytics.jpg": "#e1f1ef",
  "/work/flightnu/brand.jpg": "#e1f1ef",
  "/work/flightnu/histogram.jpg": "#e2f5ec",
  "/work/flightnu/prediction.jpg": "#f6e0e1",
  "/work/flightnu/price-history.jpg": "#e2f5eb",
  "/work/flightnu/tracker.jpg": "#daf5e6",
  "/work/kali/landing.jpg": "#e5f5dc",
  "/work/kali/onchain-cards.jpg": "#e2f5e6",
  "/work/kali/problem.jpg": "#e5f5dc",
  "/work/nasa/how-it-works.jpg": "#e2e9ef",
  "/work/nasa/portfolio-dashboard.jpg": "#e2e9ef",
  "/work/nasa/program-profile.jpg": "#e2eaef",
  "/work/nasa/trends-report.jpg": "#dbeaef",
  "/work/relay/comparison.jpg": "#e2e6ef",
  "/work/relay/goal-path.jpg": "#e2e9ef",
  "/work/relay/guided-terminal.jpg": "#e2e8ef",
  "/work/relay/recovery.jpg": "#f6e2de",
  "/work/relay/relay-cover.jpg": "#e2e7ef",
  "/work/relay/verified-step.jpg": "#e2e7ef",
  "/work/wildfires/devastation.jpg": "#f6e5d5",
  "/work/wildfires/drone-data.jpg": "#f6e8dc",
  "/work/wildfires/hero.jpg": "#d8e8ef",
};

export function tintFor(src: string): string {
  return VISUAL_TINTS[src] ?? "var(--wash)";
}
