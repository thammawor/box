<script lang="ts">
	import { page } from '$app/state';
	import type { PageProps } from './$types';

	type Post = {
		slug: string;
		metadata: {
			title: string;
			date: string;
			author?: string;
			description?: string;
			tags?: string[];
		};
		content: () => any;
	};

	let { data } = $props<PageProps>();
</script>

<article class="blog-post">
	<header class="post-header">
		<h1>{data.post.metadata.title}</h1>
		<div class="meta">
			<span class="date">{data.post.metadata.date}</span>
			{#if data.post.metadata.author}
				<span class="separator">•</span>
				<span class="author">{data.post.metadata.author}</span>
			{/if}
		</div>
		{#if data.post.metadata.description}
			<p class="description">{data.post.metadata.description}</p>
		{/if}
		{#if data.post.metadata.tags}
			<div class="tags">
				{#each data.post.metadata.tags as tag}
					<span class="tag">{tag}</span>
				{/each}
			</div>
		{/if}
	</header>

	<div class="post-content">
		{@render data.post.content()}
	</div>
</article>

<style>
	.blog-post {
		max-width: 720px;
		margin: 0 auto;
	}

	.post-header {
		margin-bottom: 2rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid #eaeaea;
	}

	.post-header h1 {
		font-size: 2.25rem;
		font-weight: 700;
		color: #111;
		margin-bottom: 0.75rem;
		line-height: 1.2;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.9rem;
		color: #888;
		margin-bottom: 1rem;
	}

	.separator {
		color: #ccc;
	}

	.description {
		font-size: 1.1rem;
		color: #555;
		line-height: 1.6;
		margin-bottom: 1rem;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag {
		padding: 0.25rem 0.75rem;
		background: #f5f5f5;
		border-radius: 20px;
		font-size: 0.8rem;
		color: #555;
	}

	.post-content {
		font-size: 1.05rem;
		line-height: 1.8;
		color: #333;
	}

	.post-content :global(h2) {
		font-size: 1.5rem;
		font-weight: 600;
		margin-top: 2rem;
		margin-bottom: 1rem;
		color: #111;
	}

	.post-content :global(h3) {
		font-size: 1.25rem;
		font-weight: 600;
		margin-top: 1.5rem;
		margin-bottom: 0.75rem;
		color: #111;
	}

	.post-content :global(p) {
		margin-bottom: 1.25rem;
	}

	.post-content :global(code) {
		background: #f5f5f5;
		padding: 0.2rem 0.4rem;
		border-radius: 4px;
		font-size: 0.9em;
		font-family: 'Consolas', monospace;
	}

	.post-content :global(pre) {
		background: #1a1a2e;
		color: #eee;
		padding: 1rem;
		border-radius: 8px;
		overflow-x: auto;
		margin-bottom: 1.25rem;
	}

	.post-content :global(pre code) {
		background: transparent;
		padding: 0;
	}

	.post-content :global(ul),
	.post-content :global(ol) {
		margin-bottom: 1.25rem;
		padding-left: 1.5rem;
	}

	.post-content :global(li) {
		margin-bottom: 0.5rem;
	}

	.post-content :global(a) {
		color: #e94560;
		text-decoration: underline;
	}

	.post-content :global(blockquote) {
		border-left: 3px solid #eaeaea;
		padding-left: 1rem;
		margin: 1.25rem 0;
		color: #666;
		font-style: italic;
	}
</style>
