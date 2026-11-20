<script>
	/**
	 * ParticleBackground — animated floating particles behind the hero.
	 *
	 * React analogy: a canvas ref + useEffect with requestAnimationFrame.
	 * In Svelte 5, we use $effect (similar to useEffect) and bind:this (similar to useRef).
	 */
	import { getReducedMotion } from '$lib/stores/motion.svelte.js';

	/** @type {HTMLCanvasElement} */
	let canvas;

	$effect(() => {
		if (!canvas || getReducedMotion()) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let animationId = 0;
		let width = 0;
		let height = 0;

		/** @typedef {{ x: number, y: number, vx: number, vy: number, size: number, opacity: number }} Particle */
		/** @type {Particle[]} */
		const particles = [];

		function resize() {
			width = canvas.width = canvas.offsetWidth;
			height = canvas.height = canvas.offsetHeight;
		}

		function init() {
			resize();
			const count = Math.floor((width * height) / 15000);
			particles.length = 0;
			for (let i = 0; i < count; i++) {
				particles.push({
					x: Math.random() * width,
					y: Math.random() * height,
					vx: (Math.random() - 0.5) * 0.3,
					vy: (Math.random() - 0.5) * 0.3,
					size: Math.random() * 2 + 0.5,
					opacity: Math.random() * 0.5 + 0.1
				});
			}
		}

		function draw() {
			if (!ctx) return;
			ctx.clearRect(0, 0, width, height);

			for (const p of particles) {
				p.x += p.vx;
				p.y += p.vy;

				// wrap around edges
				if (p.x < 0) p.x = width;
				if (p.x > width) p.x = 0;
				if (p.y < 0) p.y = height;
				if (p.y > height) p.y = 0;

				ctx.beginPath();
				ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
				ctx.fill();
			}

			// Draw connection lines between nearby particles
			for (let i = 0; i < particles.length; i++) {
				for (let j = i + 1; j < particles.length; j++) {
					const dx = particles[i].x - particles[j].x;
					const dy = particles[i].y - particles[j].y;
					const dist = Math.sqrt(dx * dx + dy * dy);

					if (dist < 120) {
						ctx.beginPath();
						ctx.moveTo(particles[i].x, particles[i].y);
						ctx.lineTo(particles[j].x, particles[j].y);
						ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 120)})`;
						ctx.lineWidth = 0.5;
						ctx.stroke();
					}
				}
			}

			animationId = requestAnimationFrame(draw);
		}

		init();
		draw();

		window.addEventListener('resize', () => {
			resize();
		});

		return () => {
			cancelAnimationFrame(animationId);
		};
	});
</script>

<canvas
	bind:this={canvas}
	class="pointer-events-none absolute inset-0 h-full w-full"
	aria-hidden="true"
></canvas>
