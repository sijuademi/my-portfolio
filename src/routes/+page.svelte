<script>
	/**
	 * Landing page — composes all sections into the single-page portfolio.
	 *
	 * React analogy: your main route component that renders all section
	 * components in sequence. In SvelteKit, +page.svelte is the route's view.
	 */
	import Hero from '$lib/components/Hero.svelte';
	import ProjectsGrid from '$lib/components/ProjectsGrid.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Terminal from '$lib/components/Terminal.svelte';
	import Contact from '$lib/components/Contact.svelte';
</script>

<svelte:head>
	<title>Your Name — Developer Portfolio</title>
	<meta
		name="description"
		content="Interactive developer portfolio showcasing frontend engineering, creative design, and modern web technologies."
	/>
</svelte:head>

<Hero />
<ProjectsGrid />
<Skills />
<Terminal />
<Contact />
