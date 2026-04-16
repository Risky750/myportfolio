import { defineCollection, z } from 'astro:content';

// Reusable fields
const seoSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string().optional(),
});

// PROJECTS (your main portfolio)
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),

    // tech stack
    tech: z.array(z.string()),

    // links
    liveUrl: z.string().url().optional(),
    githubUrl: z.string().url().optional(),

    // media
    image: z.string(),

    // flags
    featured: z.boolean().default(false),

    // optional categorization
    category: z.enum(['web', 'mobile', 'design']).optional(),

    // SEO
    seo: seoSchema.optional(),
  }),
});

// BLOG (optional but powerful for growth)
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),

    author: z.string().default('Toluwani'),

    seo: seoSchema.optional(),
  }),
});

// TESTIMONIALS (adds credibility)
const testimonials = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    company: z.string().optional(),
    message: z.string(),
    avatar: z.string().optional(),
  }),
});

// SERVICES (for your consulting client style pages)
const services = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  projects,
  blog,
  testimonials,
  services,
};