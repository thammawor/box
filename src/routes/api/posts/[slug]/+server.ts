import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const { slug } = params;

	try {
		let module;
		try {
			module = await import(`$lib/posts/${slug}.md`);
		} catch {
			module = await import(`$lib/posts/${slug}.svx`);
		}

		const metadata = module.metadata || {};

		return new Response(
			JSON.stringify({
				slug,
				metadata: {
					title: metadata.title || slug,
					date: metadata.date || '',
					author: metadata.author || '',
					description: metadata.description || '',
					tags: metadata.tags || []
				},
				content: module.default.render?.().html || ''
			})
		);
	} catch {
		return new Response(JSON.stringify({ message: 'Post not found' }), { 
			status: 404,
			headers: { 'Content-Type': 'application/json' }
		});
	}
};
