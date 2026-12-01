import { error } from '@sveltejs/kit';
import ProjectsData from '#lib/data/projects.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	// Only projects with a `description` have a page; their cards are the only ones that link here.
	const project = ProjectsData.items.find((item) => item.slug === params.slug && item.description);

	if (!project) error(404, 'Project not found');

	return { project };
};
