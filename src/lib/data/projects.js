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
		id: 'ecommerce-platform',
		title: 'E-Commerce Platform',
		description:
			'A full-stack e-commerce solution with real-time inventory, Stripe payments, and an admin dashboard.',
		longDescription:
			'Built a complete e-commerce platform featuring product search with filters, real-time inventory tracking, Stripe checkout integration, order management, and a comprehensive admin panel with analytics.',
		technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
		category: 'Full Stack',
		image: '/images/project-placeholder.svg',
		liveUrl: 'https://example.com',
		githubUrl: 'https://github.com',
		featured: true
	},
	{
		id: 'task-management-app',
		title: 'Task Management App',
		description:
			'A collaborative task manager with drag-and-drop boards, real-time updates, and team workspaces.',
		longDescription:
			'Developed a Kanban-style task management application supporting multiple workspaces, drag-and-drop card management, real-time collaboration via WebSockets, and customizable workflows.',
		technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'DnD Kit'],
		category: 'Frontend',
		image: '/images/project-placeholder.svg',
		liveUrl: 'https://example.com',
		githubUrl: 'https://github.com',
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
		githubUrl: 'https://github.com',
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
