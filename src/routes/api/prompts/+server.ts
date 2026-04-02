import type { RequestHandler } from './$types';
import { readdir, readFile } from 'fs/promises';
import { parse } from 'node:path';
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
			// Remove quotes
			value = value.replace(/^['"]|['"]$/g, '');
			// Parse arrays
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

export const GET: RequestHandler = async () => {
	const promptsDir = join(process.cwd(), 'src', 'lib', 'prompts');
	const files = await readdir(promptsDir);
	const mdFiles = files.filter((file) => file.endsWith('.md'));

	const prompts = await Promise.all(
		mdFiles.map(async (file) => {
			const slug = parse(file).name;
			const filePath = join(promptsDir, file);
			const rawContent = await readFile(filePath, 'utf-8');
			const { metadata, content } = parseFrontmatter(rawContent);

			return {
				slug,
				metadata: {
					title: metadata.title || slug,
					category: metadata.category || '',
					description: metadata.description || '',
					tags: metadata.tags || []
				},
				content
			};
		})
	);

	prompts.sort((a, b) => a.metadata.title.localeCompare(b.metadata.title));

	return new Response(JSON.stringify(prompts));
};
