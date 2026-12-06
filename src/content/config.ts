import { defineCollection, z } from 'astro:content';

// Optional Gaussian splat shown in a click-to-load 3D viewer (see components/SplatViewer.astro)
const splatSchema = z.object({
  src: z.string(),                                   // e.g. "/splats/multi-piezo-hydrophone.spz"
  caption: z.string().optional(),
  aspect: z.string().optional(),                     // CSS aspect-ratio, e.g. "4 / 3"
  azimuth: z.number().optional(),                    // degrees of left-right turn allowed
  polar: z.number().optional(),                      // degrees of up-down tilt allowed
  rotation: z.array(z.number()).length(3).optional(), // [x, y, z] degrees
  distance: z.number().optional(),
  brightness: z.number().optional(),                 // color multiplier, 1 = as exported
}).optional();

// Reusable video schema (single video entry)
const videoSchema = z.object({
  type: z.enum(['youtube', 'vimeo']),
  id: z.string(),
  hash: z.string().optional(),   // Vimeo unlisted video hash
  title: z.string().optional(),
  start: z.number().optional(),  // seconds
  end: z.number().optional(),    // seconds
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    thumbnail: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().optional(),
    videos: z.array(videoSchema).optional(),      // Multiple videos
    images: z.array(z.string()).optional(),        // Image gallery paths
    splat: splatSchema,
    mediaTypes: z.array(z.enum([
      'sound', '3d', 'video', 'interactive',
      'physical-computing', 'ar-vr', 'installation'
    ])).optional(),
    status: z.enum(['complete', 'in-progress', 'archived']).default('complete'),
    // "At a glance" strip (all optional)
    role: z.string().optional(),
    partner: z.string().optional(),
    when: z.string().optional(),     // display override, e.g. "2021-2022"; falls back to date
    venue: z.string().optional(),
    tools: z.array(z.string()).optional(),
    dissertation: z.boolean().default(false),
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    audioSamples: z.array(z.object({
      title: z.string().optional(),
      src: z.string(),
    })).optional(),
    imageCredit: z.object({
      name: z.string(),
      url: z.string().optional(),
    }).optional(),
  }),
});

const collaborations = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    thumbnail: z.string().optional(),
    partner: z.string(),
    role: z.string(),
    // "At a glance" strip (all optional)
    when: z.string().optional(),     // display override; falls back to date
    venue: z.string().optional(),
    tools: z.array(z.string()).optional(),
    featured: z.boolean().default(false),
    order: z.number().optional(),
    videos: z.array(videoSchema).optional(),
    images: z.array(z.string()).optional(),
    document: z.string().optional(),
    splat: splatSchema,
    thumbnailCredit: z.object({
      name: z.string(),
      url: z.string().optional(),
    }).optional(),
    imageCredit: z.object({
      name: z.string(),
      url: z.string().optional(),
    }).optional(),
  }),
});

const experiments = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    thumbnail: z.string().optional(),
    type: z.enum(['experiment', 'coursework', 'sketch', 'demo', 'animation']),
    audioPreview: z.string().optional(),
    videoPreview: z.string().optional(),
    videos: z.array(videoSchema).optional(),
    images: z.array(z.string()).optional(),
    relatedTo: z.array(z.string()).optional(),
    relatedProjects: z.array(z.string()).optional(),
    splat: splatSchema,
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    thumbnail: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  projects,
  collaborations,
  experiments,
  blog
};
