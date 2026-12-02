import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const entries = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/entries" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    label: z.string().optional(),
    icon: image().optional(),
    group: z.enum(["Work", "Experience"]),
    order: z.number().default(0),
    subtitle: z.string().optional(),
    technologies: z.array(z.string()).default([]),
  }),
});

export const collections = { entries };
