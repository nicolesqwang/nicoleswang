// Photos that are still placeholders. Drop an image into /public and set
// the path here; the placeholder disappears on its own.

export type Photo = { src: string; alt: string; position?: string } | null;

/** Landing page photo, shown beside your name. Portrait (4:5) works best. */
export const HERO_PHOTO: Photo = {
  src: "/me/hero.jpg",
  alt: "Nicole smiling at a cafe table with a green smoothie, framed art on the wall behind her.",
  position: "50% 35%",
};

/** About section, "Right now" chapter. */
export const NOW_PHOTO: Photo = {
  src: "/me/zoox-lobby.jpg",
  alt: "Nicole taking a mirror selfie in the Zoox office lobby, with the Zoox sign behind her.",
  position: "50% 50%",
};
