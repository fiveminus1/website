import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const entries = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/entries" }),
  schema: z.object({
    title: z.string(),
    label: z.string().optional(),
    icon: z.string().optional(), 
    group: z.enum(["Experience", "Other"]),
    order: z.number().default(0),
    subtitle: z.string().optional(), 
  }),
});

export const collections = { entries };
