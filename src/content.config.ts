import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const settings = defineCollection({
  loader: glob({ pattern: 'settings.json', base: './src/content/site' }),
  schema: z.object({
    site_name: z.string(),
    tagline: z.string(),
    subtitle: z.string(),
    site_description: z.string(),
    join_url: z.string().default('#'),
    suggest_url: z.string().default('#'),
    community_heading: z.string(),
    community_description: z.string(),
    socials: z.array(
      z.object({
        name: z.string(),
        url: z.string(),
      })
    ),
    footer_location: z.string(),
    footer_disclaimer: z.string(),
  }),
});

const facts = defineCollection({
  loader: glob({ pattern: 'facts.json', base: './src/content/site' }),
  schema: z.object({
    heading: z.string(),
    lead: z.string(),
    source: z.string(),
    items: z.array(
      z.object({
        value: z.string(),
        description: z.string(),
      })
    ),
  }),
});

const doors = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/doors' }),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    title: z.string(),
    icon: z.enum(['building', 'heart', 'mountain', 'news', 'chart']),
    size: z.enum(['normal', 'small']).default('normal'),
    line: z.string(),
    intro: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        url: z.string().optional(),
        domain: z.string().optional(),
        tel: z.string().optional(),
        kecamatan: z.string().optional(),
      })
    ),
  }),
});

const kecamatan = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/kecamatan' }),
  schema: z.object({
    id: z.string(),
    key: z.string(),
    order: z.number(),
    name: z.string(),
    lat: z.number(),
    lon: z.number(),
    center: z.string().default(''),
    desc: z.string(),
    spots: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    project_type: z.enum(['web_app', 'mobile_app', 'open_source', 'data', 'ui_ux']),
    status: z.enum(['building', 'beta', 'active', 'completed', 'planning', 'maintenance']),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    demo_url: z.string().optional(),
    repo_url: z.string().optional(),
    features: z.array(z.string()).optional(),
    tech_stack: z
      .array(
        z.object({
          name: z.string(),
          logo: z.string().optional(),
        })
      )
      .optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    category: z.enum(['karier', 'belajar', 'produk', 'teknologi']),
    author_name: z.string().default('Tim Pasaman Dev'),
    featured: z.boolean().default(false),
    featured_image: z.string().optional(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: z.string(),
    caption: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  settings,
  facts,
  doors,
  kecamatan,
  projects,
  articles,
  gallery,
};
