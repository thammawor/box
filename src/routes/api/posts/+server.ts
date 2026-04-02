import type { RequestHandler } from './$types';
import { readdir } from 'fs/promises';
import { parse } from 'node:path';

export const GET: RequestHandler = async () => {
	const files = await readdir('src/lib/posts');
	const mdFiles = files.filter((file) => file.endsWith('.md') || file.endsWith('.svx'));

	const posts = await Promise.all(
		mdFiles.map(async (file) => {
			const slug = parse(file).name;
			const content = await import(`$lib/posts/${file}`);
			const frontmatter = content.default?.metadata || {};

			return {
				slug,
				metadata: {
					title: frontmatter.title || slug,
					date: frontmatter.date || '',
					author: frontmatter.author || '',
					description: frontmatter.description || '',
					tags: frontmatter.tags || []
				}
			};
		})
	);

	posts.sort((a, b) => new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime());

	return new Response(JSON.stringify(posts));
};
