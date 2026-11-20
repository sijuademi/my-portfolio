<script>
	/**
	 * ProjectCard — displays a single project with hover effects.
	 *
	 * React analogy: a component receiving props via destructuring.
	 * In Svelte 5, $props() replaces `export let` and destructuring is the same.
	 *
	 * @typedef {import('$lib/data/projects.js').Project} Project
	 */
	import { tilt } from '$lib/actions/tilt.js';
	import { reveal } from '$lib/actions/reveal.js';

	/** @type {{ project: Project, index?: number }} */
	let { project, index = 0 } = $props();
</script>

<article
	use:reveal={{ delay: index * 100 }}
	use:tilt={{ max: 5 }}
	class="group relative overflow-hidden rounded-xl border border-border bg-bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5"
>
	<!-- Project image -->
	<div class="relative aspect-video overflow-hidden">
		<img
			src={project.image}
			alt="{project.title} screenshot"
			loading="lazy"
			width="800"
			height="450"
			class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
		/>
		<div
			class="absolute inset-0 bg-gradient-to-t from-bg-card/90 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
		></div>

		<!-- Overlay links -->
		<div
			class="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
		>
			{#if project.liveUrl}
				<a
					href={project.liveUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition-transform duration-200 hover:scale-110"
					aria-label="View {project.title} live demo"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
						<polyline points="15,3 21,3 21,9" />
						<line x1="10" y1="14" x2="21" y2="3" />
					</svg>
				</a>
			{/if}
			{#if project.githubUrl}
				<a
					href={project.githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-transform duration-200 hover:scale-110"
					aria-label="View {project.title} source code"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="currentColor"
					>
						<path
							d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
						/>
					</svg>
				</a>
			{/if}
		</div>
	</div>

	<!-- Project info -->
	<div class="p-5">
		<div class="mb-2 flex items-center justify-between">
			<h3 class="text-lg font-bold transition-colors duration-200 group-hover:text-accent">
				{project.title}
			</h3>
			<span class="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
				{project.category}
			</span>
		</div>
		<p class="mb-4 text-sm leading-relaxed text-text-secondary">
			{project.description}
		</p>
		<div class="flex flex-wrap gap-2">
			{#each project.technologies as tech (tech)}
				<span
					class="rounded-md border border-border bg-bg-secondary px-2 py-0.5 text-xs text-text-secondary"
				>
					{tech}
				</span>
			{/each}
		</div>
	</div>
</article>
