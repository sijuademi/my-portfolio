<script>
	/**
	 * Navbar — responsive navigation with theme toggle and mobile menu.
	 *
	 * React analogy: useState for mobile menu state, onClick handlers.
	 * In Svelte 5: $state, onclick attribute.
	 */
	import { toggleTheme, getTheme } from '$lib/stores/theme.svelte.js';

	let mobileOpen = $state(false);

	const navLinks = [
		{ label: 'Projects', href: '#projects' },
		{ label: 'Skills', href: '#skills' },
		{ label: 'Terminal', href: '#terminal' },
		{ label: 'Contact', href: '#contact' }
	];

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<nav
	class="fixed top-0 z-50 w-full border-b border-border/50 bg-bg/80 backdrop-blur-lg"
	aria-label="Main navigation"
>
	<div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
		<!-- Logo -->
		<a
			href="#hero"
			class="font-mono text-lg font-bold text-accent transition-opacity hover:opacity-80"
			aria-label="Go to top"
		>
			&lt;Portfolio /&gt;
		</a>

		<!-- Desktop links -->
		<div class="hidden items-center gap-6 sm:flex">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class="text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-accent"
				>
					{link.label}
				</a>
			{/each}

			<!-- Theme toggle -->
			<button
				onclick={toggleTheme}
				class="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary transition-all duration-200 hover:border-accent hover:text-accent"
				aria-label="Toggle theme to {getTheme() === 'dark' ? 'light' : 'dark'} mode"
			>
				{#if getTheme() === 'dark'}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" />
						<path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" />
						<path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" />
						<path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" />
						<path d="m19.07 4.93-1.41 1.41" />
					</svg>
				{:else}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{/if}
			</button>
		</div>

		<!-- Mobile menu button -->
		<button
			class="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary sm:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={mobileOpen}
		>
			{#if mobileOpen}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M18 6 6 18" />
					<path d="m6 6 12 12" />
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
				>
					<line x1="4" x2="20" y1="12" y2="12" />
					<line x1="4" x2="20" y1="6" y2="6" />
					<line x1="4" x2="20" y1="18" y2="18" />
				</svg>
			{/if}
		</button>
	</div>

	<!-- Mobile menu -->
	{#if mobileOpen}
		<div class="border-t border-border bg-bg/95 p-4 backdrop-blur-lg sm:hidden">
			<div class="flex flex-col gap-3">
				{#each navLinks as link (link.href)}
					<a
						href={link.href}
						onclick={closeMobile}
						class="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-accent"
					>
						{link.label}
					</a>
				{/each}
				<button
					onclick={() => {
						toggleTheme();
						closeMobile();
					}}
					class="rounded-lg px-3 py-2 text-left text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-accent"
				>
					Toggle Theme
				</button>
			</div>
		</div>
	{/if}
</nav>
