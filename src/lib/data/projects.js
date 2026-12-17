/**
 * Project data for the portfolio.
 * Replace these placeholders with your actual projects.
 *
 * @typedef {Object} Project
 * @property {string} id - Unique identifier / slug
 * @property {string} title - Project name
 * @property {string} description - Short summary
 * @property {string} longDescription - Detailed description
 * @property {string[]} technologies - Tech stack tags
 * @property {string} category - Category for filtering
 * @property {string} image - Placeholder image path or URL
 * @property {string} [liveUrl] - Live demo link
 * @property {string} [githubUrl] - Source code link
 * @property {boolean} featured - Show in featured section
 */

/** @type {Project[]} */
export const projects = [
	{
		id: 'sijutech-growth-cro',
		title: 'SijuTech — Growth & CRO Lab',
		description:
			'Consumer e-commerce funnel upgraded with 3 live A/B experiments, real-time event tracking, a QA variant switcher, and a z-test significance dashboard.',
		longDescription:
			'Built an end-to-end conversion rate optimization (CRO) lab on top of a React 19 + Node.js/PostgreSQL e-commerce store. Features deterministic 50/50 visitor bucketing, URL variant overrides (?variant=control / ?variant=variant_b), 3 hypothesis-driven funnel experiments (Hero social proof, PDP trust & cart feedback, Cart $300 free-shipping progress bar), live funnel event QA logging, a two-proportion z-test results dashboard (/growth), and an EXPERIMENTS.md defense case study.',
		technologies: ['React 19', 'A/B Testing', 'Funnel Analytics', 'Redux Toolkit', 'Node.js', 'PostgreSQL'],
		category: 'Growth & CRO',
		image: '/images/project-placeholder.svg',
		liveUrl: 'https://khalilgadgets.netlify.app/',
		githubUrl: 'https://github.com/sijuademi/techgadget',
		featured: true
	},
	{
		id: 'taskflow-kanban',
		title: 'TaskFlow',
		description:
			'A Kanban task management app built with Svelte 5, SvelteKit, TypeScript, Tailwind CSS, and Netlify Database (Postgres).',
		longDescription:
			'Developed a Kanban-style task management application with Svelte 5 runes, SvelteKit SSR, Postgres persistence via @netlify/database with automated SQL migrations, and unit/E2E testing.',
		technologies: ['Svelte 5', 'SvelteKit', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
		category: 'Full Stack',
		image: '/images/project-placeholder.svg',
		githubUrl: 'https://github.com/sijuademi',
		featured: true
	},
	{
		id: 'weather-dashboard',
		title: 'Weather Dashboard',
		description:
			'A responsive weather app with interactive maps, 7-day forecasts, and location-based alerts.',
		longDescription:
			'Created a weather dashboard integrating the OpenWeatherMap API with interactive maps, animated weather icons, hourly and weekly forecasts, and push-notification alerts for severe weather.',
		technologies: ['JavaScript', 'Leaflet', 'Chart.js', 'REST APIs', 'Service Workers'],
		category: 'Frontend',
		image: '/images/project-placeholder.svg',
		liveUrl: 'https://example.com',
		githubUrl: 'https://github.com',
		featured: true
	},
	{
		id: 'api-gateway',
		title: 'API Gateway Service',
		description:
			'A high-performance API gateway with rate limiting, caching, and request transformation.',
		longDescription:
			'Engineered a scalable API gateway service handling authentication, rate limiting, response caching, request/response transformation, and comprehensive logging with Grafana dashboards.',
		technologies: ['Node.js', 'Express', 'Redis', 'Docker', 'Nginx', 'Grafana'],
		category: 'Backend',
		image: '/images/project-placeholder.svg',
		githubUrl: 'https://github.com',
		featured: false
	},
	{
		id: 'portfolio-site',
		title: 'Developer Portfolio',
		description:
			'This portfolio — an interactive, animated SvelteKit site with a built-in terminal emulator.',
		longDescription:
			'Designed and built this portfolio as an immersive developer experience featuring smooth scroll animations, an interactive terminal, dark/light theming, and top-tier accessibility and performance.',
		technologies: ['SvelteKit', 'Svelte 5', 'Tailwind CSS', 'JavaScript', 'Vite'],
		category: 'Frontend',
		image: '/images/project-placeholder.svg',
		liveUrl: '#',
		githubUrl: 'https://github.com/sijuademi/my-portfolio',
		featured: true
	},
	{
		id: 'chat-application',
		title: 'Real-Time Chat App',
		description:
			'An end-to-end encrypted messaging app with group chats, file sharing, and voice notes.',
		longDescription:
			'Built a real-time messaging application with end-to-end encryption, support for group conversations, file and image sharing, voice notes, typing indicators, and message read receipts.',
		technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'WebRTC'],
		category: 'Full Stack',
		image: '/images/project-placeholder.svg',
		githubUrl: 'https://github.com',
		featured: false
	}
];

/** @type {string[]} */
export const categories = ['All', ...new Set(projects.map((p) => p.category))];
