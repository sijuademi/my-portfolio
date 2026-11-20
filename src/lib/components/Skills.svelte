<script>
	/**
	 * Skills — animated skill bars grouped by category.
	 *
	 * React analogy: mapping over data with filter, conditional className.
	 * In Svelte 5, the {#each} block replaces .map() in JSX.
	 */
	import { reveal } from '$lib/actions/reveal.js';
	import { skills, skillCategories } from '$lib/data/skills.js';
</script>

<section id="skills" class="bg-bg-secondary/50 px-4 py-24" aria-label="Skills">
	<div class="mx-auto max-w-6xl">
		<div use:reveal class="mb-12 text-center">
			<h2 class="mb-4 text-3xl font-bold sm:text-4xl">
				Skills & <span class="text-accent">Technologies</span>
			</h2>
			<p class="mx-auto max-w-2xl text-text-secondary">
				The technologies and tools I work with to bring ideas to life.
			</p>
		</div>

		<div class="grid gap-10 md:grid-cols-3">
			{#each skillCategories as category, catIndex (category)}
				<div use:reveal={{ delay: catIndex * 150 }}>
					<h3 class="mb-6 text-lg font-bold text-accent">{category}</h3>
					<div class="space-y-4">
						{#each skills.filter((s) => s.category === category) as skill, i (skill.name)}
							<div use:reveal={{ delay: catIndex * 150 + i * 50 }}>
								<div class="mb-1.5 flex items-center justify-between">
									<span class="flex items-center gap-2 text-sm font-medium">
										<span aria-hidden="true">{skill.icon}</span>
										{skill.name}
									</span>
									<span class="text-xs text-text-secondary">{skill.level}%</span>
								</div>
								<div
									class="h-2 overflow-hidden rounded-full bg-border/50"
									role="progressbar"
									aria-valuenow={skill.level}
									aria-valuemin={0}
									aria-valuemax={100}
									aria-label="{skill.name} proficiency"
								>
									<div
										class="h-full rounded-full bg-gradient-to-r from-accent to-purple-400 transition-all duration-1000 ease-out"
										style="width: {skill.level}%"
									></div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
