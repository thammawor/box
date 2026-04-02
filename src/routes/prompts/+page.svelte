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

	let searchQuery = $state('');
	let selectedCategory = $state('');

	const categories = [...new Set(data.prompts.map((p: Prompt) => p.metadata.category))].sort();

	function filteredPrompts() {
		return data.prompts.filter((prompt: Prompt) => {
			const matchesSearch =
				prompt.metadata.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				prompt.metadata.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
				prompt.metadata.tags.some((tag: string) =>
					tag.toLowerCase().includes(searchQuery.toLowerCase())
				);

			const matchesCategory = !selectedCategory || prompt.metadata.category === selectedCategory;

			return matchesSearch && matchesCategory;
		});
	}

	function copyPrompt(content: string) {
		navigator.clipboard.writeText(content);
	}
</script>

<div class="prompts-page">
	<header class="page-header">
		<h1>Prompts</h1>
		<p class="subtitle">Copy-ready prompts for AI assistants</p>
	</header>

	<div class="filters">
		<input
			type="text"
			class="search-input"
			placeholder="Search prompts..."
			bind:value={searchQuery}
		/>

		<div class="category-filters">
			<button
				class:active={selectedCategory === ''}
				onclick={() => (selectedCategory = '')}
			>
				All
			</button>
			{#each categories as category}
				<button
					class:active={selectedCategory === category}
					onclick={() => (selectedCategory = category)}
				>
					{category}
				</button>
			{/each}
		</div>
	</div>

	<div class="prompts-grid">
		{#each filteredPrompts() as prompt}
			<div class="prompt-card">
				<div class="prompt-header">
					<div class="prompt-info">
						<h2>{prompt.metadata.title}</h2>
						<span class="category">{prompt.metadata.category}</span>
					</div>
					<button class="copy-btn" onclick={() => copyPrompt(prompt.content)} title="Copy prompt">
						📋
					</button>
				</div>

				<p class="description">{prompt.metadata.description}</p>

				<div class="tags">
					{#each prompt.metadata.tags as tag}
						<span class="tag">#{tag}</span>
					{/each}
				</div>

				<div class="prompt-actions">
					<button class="view-btn" onclick={() => (window.location.href = `/prompts/${prompt.slug}`)}>
						View Full
					</button>
				</div>
			</div>
		{/each}
	</div>
</div>

<style>
	.prompts-page {
		max-width: 1200px;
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

	.filters {
		margin-bottom: 2rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.search-input {
		width: 100%;
		padding: 0.75rem 1rem;
		border: 1px solid #eaeaea;
		border-radius: 8px;
		font-size: 1rem;
		outline: none;
		transition: border-color 0.2s;
	}

	.search-input:focus {
		border-color: #111;
	}

	.category-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.category-filters button {
		padding: 0.5rem 1rem;
		border: 1px solid #eaeaea;
		background: #fff;
		border-radius: 20px;
		font-size: 0.9rem;
		cursor: pointer;
		transition: all 0.2s;
	}

	.category-filters button:hover {
		background: #f5f5f5;
	}

	.category-filters button.active {
		background: #111;
		color: #fff;
		border-color: #111;
	}

	.prompts-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
		gap: 1rem;
	}

	.prompt-card {
		background: #fff;
		border: 1px solid #eaeaea;
		border-radius: 8px;
		padding: 1.25rem;
		transition: border-color 0.2s, box-shadow 0.2s;
	}

	.prompt-card:hover {
		border-color: #d0d0d0;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
	}

	.prompt-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 0.75rem;
	}

	.prompt-info {
		flex: 1;
	}

	.prompt-info h2 {
		font-size: 1.1rem;
		font-weight: 600;
		color: #111;
		margin-bottom: 0.25rem;
	}

	.category {
		font-size: 0.8rem;
		color: #888;
		background: #f5f5f5;
		padding: 0.2rem 0.6rem;
		border-radius: 12px;
		display: inline-block;
	}

	.copy-btn {
		width: 36px;
		height: 36px;
		border-radius: 6px;
		border: 1px solid #eaeaea;
		background: #fff;
		cursor: pointer;
		font-size: 1.1rem;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.2s;
	}

	.copy-btn:hover {
		background: #f5f5f5;
		border-color: #111;
	}

	.description {
		color: #555;
		font-size: 0.9rem;
		line-height: 1.5;
		margin-bottom: 1rem;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.tag {
		font-size: 0.8rem;
		color: #666;
	}

	.prompt-actions {
		display: flex;
		gap: 0.5rem;
	}

	.view-btn {
		flex: 1;
		padding: 0.5rem 1rem;
		border: 1px solid #eaeaea;
		background: #fff;
		border-radius: 6px;
		font-size: 0.9rem;
		cursor: pointer;
		transition: all 0.2s;
	}

	.view-btn:hover {
		background: #111;
		color: #fff;
		border-color: #111;
	}
</style>
