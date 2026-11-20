<script>
	/**
	 * Hero — the main landing section with animated entrance.
	 *
	 * React analogy: a component with useState for animation state,
	 * useEffect to trigger entrance, and inline refs for elements.
	 * In Svelte 5, $state replaces useState and $effect replaces useEffect.
	 */
	import { onMount } from 'svelte';
	import { fly, fade } from 'svelte/transition';
	import { getReducedMotion } from '$lib/stores/motion.svelte.js';
	import ParticleBackground from './ParticleBackground.svelte';

	let visible = $state(false);

	onMount(() => {
		visible = true;
	});

	const socialLinks = [
		{
			name: 'GitHub',
			url: 'https://github.com'
		},
		{
			name: 'LinkedIn',
			url: 'https://linkedin.com'
		},
		{
			name: 'Email',
			url: 'mailto:hello@example.com'
		}
	];

	/**
	 * Returns transition params respecting reduced motion.
	 * @param {number} y
	 * @param {number} delay
	 */
	function flyParams(y, delay) {
		if (getReducedMotion()) return { y: 0, delay: 0, duration: 0 };
		return { y, delay, duration: 700 };
	}
</script>

<section
	id="hero"
	class="relative flex min-h-screen items-center justify-center overflow-hidden px-4"
	aria-label="Introduction"
>
	<ParticleBackground />

	<div class="relative z-10 mx-auto max-w-4xl text-center">
		{#if visible}
			<div in:fly={flyParams(30, 0)}>
				<p
					class="mb-4 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-sm text-accent"
				>
					Hello, world! 👋
				</p>
			</div>

			<h1
				class="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl"
				in:fly={flyParams(30, 150)}
			>
				I'm <span class="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent"
					>Your Name</span
				>
			</h1>

			<p
				class="mx-auto mb-8 max-w-2xl text-lg text-text-secondary sm:text-xl"
				in:fly={flyParams(30, 300)}
			>
				A frontend developer who builds interactive, performant, and accessible web experiences.
				Turning ideas into polished digital products.
			</p>

			<div
				class="mb-12 flex flex-wrap items-center justify-center gap-4"
				in:fly={flyParams(30, 450)}
			>
				<a
					href="#projects"
					class="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
				>
					View My Work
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
						<path d="m6 17 5-5-5-5" />
						<path d="m13 17 5-5-5-5" />
					</svg>
				</a>
				<a
					href="/resume.pdf"
					download
					class="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold transition-all duration-300 hover:border-accent hover:text-accent"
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
						<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
						<polyline points="7,10 12,15 17,10" />
						<line x1="12" y1="15" x2="12" y2="3" />
					</svg>
					Resume
				</a>
			</div>

			<div
				class="flex justify-center gap-4"
				in:fade={{ delay: getReducedMotion() ? 0 : 600, duration: getReducedMotion() ? 0 : 500 }}
			>
				{#each socialLinks as link (link.name)}
					<a
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={link.name}
						class="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-lg hover:shadow-accent/10"
					>
						{#if link.name === 'GitHub'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path
									d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
								/>
							</svg>
						{:else if link.name === 'LinkedIn'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="currentColor"
							>
								<path
									d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
								/>
							</svg>
						{:else}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<rect width="20" height="16" x="2" y="4" rx="2" />
								<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
							</svg>
						{/if}
					</a>
				{/each}
			</div>
		{/if}
	</div>

	<!-- Scroll indicator -->
	{#if visible}
		<div
			class="absolute bottom-8 left-1/2 -translate-x-1/2"
			in:fade={{ delay: getReducedMotion() ? 0 : 1000, duration: getReducedMotion() ? 0 : 500 }}
			aria-hidden="true"
		>
			<div class="flex flex-col items-center gap-2 text-text-secondary">
				<span class="text-xs uppercase tracking-widest">Scroll</span>
				<div class="h-8 w-5 rounded-full border-2 border-text-secondary/50 p-1">
					<div class="animate-bounce-slow mx-auto h-1.5 w-1.5 rounded-full bg-accent"></div>
				</div>
			</div>
		</div>
	{/if}
</section>

<style>
	@keyframes bounce-slow {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(8px);
		}
	}

	:global(.animate-bounce-slow) {
		animation: bounce-slow 2s ease-in-out infinite;
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.animate-bounce-slow) {
			animation: none;
		}
	}
</style>
