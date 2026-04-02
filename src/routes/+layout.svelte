<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import SideMenu from '$lib/components/SideMenu.svelte';
	import Navbar from '$lib/components/Navbar.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="layout-container">
	<Navbar />
	<SideMenu />

	<main class="main-content">
		{@render children()}
	</main>
</div>
