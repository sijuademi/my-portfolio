/**
 * Scroll-reveal action — fades/slides elements in when they enter the viewport.
 *
 * React equivalent: an Intersection Observer hook + conditional className.
 * In Svelte, "actions" are functions that run when an element mounts —
 * similar to a ref callback in React.
 *
 * Usage: <div use:reveal={{ delay: 200 }}>...</div>
 *
 * @param {HTMLElement} node
 * @param {{ delay?: number, y?: number, once?: boolean }} [params]
 */
export function reveal(node, params = {}) {
	const { delay = 0, y = 30, once = true } = params;

	// Respect reduced motion
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (prefersReducedMotion) {
		node.style.opacity = '1';
		node.style.transform = 'none';
		return { destroy() {} };
	}

	node.style.opacity = '0';
	node.style.transform = `translateY(${y}px)`;
	node.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.style.opacity = '1';
					node.style.transform = 'translateY(0)';
					if (once) observer.unobserve(node);
				} else if (!once) {
					node.style.opacity = '0';
					node.style.transform = `translateY(${y}px)`;
				}
			}
		},
		{ threshold: 0.1 }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
