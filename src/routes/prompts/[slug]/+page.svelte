<script lang="ts">
	import { page } from '$app/state';
	import type { PageProps } from './$types';

	type Prompt = {
		slug: string;
		metadata: {
			title: string;
			category: string;
			description: string;
			tags: string[];
		};
		content: string;
	};

	let { data } = $props<PageProps>();

	let copied = $state(false);

	function copyPrompt() {
		navigator.clipboard.writeText(data.prompt.content);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<div class="prompt-detail">
	<div class="back-link">
		<a href="/prompts">← Back to Prompts</a>
	</div>

	<article class="prompt-card">
		<header class="prompt-header">
			<div class="prompt-info">
				<span class="category">{data.prompt.metadata.category}</span>
				<h1>{data.prompt.metadata.title}</h1>
				<p class="description">{data.prompt.metadata.description}</p>
			</div>
		</header>

		<div class="prompt-content">
			<pre><code>{data.prompt.content}</code></pre>
		</div>

		<div class="prompt-footer">
			<div class="tags">
				{#each data.prompt.metadata.tags as tag}
					<span class="tag">#{tag}</span>
				{/each}
			</div>

			<button class="copy-btn" class:copied onclick={copyPrompt}>
				{#if copied}
					✓ Copied!
				{:else}
					📋 Copy Prompt
				{/if}
			</button>
		</div>
	</article>
</div>

<style>
	.prompt-detail {
		max-width: 800px;
		margin: 0 auto;
	}

	.back-link {
		margin-bottom: 1.5rem;
	}

	.back-link a {
		color: #666;
		text-decoration: none;
		font-size: 0.9rem;
		transition: color 0.2s;
	}

	.back-link a:hover {
		color: #111;
	}

	.prompt-card {
		background: #fff;
		border: 1px solid #eaeaea;
		border-radius: 12px;
		overflow: hidden;
	}

	.prompt-header {
		padding: 1.5rem;
		border-bottom: 1px solid #eaeaea;
	}

	.category {
		font-size: 0.8rem;
		color: #888;
		background: #f5f5f5;
		padding: 0.25rem 0.75rem;
		border-radius: 12px;
		display: inline-block;
		margin-bottom: 0.75rem;
	}

	.prompt-header h1 {
		font-size: 1.75rem;
		font-weight: 700;
		color: #111;
		margin-bottom: 0.5rem;
	}

	.description {
		color: #666;
		font-size: 1rem;
	}

	.prompt-content {
		padding: 0;
	}

	.prompt-content pre {
		background: #f9f9f9;
		padding: 1.5rem;
		margin: 0;
		overflow-x: auto;
		font-size: 0.9rem;
		line-height: 1.6;
		color: #333;
	}

	.prompt-content code {
		font-family: 'Consolas', monospace;
		white-space: pre-wrap;
		word-wrap: break-word;
	}

	.prompt-footer {
		padding: 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag {
		font-size: 0.85rem;
		color: #666;
	}

	.copy-btn {
		padding: 0.75rem 1.5rem;
		border: 1px solid #eaeaea;
		background: #111;
		color: #fff;
		border-radius: 8px;
		font-size: 0.95rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.copy-btn:hover {
		background: #333;
	}

	.copy-btn.copied {
		background: #22c55e;
		border-color: #22c55e;
	}
</style>
