// Photo cards for the "Off the clock" row. Captions are first drafts in
// Nicole's voice, built only from facts she has written elsewhere on the
// site. Edit freely.

export type HobbyTag = "Painting" | "Video" | "Hiking" | "Eating";

export type HobbyCard = {
  src: string;
  alt: string;
  tag: HobbyTag;
  caption: string;
  /** Portrait photos get a taller card. */
  orientation: "portrait" | "landscape";
  href?: string;
  /** Beli handle, shown as a small Beli tag under the caption. */
  beli?: string;
};

export const HOBBY_INTRO =
  "Painting since I was five, editing video since I was eight, and always hunting for the next place to eat. Also fan dance, crochet and K-pop, which haven't made it onto camera yet.";

export const HOBBY_CARDS: HobbyCard[] = [
  {
    src: "/hobbies/arts-and-media/fighting-between-two-great-powers.jpg",
    alt: "Digital painting, Fighting Between Two Great Powers: two figures face off in front of an eagle and a dragon.",
    tag: "Painting",
    caption: "Fighting Between Two Great Powers. 1st place, Congressional Art Competition 2023, representing Sacramento County at the U.S. Capitol.",
    orientation: "portrait",
  },
  {
    src: "/hobbies/hiking/berkeley-hills-view.jpg",
    alt: "Two friends on a ridge in the Berkeley hills with the Bay behind them at sunset.",
    tag: "Hiking",
    caption: "The Bay from the Berkeley hills, right around sunset.",
    orientation: "landscape",
  },
  {
    src: "/hobbies/new-eats/matcha.jpg",
    alt: "Iced matcha latte in a glass next to a potted monstera.",
    tag: "Eating",
    caption: "Matcha has fully taken over my mornings. I whisk my own now.",
    orientation: "portrait",
  },
  {
    src: "/hobbies/video-editing/turkey-trot-pt-2.jpg",
    alt: "YouTube thumbnail for the vlog Turkey Trot Pt. 2, a group of friends with hand-drawn title lettering.",
    tag: "Video",
    caption: "Turkey Trot Pt. 2, my latest vlog. I've been cutting video since I was eight.",
    orientation: "landscape",
    href: "https://www.youtube.com/watch?v=ouPjmHC08yU",
  },
  {
    src: "/hobbies/arts-and-media/last-day-of-school.jpg",
    alt: "Oil painting, Last Day of School: a student skateboarding mid-air with a backpack flying behind.",
    tag: "Painting",
    caption: "Last Day of School. Oil painting, Scholastic Gold Key, 2023.",
    orientation: "portrait",
  },
  {
    src: "/hobbies/hiking/rock-river.jpg",
    alt: "A rocky river bend under a clear blue sky.",
    tag: "Hiking",
    caption: "A river bend near Sacramento, where I grew up on the trails.",
    orientation: "portrait",
  },
  {
    src: "/hobbies/new-eats/korean-bbq.jpg",
    alt: "Korean barbecue spread with a sizzling cheese dish and banchan.",
    tag: "Eating",
    caption: "I love Daeho.",
    orientation: "portrait",
  },
  {
    src: "/hobbies/arts-and-media/harmony.jpg",
    alt: "Digital artwork, Harmony: a figure on a glowing, colorful platform surrounded by app-like shapes.",
    tag: "Painting",
    caption: "Harmony. Digital, Scholastic Gold Key, 2024.",
    orientation: "portrait",
  },
  {
    src: "/hobbies/video-editing/cal-day.jpg",
    alt: "YouTube thumbnail for the vlog Cal Day, collaged photos from UC Berkeley's admitted student day.",
    tag: "Video",
    caption: "Cal Day, the vlog from Berkeley's admitted student day.",
    orientation: "landscape",
    href: "https://www.youtube.com/watch?v=XCyOQQnk7OA",
  },
  {
    src: "/hobbies/hiking/forest-valley.jpg",
    alt: "A green valley seen through a gap in tall trees.",
    tag: "Hiking",
    caption: "Slowly working through a Bay Area trail list.",
    orientation: "landscape",
  },
  {
    src: "/hobbies/new-eats/sushi-bao.jpg",
    alt: "Sushi rolls and bao buns on a restaurant table.",
    tag: "Eating",
    caption: "Follow me on Beli!",
    beli: "nicoleswang",
    orientation: "portrait",
  },
];
