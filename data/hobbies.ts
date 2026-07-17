export type Snapshot = {
  src: string;
  alt: string;
  href?: string;
};

export type Hobby = {
  slug: string;
  title: string;
  bg: string;
  accent: string;
  since: string;
  blurb: string;
  notable: string;
  tools: string[];
  // Two images shown on the collapsed card. Falls back to the striped
  // placeholder when omitted.
  cardImages?: [string, string];
  // Up to three images/links shown in the "a few snapshots" section of the
  // popup. Falls back to the striped placeholder when omitted.
  snapshots?: Snapshot[];
  // True for hobbies still being written up: the card shows a "coming
  // soon" tag instead of the hover preview, and the popup skips the
  // notable/tools/snapshots sections.
  comingSoon?: boolean;
};

export const HOBBIES: Hobby[] = [
  {
    slug: "arts-and-media",
    title: "Arts & Media",
    bg: "#F0D6DB",
    accent: "#D9A6B3",
    since: "Since age 5",
    blurb:
      "Started with oil pastels and acrylic paint at 5, picked up digital art at 12 (Procreate, Clip Studio Paint, Photoshop, every drawing tablet I could get my hands on), and added oil painting at 15. I bounce between traditional and digital depending on the mood and keep trying new styles instead of settling into one.",
    notable:
      "Scholastic Art & Writing Awards Gold Key: \"Last Day of School\" (Feb 2023) and \"Harmony\" (Feb 2024), Oil Painting & Digital Media. Congressional Art Competition 1st Place: \"Fighting Between Two Great Powers\" (Jun 2023), representing Dr. Ami Bera & Sacramento County at the U.S. Capitol, Digital Media.",
    tools: [
      "Oil paint",
      "Acrylic paint",
      "Oil pastels",
      "Canvas panels",
      "Procreate",
      "Clip Studio Paint",
      "Photoshop",
      "iPad + Apple Pencil",
      "Drawing tablet",
    ],
    cardImages: [
      "/hobbies/arts-and-media/last-day-of-school.jpg",
      "/hobbies/arts-and-media/fighting-between-two-great-powers.jpg",
    ],
    snapshots: [
      { src: "/hobbies/arts-and-media/last-day-of-school.jpg", alt: "Last Day of School — oil painting" },
      { src: "/hobbies/arts-and-media/harmony.jpg", alt: "Harmony — digital media" },
      {
        src: "/hobbies/arts-and-media/fighting-between-two-great-powers.jpg",
        alt: "Fighting Between Two Great Powers — digital media",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    bg: "#CBDDDF",
    accent: "#8FB6C2",
    since: "Coming soon",
    blurb: "Still putting this one together — case studies and process shots coming soon.",
    notable: "",
    tools: [],
    comingSoon: true,
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    bg: "#D9CFEF",
    accent: "#B8A8E0",
    since: "Since age 8",
    blurb:
      "Started cutting clips together when I was 8 and never really stopped. These days I edit for clubs, promo work, and student ambassador content, plus a YouTube channel I keep just for fun.",
    notable:
      "Edited for the SEVA Awards. Previously Marketing Director at Storia AI. Runs a personal YouTube channel of vlogs and recaps.",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    cardImages: [
      "/hobbies/video-editing/turkey-trot-pt-2.jpg",
      "/hobbies/video-editing/cal-day.jpg",
    ],
    snapshots: [
      {
        src: "/hobbies/video-editing/turkey-trot-pt-2.jpg",
        alt: "TURKEY TROT PT. 2 — latest vlog on YouTube",
        href: "https://www.youtube.com/watch?v=ouPjmHC08yU",
      },
      {
        src: "/hobbies/video-editing/cal-day.jpg",
        alt: "CAL DAY — UC Berkeley admit day vlog on YouTube",
        href: "https://www.youtube.com/watch?v=XCyOQQnk7OA",
      },
      {
        src: "/hobbies/video-editing/aggie-day.jpg",
        alt: "AGGIE DAY — UC Davis admitted student day vlog on YouTube",
        href: "https://www.youtube.com/watch?v=UMd5DWOadGw",
      },
    ],
  },
  {
    slug: "photography",
    title: "Photography",
    bg: "#D7C59F",
    accent: "#BFA478",
    since: "Since 2018",
    blurb:
      "Mostly film, mostly people. I like the forced patience of not knowing how a shot turned out until weeks later.",
    notable: "Slowly building toward shooting a friend's event start to finish on film.",
    tools: ["35mm film camera", "Digital mirrorless", "Lightroom"],
  },
  {
    slug: "dance",
    title: "Dance",
    bg: "#E3AEB8",
    accent: "#C9788A",
    since: "Since 2017",
    blurb:
      "Grew up doing fan dance and have stuck with different forms of performance dance since. It's the most reliably joyful hour of my week.",
    notable: "Performed in a handful of showcases. Always down to learn a new style.",
    tools: ["Fan dance", "K-pop choreo", "Freestyle"],
  },
  {
    slug: "crochet",
    title: "Crochet",
    bg: "#F1F0C8",
    accent: "#D8C76A",
    since: "Since 2022",
    blurb:
      "Started with a scarf that took four months. Now mostly small things: granny squares, little stuffed animals, gifts for friends.",
    notable: "Goal this year is finishing an actual sweater instead of abandoning it at the sleeves.",
    tools: ["Crochet hook", "Yarn", "Stitch markers"],
  },
  {
    slug: "new-eats",
    title: "Trying New Eats",
    bg: "#ECE9BE",
    accent: "#D8C27A",
    since: "Always",
    blurb:
      "Always hunting for the next must-try restaurant or hole-in-the-wall spot. Ramen, dumplings, whatever has a line out the door, I'm probably already on the waitlist.",
    notable: "Keeping a running list of spots to try next. It never gets shorter.",
    tools: ["Yelp & Google Maps lists", "Waitlist apps", "An appetite for risk"],
  },
  {
    slug: "travel",
    title: "Travel",
    bg: "#C3C7A6",
    accent: "#8E9568",
    since: "Ongoing",
    blurb:
      "Always planning the next trip before finishing the photos from the last one. Drawn to anywhere with good light and good food.",
    notable: "Working through a loose list of national parks and night markets.",
    tools: ["Film camera", "A notebook that never gets enough use", "Google Maps lists"],
  },
];
