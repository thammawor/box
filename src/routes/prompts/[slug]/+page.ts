import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
	const res = await fetch(`/api/prompts/${params.slug}`);
	const prompt = await res.json();

	return { prompt };
};
