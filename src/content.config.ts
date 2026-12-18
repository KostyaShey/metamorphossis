import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Upcoming Events / Tour Dates
const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    venue: z.string(),
    city: z.string(),
    description: z.string().optional(),
    ticketUrl: z.string().default("#"),
    enabled: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

// Merch & Editions showcase
const merch = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/merch" }),
  schema: z.object({
    title: z.string(),
    price: z.string(),
    image: z.string(),
    ribbon: z.string().optional(),
    link: z.string().default("#"),
    enabled: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

// Media Gallery
const gallery = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/gallery" }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    caption: z.string().optional(),
    enabled: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

// Audience Reviews / Critics ("From Our Audience")
const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/testimonials" }),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string().optional(),
    rating: z.number().min(1).max(5).default(5),
    enabled: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

// Footer Navigation Links pointing to page areas by anchor key
const footerLinks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/footer-links" }),
  schema: z.object({
    label: z.string(),
    sectionKey: z.string(),
    enabled: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

export const collections = {
  events,
  merch,
  gallery,
  testimonials,
  footerLinks,
};
