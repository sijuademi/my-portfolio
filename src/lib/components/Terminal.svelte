<script>
	/**
	 * Terminal — an interactive command-line interface for exploring the portfolio.
	 *
	 * React analogy: useState for history/input, useRef for scroll container,
	 * useEffect for auto-scrolling, onKeyDown handler.
	 * In Svelte 5: $state, bind:this, $effect, onkeydown attribute.
	 */
	import { reveal } from '$lib/actions/reveal.js';
	import { projects } from '$lib/data/projects.js';
	import { skills } from '$lib/data/skills.js';
	import { escapeHtml } from '$lib/utils/index.js';

	/**
	 * @typedef {Object} TerminalLine
	 * @property {'input' | 'output' | 'error' | 'info' | 'ascii'} type
	 * @property {string} text
	 */

	/** @type {TerminalLine[]} */
	let history = $state([
		{ type: 'ascii', text: asciiArt() },
		{ type: 'info', text: 'Welcome to my interactive portfolio terminal!' },
		{ type: 'info', text: 'Type "help" to see available commands.' },
		{ type: 'output', text: '' }
	]);

	let input = $state('');
	let isOpen = $state(false);

	/** @type {HTMLElement | undefined} */
	let scrollContainer;

	/** @type {string[]} */
	let commandHistory = $state([]);
	let historyIndex = $state(-1);

	// Auto-scroll to bottom when history changes
	$effect(() => {
		if (history.length && scrollContainer) {
			// Need to read history.length to track the dependency
			scrollContainer.scrollTop = scrollContainer.scrollHeight;
		}
	});

	function asciiArt() {
		return [
			'╔═══════════════════════════════════════════╗',
			'║   ____            _    __      _ _        ║',
			'║  |  _ \\ ___  _ __| |_ / _| ___| (_) ___  ║',
			"║  | |_) / _ \\| '__| __| |_ / _ \\ | |/ _ \\ ║",
			'║  |  __/ (_) | |  | |_|  _| (_) | | | (_) |║',
			'║  |_|   \\___/|_|   \\__|_|  \\___/|_|_|\\___/ ║',
			'║                                           ║',
			'╚═══════════════════════════════════════════╝'
		].join('\n');
	}

	/** @type {Record<string, { description: string, handler: () => string | string[] }>} */
	const commands = {
		help: {
			description: 'Show available commands',
			handler: () => {
				const lines = ['Available commands:', ''];
				for (const [cmd, { description }] of Object.entries(commands)) {
					lines.push(`  ${cmd.padEnd(14)} ${description}`);
				}
				lines.push('', 'Tip: Click on a command name to run it!');
				return lines;
			}
		},
		about: {
			description: 'Learn about me',
			handler: () => [
				"👋 Hi! I'm a frontend developer passionate about",
				'   building interactive and accessible web experiences.',
				'',
				'   I specialize in React, JavaScript, and modern CSS,',
				"   and I'm currently exploring SvelteKit.",
				'',
				'   I believe great software is equal parts engineering',
				'   and empathy — code should be as pleasant to use',
				'   as it is to read.'
			]
		},
		skills: {
			description: 'View my technical skills',
			handler: () => {
				const lines = ['Technical Skills:', ''];
				const categories = [...new Set(skills.map((s) => s.category))];
				for (const cat of categories) {
					lines.push(`  ┌─ ${cat}`);
					const catSkills = skills.filter((s) => s.category === cat);
					for (const skill of catSkills) {
						const bar =
							'█'.repeat(Math.floor(skill.level / 10)) +
							'░'.repeat(10 - Math.floor(skill.level / 10));
						lines.push(`  │  ${skill.icon} ${skill.name.padEnd(14)} ${bar} ${skill.level}%`);
					}
					lines.push('  └────────────────────────────────');
				}
				return lines;
			}
		},
		projects: {
			description: 'Browse my projects',
			handler: () => {
				const lines = ['Projects:', ''];
				for (const p of projects) {
					lines.push(`  📁 ${p.title}`);
					lines.push(`     ${p.description}`);
					lines.push(`     Tech: ${p.technologies.join(', ')}`);
					lines.push('');
				}
				return lines;
			}
		},
		contact: {
			description: 'Get my contact info',
			handler: () => [
				'Contact Information:',
				'',
				'  📧 Email:    hello@example.com',
				'  🐙 GitHub:   github.com/yourusername',
				'  💼 LinkedIn: linkedin.com/in/yourusername',
				'',
				'  Or scroll down to the contact form!'
			]
		},
		resume: {
			description: 'Download my resume',
			handler: () => [
				'📄 Downloading resume...',
				'',
				'   (Scroll up and click the Resume button in the hero,',
				'    or visit /resume.pdf directly)'
			]
		},
		clear: {
			description: 'Clear the terminal',
			handler: () => {
				history = [];
				return '';
			}
		},
		theme: {
			description: 'Toggle dark/light theme',
			handler: () => {
				// Dispatch a custom event that the layout can listen for
				if (typeof document !== 'undefined') {
					document.dispatchEvent(new CustomEvent('toggle-theme'));
				}
				return '🎨 Theme toggled!';
			}
		},
		whoami: {
			description: 'Display current user',
			handler: () => 'visitor@portfolio:~$'
		},
		date: {
			description: 'Show current date',
			handler: () => new Date().toLocaleString()
		},
		echo: {
			description: 'Echo a message',
			handler: () => 'Usage: echo <message>'
		}
	};

	/**
	 * Process a command string.
	 * @param {string} cmd
	 */
	function processCommand(cmd) {
		const trimmed = cmd.trim();
		if (!trimmed) return;

		// Sanitize and add to history
		const safe = escapeHtml(trimmed);
		history.push({ type: 'input', text: safe });
		commandHistory = [...commandHistory, trimmed];
		historyIndex = -1;

		const parts = trimmed.split(/\s+/);
		const command = parts[0].toLowerCase();
		const args = parts.slice(1).join(' ');

		if (command === 'echo' && args) {
			history.push({ type: 'output', text: escapeHtml(args) });
		} else if (command in commands) {
			const result = commands[command].handler();
			if (Array.isArray(result)) {
				for (const line of result) {
					history.push({ type: 'output', text: line });
				}
			} else if (result) {
				history.push({ type: 'output', text: result });
			}
		} else {
			history.push({
				type: 'error',
				text: `Command not found: ${escapeHtml(command)}. Type "help" for available commands.`
			});
		}

		history.push({ type: 'output', text: '' });
	}

	/** @param {KeyboardEvent} e */
	function handleKeyDown(e) {
		if (e.key === 'Enter') {
			processCommand(input);
			input = '';
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (commandHistory.length > 0) {
				if (historyIndex === -1) historyIndex = commandHistory.length - 1;
				else if (historyIndex > 0) historyIndex--;
				input = commandHistory[historyIndex];
			}
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (historyIndex !== -1) {
				if (historyIndex < commandHistory.length - 1) {
					historyIndex++;
					input = commandHistory[historyIndex];
				} else {
					historyIndex = -1;
					input = '';
				}
			}
		}
	}
