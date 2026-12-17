// Work experience, shown in the Work section's "Experience" view. Each row
// gets a hover card (a small slide): logo, role, a short blurb and three
// numbers. Keep blurbs under ~180 characters so the card stays one size.

export type Experience = {
  slug: string;
  company: string;
  role: string;
  /** Shown on the row and the card, e.g. "Nov 2026 – Present" (en dash, never an em dash). */
  period: string;
  /** One line for the index row. Lead with the outcome. */
  outcome: string;
  /** Two sentences at most, for the hover card. */
  blurb: string;
  logo: {
    src: string;
    /** Wordmarks already spell the name; marks get the name set beside them. */
    kind: "wordmark" | "mark";
    /** Rendered height in px; wordmarks with tall ascenders need less. */
    height: number;
  };
  /** Exactly three, so the card's bottom row stays even. */
  stats: [Stat, Stat, Stat];
  /** Optional case study for the row to link to. */
  href?: string;
};

type Stat = { value: string; label: string };

export const EXPERIENCE: Experience[] = [
  {
    slug: "amazon",
    company: "Amazon",
    role: "Data Engineer",
    period: "Incoming",
    outcome: "Building the data pipelines that decisions run on",
    blurb:
      "Joining Amazon as a data engineer to design ETL pipelines and data models at Amazon scale, so the teams relying on them can trust the numbers they decide with.",
    logo: { src: "/logos/amazon.svg", kind: "wordmark", height: 26 },
    stats: [
      { value: "ETL", label: "pipelines" },
      { value: "Models", label: "data modeling" },
      { value: "Scale", label: "Amazon-size data" },
    ],
  },
  {
    slug: "zoox",
    company: "Zoox",
    role: "Data Analyst",
    period: "Nov 2026 – Present",
    outcome: "Optimizing how much time robotaxis spend driving in autonomy",
    blurb:
      "I analyze every factor in fleet operations that shapes how much time our robotaxis spend in autonomy, using regression in PySpark and SQL to find what raises it most.",
    logo: { src: "/logos/zoox.svg", kind: "wordmark", height: 26 },
    stats: [
      { value: "10%", label: "projected lift in time utilization" },
      { value: "1M+", label: "rows of sensor logs" },
      { value: "3K+", label: "miles analyzed" },
    ],
  },
  {
    slug: "google",
    company: "Google",
    role: "Campus Ambassador",
    period: "Aug 2026 – Present",
    outcome: "Bringing Gemini to Berkeley through workshops and fireside chats",
    blurb:
      "I bring Gemini to Berkeley students by hosting fireside chats and hands-on workshops on AI tooling. I also built RELAY, a Gemini tutor that checks each step before moving on.",
    logo: { src: "/logos/google.svg", kind: "wordmark", height: 26 },
    stats: [
      { value: "Gemini", label: "for students" },
      { value: "Workshops", label: "on AI tooling" },
      { value: "RELAY", label: "Gemini tutor app" },
    ],
    href: "/work/relay",
  },
  {
    slug: "vss",
    company: "Venture Strategy Solutions",
    role: "Project Manager",
    period: "Jan 2026 – Present",
    outcome: "Leading a semester-long strategy engagement for a startup",
    blurb:
      "Leading consultants at Berkeley's startup strategy group (past clients include Figma, Calm and Canva): scoping the work, running weekly client calls and delivering the plan.",
    logo: { src: "/logos/vss.png", kind: "mark", height: 36 },
    stats: [
      { value: "12", label: "week engagement" },
      { value: "4 to 5", label: "consultants led" },
      { value: "100+", label: "page final report" },
    ],
  },
  {
    slug: "astranis",
    company: "Astranis",
    role: "Software Engineering Consultant",
    period: "Sep – Dec 2026",
    outcome: "Competitive intelligence across the satellite market",
    blurb:
      "Built a competitive-intelligence platform that pulled government and industry data into one place, tracking defense contracts and flagging when key customers talked to rivals.",
    logo: { src: "/logos/astranis.svg", kind: "wordmark", height: 20 },
    stats: [
      { value: "6", label: "data sources" },
      { value: "33", label: "competitors mapped" },
      { value: "14", label: "accounts on alert" },
    ],
  },
  {
    slug: "nasa",
    company: "NASA",
    role: "AI Engineering Intern",
    period: "May – Aug 2026",
    outcome: "A funding dashboard and RAG agents to guide what NASA researches next",
    blurb:
      "Analyzed two decades of proposals and built a dashboard showing NASA's Astrophysics Division where demand outpaces funding, to guide what it funds next. Also built 3 RAG agents over its archives.",
    logo: { src: "/logos/nasa.svg", kind: "mark", height: 40 },
    stats: [
      { value: "2,200", label: "proposals analyzed" },
      { value: "9", label: "science areas mapped" },
      { value: "1,100+", label: "files in RAG index" },
    ],
    href: "/work/nasa",
  },
  {
    slug: "haas",
    company: "Berkeley Haas",
    role: "Research Assistant",
    period: "Jan – Jun 2026",
    outcome: "Online experiments and a rebuilt site for economic policy research",
    blurb:
      "Built online RCTs in Qualtrics with real-time participant tracking for economic policy research, and redesigned Econ4UA.org for its 10,000+ users.",
    logo: { src: "/logos/haas.svg", kind: "wordmark", height: 24 },
    stats: [
      { value: "RCTs", label: "run online" },
      { value: "10,000+", label: "site users" },
      { value: "10+", label: "pages rebuilt" },
    ],
    href: "/work/haas",
  },
];
