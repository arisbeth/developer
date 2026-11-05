import { error } from '@sveltejs/kit';
import { getUxCaseStudy, getUxCaseStudySlugs } from '$lib/data/ux-case-studies';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => getUxCaseStudySlugs().map((slug) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const study = getUxCaseStudy(params.slug);

	if (!study) {
		error(404, 'Case study not found');
	}

	return { study };
};
