import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	const res = await fetch('/api/prompts');
	const prompts = await res.json();

	return { prompts };
};
