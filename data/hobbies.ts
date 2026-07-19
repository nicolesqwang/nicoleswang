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
      "/hobbies/arts-and-media/cover-bamboo-falls.jpg",
      "/hobbies/arts-and-media/cover-childhood-memories.jpg",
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
      "/hobbies/video-editing/profile.jpg",
      "/hobbies/video-editing/turkey-trot-pt-2.jpg",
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
    slug: "hiking",
    title: "Hiking",
    bg: "#D7C59F",
    accent: "#BFA478",
    since: "Since childhood",
    blurb:
      "I love being out in nature, especially growing up in Sacramento surrounded by a ton of great trails. Would love to explore more around the Bay now that I'm up here.",
    notable: "Grew up on the trails around Sacramento. Slowly working through a Bay Area list.",
    tools: ["Hiking boots", "Trail maps", "AllTrails", "A good playlist"],
    cardImages: ["/hobbies/hiking/trail-view.jpg", "/hobbies/hiking/forest-valley.jpg"],
    snapshots: [
      { src: "/hobbies/hiking/berkeley-hills-view.jpg", alt: "Bay view from the Berkeley hills at sunset" },
      { src: "/hobbies/hiking/redwood-trail.jpg", alt: "Redwood grove on a forest trail" },
      { src: "/hobbies/hiking/rock-river.jpg", alt: "Rocky river bend along a Sacramento-area trail" },
    ],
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
      "Always hunting for the next must-try restaurant, cafe, bakery, or coffee shop, on top of cooking and trying new recipes at home. Recently gotten into whisking my own matcha, which has fully taken over my mornings.",
    notable: "Keeping a running list of spots to try next. It never gets shorter.",
    tools: ["Beli", "Yelp & Google Maps lists", "Waitlist apps", "Matcha whisk & bowl"],
    cardImages: ["/hobbies/new-eats/ramen-steak.jpg", "/hobbies/new-eats/korean-bbq.jpg"],
    snapshots: [
      { src: "/hobbies/new-eats/bento-boxes.jpg", alt: "Char siu and beef bento boxes" },
      { src: "/hobbies/new-eats/matcha.jpg", alt: "Homemade whisked matcha" },
      { src: "/hobbies/new-eats/sushi-bao.jpg", alt: "Sushi rolls and bao buns" },
    ],
  },
  {
    slug: "tbd",
    title: "???",
    bg: "#C3C7A6",
    accent: "#8E9568",
    since: "Coming soon",
    blurb: "Still deciding what goes here.",
    notable: "",
    tools: [],
    comingSoon: true,
  },
];
