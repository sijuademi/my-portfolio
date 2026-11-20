/**
 * Theme store — persists dark/light preference in localStorage.
 *
 * In React you'd use a Context + useState + useEffect combo.
 * In Svelte 5 we use runes in a .svelte.js module — $state is reactive
 * everywhere it's imported, no Provider needed.
 *
 * @module
 */

/** @type {'dark' | 'light'} */
let theme = $state('dark');

/**
 * Initialise theme from localStorage or system preference.
 * Call this once from +layout.svelte's onMount.
 */
export function initTheme() {
	if (typeof window === 'undefined') return;

	const stored = localStorage.getItem('theme');
	if (stored === 'light' || stored === 'dark') {
		theme = stored;
	} else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
		theme = 'light';
	}
	applyTheme();
}

/** Toggle between dark and light. */
export function toggleTheme() {
	theme = theme === 'dark' ? 'light' : 'dark';
	localStorage.setItem('theme', theme);
	applyTheme();
}

/** @returns {'dark' | 'light'} */
export function getTheme() {
	return theme;
}

function applyTheme() {
	if (typeof document === 'undefined') return;
	document.documentElement.setAttribute('data-theme', theme);
}
