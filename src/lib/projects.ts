import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type ProjectBlock = Project['data']['blocks'][number];

/** Projects per archive page. */
export const PROJECTS_PER_PAGE = 5;

/** All projects, sorted by their `order` field. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection('projects');
	return projects.sort((a, b) => a.data.order - b.data.order);
}

export const projectHref = (project: Project) => `/projects/${project.id}/`;

/** Split block body copy into paragraphs on blank lines. */
export const toParagraphs = (body: string) =>
	body
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter(Boolean);
