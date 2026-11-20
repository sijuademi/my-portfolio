<script>
	/**
	 * ProjectsGrid — project showcase with category filtering.
	 *
	 * React analogy: useState for active filter, useMemo for filtered list,
	 * Array.map for rendering cards. In Svelte 5, $state replaces useState
	 * and $derived replaces useMemo.
	 */
	import { reveal } from '$lib/actions/reveal.js';
	import { projects, categories } from '$lib/data/projects.js';
	import ProjectCard from './ProjectCard.svelte';

	let activeCategory = $state('All');

	/** @type {import('$lib/data/projects.js').Project[]} */
	let filteredProjects = $derived(
		activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory)
	);
</script>

<section id="projects" class="px-4 py-24" aria-label="Projects">
	<div class="mx-auto max-w-6xl">
		<div use:reveal class="mb-12 text-center">
			<h2 class="mb-4 text-3xl font-bold sm:text-4xl">
				Featured <span class="text-accent">Projects</span>
			</h2>
			<p class="mx-auto max-w-2xl text-text-secondary">
				A selection of projects I've built — each one a learning journey in design, architecture,
				and problem-solving.
			</p>
		</div>

		<!-- Category filter -->
		<div
			use:reveal={{ delay: 100 }}
			class="mb-10 flex flex-wrap justify-center gap-2"
			role="tablist"
			aria-label="Filter projects by category"
		>
			{#each categories as category (category)}
				<button
					onclick={() => (activeCategory = category)}
					role="tab"
					aria-selected={activeCategory === category}
					class="rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 {activeCategory ===
					category
						? 'bg-accent text-white shadow-lg shadow-accent/25'
						: 'border border-border text-text-secondary hover:border-accent hover:text-accent'}"
				>
					{category}
				</button>
			{/each}
		</div>

		<!-- Projects grid -->
		{#key activeCategory}
			<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each filteredProjects as project, i (project.id)}
					<ProjectCard {project} index={i} />
				{/each}
			</div>
		{/key}
	</div>
</section>
