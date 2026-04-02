import type { RequestHandler } from './$types';
import { readFile } from 'fs/promises';
import { join } from 'node:path';

function parseFrontmatter(content: string) {
	const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
	if (!match) return { metadata: {}, content };

	const frontmatterStr = match[1];
	const contentBody = match[2];

	const metadata: Record<string, any> = {};
	frontmatterStr.split('\n').forEach((line) => {
		const [key, ...valueParts] = line.split(':');
		if (key && valueParts.length) {
			let value = valueParts.join(':').trim();
			value = value.replace(/^['"]|['"]$/g, '');
			if (value.startsWith('[') && value.endsWith(']')) {
				value = value
					.slice(1, -1)
					.split(',')
					.map((item: string) => item.trim().replace(/^['"]|['"]$/g, ''));
			}
			metadata[key.trim()] = value;
		}
	});

	return { metadata, content: contentBody.trim() };
}

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;
	const filePath = join(process.cwd(), 'src', 'lib', 'prompts', `${slug}.md`);

	try {
		const rawContent = await readFile(filePath, 'utf-8');
		const { metadata, content } = parseFrontmatter(rawContent);

		return new Response(
			JSON.stringify({
				slug,
				metadata: {
					title: metadata.title || slug,
					category: metadata.category || '',
					description: metadata.description || '',
					tags: metadata.tags || []
				},
				content
			})
		);
	} catch {
		return new Response(null, { status: 404 });
	}
};
