/**
 * Reduced-motion store — mirrors prefers-reduced-motion media query.
 *
 * React equivalent: a custom hook wrapping matchMedia + useState.
 * In Svelte 5 this is a reactive module with $state.
 *
 * @module
 */

/** @type {boolean} */
let reducedMotion = $state(false);

/** Initialise from the media query. Call once from +layout.svelte onMount. */
export function initReducedMotion() {
	if (typeof window === 'undefined') return;

	const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
	reducedMotion = mql.matches;

	mql.addEventListener('change', (e) => {
		reducedMotion = e.matches;
	});
}

/** @returns {boolean} */
export function getReducedMotion() {
	return reducedMotion;
}
