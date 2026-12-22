import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One drag-to-compare wipe. Both images need the same framing.
const wipe = z.object({
  before: z.string(),
  after: z.string(),
  before_label: z.string().default("Before"),
  after_label: z.string().default("After"),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    order: z.number(),
    category: z.enum(["vfx-3d", "amv", "edits"]).default("vfx-3d"),
    software: z.array(z.string()).default([]),
    thumbnail: z.string().default(""),
    vimeo_id: z.string().default(""), // e.g. "123456789" — takes priority over youtube_id/cover_video if set
    youtube_id: z.string().default(""), // e.g. "dQw4w9WgXcQ" — takes priority over cover_video if set
    cover_video: z.string().default(""),
    gallery: z.array(z.string()).default([]),
    context: z.string().default(""), // e.g. "SCAD · VSFX 210 · Fall 2026"
    // Process breakdown, shown as numbered stages under the main video.
    // Each step uses at most one media source: compare > video > vimeo_id > youtube_id > image.
    process: z
      .array(
        z.object({
          title: z.string(),
          text: z.string().default(""),
          image: z.string().default(""),
          video: z.string().default(""), // local mp4, plays as a silent loop
          vimeo_id: z.string().default(""),
          youtube_id: z.string().default(""),
          compare: z.union([wipe, z.array(wipe)]).optional(), // a list stacks several wipes
          caption: z.string().default(""),
        })
      )
      .default([]),
    // Google Slides link, a PDF in public/files/, or any other URL (shown as a link).
    presentation: z.string().default(""),
  }),
});

export const collections = { projects };
