<script lang="ts">
	import { page } from '$app/state';

	type MenuSection = {
		title: string;
		items: { href: string; label: string; icon?: string }[];
	};

	let sections: MenuSection[] = [
		{
			title: 'AI Prompt',
			items: [
				{ href: '/prompts', label: 'All Prompts', icon: '💬' }
			]
		},
		{
			title: 'Blog',
			items: [
				{ href: '/blog', label: 'All Posts', icon: '📝' }
			]
		},
		{
			title: 'Tools',
			items: [
				{ href: '/tools', label: 'All Tools', icon: '🛠️' }
			]
		}
	];

	let expandedSections = $state<Record<string, boolean>>({
		'AI Prompt': true,
		Blog: false,
		Tools: false
	});

	function toggleSection(title: string) {
		expandedSections[title] = !expandedSections[title];
	}
</script>

<aside class="side-menu">
	<nav>
		{#each sections as section}
			<div class="section">
				<button class="section-header" onclick={() => toggleSection(section.title)}>
					<span class="section-title">{section.title}</span>
					<span class="chevron" class:rotated={expandedSections[section.title]}>▼</span>
				</button>

				{#if expandedSections[section.title]}
					<ul class="section-items">
						{#each section.items as item}
							<li>
								<a href={item.href} class:active={page.url.pathname === item.href}>
									{#if item.icon}
										<span class="icon">{item.icon}</span>
									{/if}
									<span class="label">{item.label}</span>
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</nav>
</aside>

<style>
	.side-menu {
		position: fixed;
		left: 0;
		top: 60px;
		height: calc(100vh - 60px);
		background: #f9f9f9;
		width: 220px;
		padding: 1rem 0;
		z-index: 100;
		border-right: 1px solid #eaeaea;
		overflow-y: auto;
	}

	nav {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.section {
		display: flex;
		flex-direction: column;
	}

	.section-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		padding: 0.75rem 1.25rem;
		background: transparent;
		border: none;
		cursor: pointer;
		color: #666;
		font-size: 0.85rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		transition: background 0.2s, color 0.2s;
	}

	.section-header:hover {
		background: #f0f0f0;
		color: #333;
	}

	.section-title {
		text-align: left;
	}

	.chevron {
		font-size: 0.65rem;
		transition: transform 0.2s ease;
		color: #999;
	}

	.chevron.rotated {
		transform: rotate(180deg);
	}

	.section-items {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		animation: slideDown 0.2s ease;
	}

	@keyframes slideDown {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.section-items a {
		display: flex;
		align-items: center;
		padding: 0.6rem 1.25rem 0.6rem 2rem;
		color: #555;
		text-decoration: none;
		font-size: 0.9rem;
		transition: background 0.15s, color 0.15s;
		gap: 0.5rem;
	}

	.section-items a:hover {
		background: #f0f0f0;
		color: #111;
	}

	.section-items a.active {
		background: #eaeaea;
		color: #111;
		font-weight: 500;
	}

	.icon {
		font-size: 1rem;
		width: 20px;
		text-align: center;
		opacity: 0.8;
	}

	.label {
		white-space: nowrap;
	}
</style>
