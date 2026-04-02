<script lang="ts">
	import { page } from '$app/state';

	let { title = 'eightyeight' } = $props();
</script>

<header class="navbar">
	<div class="navbar-content">
		<a href="/" class="logo">
			<span class="logo-icon">◈</span>
			<span class="logo-text">{title}</span>
		</a>

		<nav class="nav-links">
			<a href="/prompts" class:active={page.url.pathname.startsWith('/prompts')}>
				<span class="icon">💬</span>
				<span>Prompts</span>
			</a>
			<a href="/blog" class:active={page.url.pathname.startsWith('/blog')}>
				<span class="icon">📝</span>
				<span>Blog</span>
			</a>
			<a href="/tools" class:active={page.url.pathname.startsWith('/tools')}>
				<span class="icon">🛠️</span>
				<span>Tools</span>
			</a>
		</nav>

		<div class="nav-actions">
			<button class="btn-icon" aria-label="Settings">
				<span>⚙️</span>
			</button>
			<button class="btn-primary">
				<span>+ New</span>
			</button>
		</div>
	</div>
</header>

<style>
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 60px;
		background: #fff;
		border-bottom: 1px solid #eaeaea;
		z-index: 101;
	}

	.navbar-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100%;
		padding: 0 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: #111;
	}

	.logo-icon {
		font-size: 1.25rem;
		color: #666;
	}

	.logo-text {
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: -0.5px;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.nav-links a {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.5rem 0.75rem;
		color: #666;
		text-decoration: none;
		font-size: 0.9rem;
		border-radius: 6px;
		transition: background 0.15s, color 0.15s;
	}

	.nav-links a:hover {
		background: #f5f5f5;
		color: #111;
	}

	.nav-links a.active {
		background: #f0f0f0;
		color: #111;
		font-weight: 500;
	}

	.nav-links .icon {
		font-size: 1rem;
	}

	.nav-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.btn-icon {
		width: 36px;
		height: 36px;
		border-radius: 6px;
		border: none;
		background: transparent;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.1rem;
		transition: background 0.15s;
	}

	.btn-icon:hover {
		background: #f5f5f5;
	}

	.btn-primary {
		padding: 0.5rem 1rem;
		border-radius: 6px;
		border: 1px solid #eaeaea;
		background: #111;
		color: #fff;
		font-size: 0.85rem;
		font-weight: 500;
		cursor: pointer;
		transition: background 0.15s;
	}

	.btn-primary:hover {
		background: #333;
	}
</style>
