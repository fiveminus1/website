import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

export interface Slide {
  src: string;
  full: string;
  alt: string;
  location?: string;
}

const images = import.meta.glob<{ default: ImageMetadata }>("../assets/gallery/*.{png,jpg,jpeg,webp,avif,gif}", {
  eager: true,
});

// Locations keyed by filename in src/assets/gallery.
// Images without an entry fall back to their filename as the location.
const locations: Record<string, string> = {
  "arita.jpg": "Arita, Japan",
  "bodegabay.jpg": "Bodega Bay, California",
  "hawaiihike.jpg": "Kuli'ou'ou Ridge Trail, Hawaii",
  "honolulu.jpg": "Waikiki Beach, Hawaii",
  "seoul.jpg": "Seoul, South Korea",
  "palosverdes.jpg": "Palos Verdes, California",
  "yasukuni.jpg": "Tokyo, Japan",
};

export async function getSlides(): Promise<Slide[]> {
  const entries = Object.entries(images).sort(([a], [b]) => a.localeCompare(b));
  return Promise.all(
    entries.map(async ([path, mod]) => {
      const optimized = await getImage({ src: mod.default, width: 1200, format: "webp" });
      const full = await getImage({ src: mod.default, width: 2400, format: "webp" });
      const file = path.split("/").pop()!;
      const name = file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      const location = locations[file] ?? name;
      return { src: optimized.src, full: full.src, alt: location, location };
    }),
  );
}
