/**
 * Tilt action — adds a subtle 3D tilt effect on mouse hover.
 *
 * React equivalent: an onMouseMove handler that sets transform via state/ref.
 * In Svelte, actions encapsulate this pattern cleanly.
 *
 * Usage: <div use:tilt={{ max: 10 }}>...</div>
 *
 * @param {HTMLElement} node
 * @param {{ max?: number, scale?: number }} [params]
 */
export function tilt(node, params = {}) {
	const { max = 8, scale = 1.02 } = params;

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReducedMotion) return { destroy() {} };

	node.style.transition = 'transform 0.3s ease';
	node.style.transformStyle = 'preserve-3d';

	/** @param {MouseEvent} e */
	function handleMove(e) {
		const rect = node.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const centerX = rect.width / 2;
		const centerY = rect.height / 2;

		const rotateX = ((y - centerY) / centerY) * -max;
		const rotateY = ((x - centerX) / centerX) * max;

		node.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
	}

	function handleLeave() {
		node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
	}

	node.addEventListener('mousemove', handleMove);
	node.addEventListener('mouseleave', handleLeave);

	return {
		destroy() {
			node.removeEventListener('mousemove', handleMove);
			node.removeEventListener('mouseleave', handleLeave);
		}
	};
}