</script>

<section id="terminal" class="bg-bg-secondary/50 px-4 py-24" aria-label="Interactive terminal">
	<div class="mx-auto max-w-4xl">
		<div use:reveal class="mb-12 text-center">
			<h2 class="mb-4 text-3xl font-bold sm:text-4xl">
				Interactive <span class="text-accent">Terminal</span>
			</h2>
			<p class="mx-auto max-w-2xl text-text-secondary">
				Explore my portfolio the developer way. Type commands to navigate.
			</p>
		</div>

		<!-- Terminal toggle for mobile -->
		<div class="mb-4 text-center sm:hidden">
			<button
				onclick={() => (isOpen = !isOpen)}
				class="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
			>
				{isOpen ? 'Close' : 'Open'} Terminal
			</button>
		</div>

		<div
			use:reveal={{ delay: 200 }}
			class="overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/20 {isOpen
				? ''
				: 'hidden sm:block'}"
		>
			<!-- Title bar -->
			<div class="flex items-center gap-2 border-b border-border bg-bg-card px-4 py-3">
				<div class="flex gap-1.5">
					<span class="h-3 w-3 rounded-full bg-red-500/80" aria-hidden="true"></span>
					<span class="h-3 w-3 rounded-full bg-yellow-500/80" aria-hidden="true"></span>
					<span class="h-3 w-3 rounded-full bg-green-500/80" aria-hidden="true"></span>
				</div>
				<span class="ml-2 font-mono text-xs text-text-secondary">visitor@portfolio:~</span>
			</div>

			<!-- Terminal body -->
			<div
				bind:this={scrollContainer}
				class="h-80 overflow-y-auto bg-[#0d0d14] p-4 font-mono text-sm sm:h-96"
				role="log"
				aria-live="polite"
			>
				{#each history as line, i (i)}
					{#if line.type === 'input'}
						<div class="mb-0.5">
							<span class="text-green-400">❯</span>
							<span class="ml-2 text-text">{line.text}</span>
						</div>
					{:else if line.type === 'error'}
						<div class="mb-0.5 text-error">{line.text}</div>
					{:else if line.type === 'info'}
						<div class="mb-0.5 text-accent">{line.text}</div>
					{:else if line.type === 'ascii'}
						<pre class="mb-2 text-accent/80 text-xs leading-tight">{line.text}</pre>
					{:else}
						<div class="mb-0.5 whitespace-pre-wrap text-text-secondary">{line.text}</div>
					{/if}
				{/each}

				<!-- Input line -->
				<div class="flex items-center">
					<span class="text-green-400">❯</span>
					<label for="terminal-input" class="sr-only">Terminal command input</label>
					<input
						id="terminal-input"
						type="text"
						bind:value={input}
						onkeydown={handleKeyDown}
						class="ml-2 flex-1 border-none bg-transparent text-text caret-accent outline-none"
						placeholder="Type a command..."
						autocomplete="off"
						spellcheck="false"
					/>
				</div>
			</div>

			<!-- Quick commands -->
			<div class="flex flex-wrap gap-2 border-t border-border bg-bg-card p-3">
				{#each ['help', 'about', 'skills', 'projects', 'contact'] as cmd (cmd)}
					<button
						onclick={() => {
							processCommand(cmd);
							input = '';
						}}
						class="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-accent hover:text-accent"
					>
						{cmd}
					</button>
				{/each}
			</div>
		</div>
	</div>
</section>
