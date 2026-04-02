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
	};

	let { data } = $props<PageProps>();
</script>

<div class="blog-list">
	<header class="page-header">
		<h1>Blog</h1>
		<p class="subtitle">Articles and tutorials</p>
	</header>

	<div class="posts-grid">
		{#each data.posts as post}
			<a href="/blog/{post.slug}" class="post-card" class:active={page.url.pathname === `/blog/${post.slug}`}>
				<article>
					<h2>{post.metadata.title}</h2>
					<p class="description">{post.metadata.description}</p>
					<div class="meta">
						<span class="date">{post.metadata.date}</span>
						{#if post.metadata.author}
							<span class="author">• {post.metadata.author}</span>
						{/if}
					</div>
					{#if post.metadata.tags}
						<div class="tags">
							{#each post.metadata.tags as tag}
								<span class="tag">{tag}</span>
							{/each}
						</div>
					{/if}
				</article>
			</a>
		{/each}
	</div>
</div>

<style>
	.blog-list {
		max-width: 900px;
		margin: 0 auto;
	}

	.page-header {
		margin-bottom: 2rem;
	}

	.page-header h1 {
		font-size: 2rem;
		font-weight: 700;
		color: #111;
		margin-bottom: 0.5rem;
	}

	.subtitle {
		color: #666;
		font-size: 1rem;
	}

	.posts-grid {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.post-card {
		display: block;
		padding: 1.5rem;
		background: #fff;
		border: 1px solid #eaeaea;
		border-radius: 8px;
		text-decoration: none;
		color: inherit;
		transition: border-color 0.2s, box-shadow 0.2s;
	}

	.post-card:hover {
		border-color: #d0d0d0;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
	}

	.post-card h2 {
		font-size: 1.25rem;
		font-weight: 600;
		color: #111;
		margin-bottom: 0.5rem;
	}

	.description {
		color: #666;
		font-size: 0.95rem;
		line-height: 1.5;
		margin-bottom: 1rem;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.85rem;
		color: #888;
		margin-bottom: 0.75rem;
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
</style>
