/**
 * Skills data for the portfolio.
 *
 * @typedef {Object} Skill
 * @property {string} name - Skill name
 * @property {string} icon - Emoji or SVG identifier
 * @property {number} level - Proficiency 0–100
 * @property {string} category - Grouping
 */

/** @type {Skill[]} */
export const skills = [
	// Frontend
	{ name: 'HTML5', icon: '🌐', level: 95, category: 'Frontend' },
	{ name: 'CSS3', icon: '🎨', level: 90, category: 'Frontend' },
	{ name: 'JavaScript', icon: '⚡', level: 90, category: 'Frontend' },
	{ name: 'React', icon: '⚛️', level: 85, category: 'Frontend' },
	{ name: 'SvelteKit', icon: '🔥', level: 70, category: 'Frontend' },
	{ name: 'Tailwind CSS', icon: '💨', level: 85, category: 'Frontend' },

	// Backend
	{ name: 'Node.js', icon: '🟢', level: 80, category: 'Backend' },
	{ name: 'Express', icon: '🚂', level: 78, category: 'Backend' },
	{ name: 'PostgreSQL', icon: '🐘', level: 72, category: 'Backend' },
	{ name: 'MongoDB', icon: '🍃', level: 70, category: 'Backend' },
	{ name: 'REST APIs', icon: '🔗', level: 85, category: 'Backend' },

	// Tools
	{ name: 'Git', icon: '📋', level: 88, category: 'Tools' },
	{ name: 'Docker', icon: '🐳', level: 65, category: 'Tools' },
	{ name: 'VS Code', icon: '💻', level: 92, category: 'Tools' },
	{ name: 'Figma', icon: '🎯', level: 60, category: 'Tools' },
	{ name: 'Linux', icon: '🐧', level: 70, category: 'Tools' }
];

/** @type {string[]} */
export const skillCategories = [...new Set(skills.map((s) => s.category))];
