import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Accent colour used for a project's glyph, tags and hover states. */
export const tints = ['accent', 'warm', 'green'] as const;
export type Tint = (typeof tints)[number];

/**
 * Body copy for a block. Separate paragraphs with a blank line
 * (use a YAML `|` block scalar to keep the line breaks).
 */
const body = z.string();

/** Paragraphs only. */
const textBlock = z.object({
	type: z.literal('text'),
	heading: z.string().optional(),
	body,
});

const projects = defineCollection({
	// One YAML file per project; the file name becomes the URL slug.
	loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** One-line summary used on cards, archive rows and meta tags. */
			description: z.string(),
			glyph: z.string(),
			stack: z.array(z.string()),
			tint: z.enum(tints).default('accent'),
			/** Sort order: lower numbers come first. */
			order: z.number(),
			/** Show on the home page's "Project highlights" section. */
			featured: z.boolean().default(false),
			year: z.string().optional(),
			role: z.string().optional(),
			links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
			blocks: z
				.array(
					z.discriminatedUnion('type', [
						textBlock,
						/** Paragraphs alongside a screenshot. */
						z.object({
							type: z.literal('media'),
							heading: z.string().optional(),
							body,
							image: image(),
							alt: z.string(),
							caption: z.string().optional(),
							/** Which side the screenshot sits on; `full` puts it full width below the text. */
							layout: z.enum(['left', 'right', 'full']).default('right'),
						}),
						/** Optional figures, 1–4 per block. */
						z.object({
							type: z.literal('metrics'),
							heading: z.string().optional(),
							items: z
								.array(z.object({ value: z.string(), label: z.string(), detail: z.string().optional() }))
								.min(1)
								.max(4),
						}),
					]),
				)
				.default([]),
		}),
});

export const collections = { projects };
