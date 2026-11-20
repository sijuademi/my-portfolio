<script>
	/**
	 * Root layout — wraps all pages with navbar, skip link, and theme initialization.
	 *
	 * React analogy: this is like your App.jsx / Layout component that wraps
	 * <Outlet /> (React Router) or {children} (Next.js layout).
	 * In SvelteKit, {@render children()} renders the current route's page.
	 */
	import { onMount } from 'svelte';
	import { initTheme, toggleTheme } from '$lib/stores/theme.svelte.js';
	import { initReducedMotion } from '$lib/stores/motion.svelte.js';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import '../app.css';

	/** @type {{ children: import('svelte').Snippet }} */
	let { children } = $props();

	onMount(() => {
		initTheme();
		initReducedMotion();

		// Listen for theme toggle from the terminal
		const handler = () => toggleTheme();
		document.addEventListener('toggle-theme', handler);
		return () => document.removeEventListener('toggle-theme', handler);
	});
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<!-- Skip to main content link (accessibility) -->
<a
	href="#main-content"
	class="fixed left-2 top-2 z-[100] -translate-y-16 rounded-lg bg-accent px-4 py-2 font-semibold text-white transition-transform duration-200 focus:translate-y-0"
>
	Skip to main content
</a>

<Navbar />

<main id="main-content" class="min-h-screen">
	{@render children()}
</main>

<Footer />
