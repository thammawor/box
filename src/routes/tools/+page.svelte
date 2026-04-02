<script lang="ts">
	import { page } from '$app/state';

	type Tool = {
		slug: string;
		name: string;
		description: string;
		icon: string;
		category: string;
	};

	let tools: Tool[] = [
		{
			slug: 'soulcompass',
			name: 'Soul Compass',
			description: 'Explore your destiny through Bazi, Vedic, and Thai astrology',
			icon: '🧭',
			category: 'Astrology'
		}
	];
</script>

<div class="tools-page">
	<header class="page-header">
		<h1>Tools</h1>
		<p class="subtitle">Spiritual and metaphysical tools</p>
	</header>

	<div class="tools-grid">
		{#each tools as tool}
			<a href="/tools/{tool.slug}" class="tool-card">
				<div class="tool-icon">{tool.icon}</div>
				<h2>{tool.name}</h2>
				<p class="description">{tool.description}</p>
				<span class="category">{tool.category}</span>
			</a>
		{/each}
	</div>
</div>

<style>
	.tools-page {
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

	.tools-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1rem;
	}

	.tool-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 2rem;
		background: #fff;
		border: 1px solid #eaeaea;
		border-radius: 12px;
		text-decoration: none;
		color: inherit;
		transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
	}

	.tool-card:hover {
		border-color: #d0d0d0;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
		transform: translateY(-2px);
	}

	.tool-icon {
		font-size: 3rem;
		margin-bottom: 1rem;
	}

	.tool-card h2 {
		font-size: 1.25rem;
		font-weight: 600;
		color: #111;
		margin-bottom: 0.5rem;
	}

	.description {
		color: #666;
		font-size: 0.9rem;
		line-height: 1.5;
		margin-bottom: 1rem;
	}

	.category {
		font-size: 0.8rem;
		color: #888;
		background: #f5f5f5;
		padding: 0.25rem 0.75rem;
		border-radius: 12px;
	}
</style>
