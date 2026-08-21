export const colors = {
	surface: {
		dark: '#050505',
		light: '#f8f8f6',
		elevated: '#24252b',
		card: '#16171d',
		terminal: '#25262c',
		nameCard: 'rgba(33, 34, 40, 0.95)'
	},
	text: {
		primaryDark: '#f7f7f7',
		primaryLight: '#26272c',
		foreground: '#f5f5f5',
		muted: '#bdbdbd',
		mutedLight: '#707278'
	},
	accent: {
		pink: '#f5a7d7',
		pinkBright: '#f8a8df',
		pinkSoft: '#f0a5d8',
		fuchsia: '#f3a7dc',
		teal: '#00b7a7',
		green: '#00b76b',
		greenSoft: '#00a990',
		cyan: '#22d3ee',
		magenta: '#d946ef'
	},
	feedback: {
		error: '#a33b61',
		success: '#008a60'
	},
	border: {
		subtle: '#707278',
		shadow: '#d5d5d2'
	},
	selection: {
		background: '#f5a7d7',
		foreground: '#050505'
	}
} as const;

export const typography = {
	fontFamily: "'Andale Mono', monospace, Inter, system-ui, sans-serif",
	scale: {
		eyebrow: 'clamp(0.68rem, 1.6vw, 0.95rem)',
		bodySm: 'clamp(0.68rem, 1.35vw, 0.86rem)',
		body: 'clamp(0.72rem, 1.45vw, 0.86rem)',
		nav: '0.72rem',
		sectionTitle: 'clamp(1rem, 2vw, 1.35rem)',
		hero: 'clamp(1.65rem, 5.7vw, 4rem)',
		display: 'clamp(2.4rem, 8vw, 5.2rem)'
	},
	letterSpacing: {
		wide: '0.18em',
		nav: '0.08em',
		eyebrow: '0.5em',
		display: '0.14em'
	},
	weight: {
		normal: 400,
		medium: 500
	}
} as const;

export const spacing = {
	sectionY: 'clamp(4rem, 9vw, 7rem)',
	sectionYLarge: 'clamp(5rem, 11vw, 8rem)',
	inline: 'clamp(1.25rem, 4vw, 3rem)',
	gap: {
		sm: '0.7rem',
		md: '0.85rem',
		lg: 'clamp(1.5rem, 5vw, 4rem)'
	}
} as const;

export const layout = {
	container: '1440px',
	sectionTones: ['dark', 'light'] as const
} as const;

export const motion = {
	easing: {
		out: 'cubic-bezier(0.22, 1, 0.36, 1)',
		soft: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
	},
	duration: {
		fast: '160ms',
		normal: '180ms',
		medium: '350ms',
		slow: '450ms'
	},
	actions: [
		{ name: 'reveal', file: '$lib/animations/reveal.ts', use: 'Scroll-triggered fade and translate' },
		{ name: 'splitText', file: '$lib/animations/splitText.ts', use: 'Letter-by-letter hero entrance' },
		{ name: 'magnetic', file: '$lib/animations/magnetic.ts', use: 'Cursor-follow on project cards' },
		{ name: 'parallax', file: '$lib/animations/parallax.ts', use: 'Subtle depth on about name card' }
	]
} as const;

export const components = [
	{ name: 'Header', path: '$lib/components/layout/Header.svelte', role: 'Fixed navigation with peekaboo scroll and mobile overlay' },
	{ name: 'Section', path: '$lib/components/layout/Section.svelte', role: 'Page section wrapper with dark/light tone' },
	{ name: 'Footer', path: '$lib/components/layout/Footer.svelte', role: 'Site footer strip' },
	{ name: 'Hero', path: '$lib/components/hero/Hero.svelte', role: 'Welcome headline with terminal cursor' },
	{ name: 'About', path: '$lib/components/about/About.svelte', role: 'Intro, name card, and summary block' },
	{ name: 'SkillTerminal', path: '$lib/components/skills/SkillTerminal.svelte', role: 'Grouped skills in terminal styling' },
	{ name: 'ProjectCard', path: '$lib/components/projects/ProjectCard.svelte', role: 'Horizontal portfolio card with magnetic hover' },
	{ name: 'Contact', path: '$lib/components/contact/Contact.svelte', role: 'Form, social links, and contact layout' }
] as const;

export const utilities = [
	{ name: '.glass-surface', use: 'Frosted nav pill with opaque fallback' },
	{ name: '.glass-overlay', use: 'Full-screen mobile menu backdrop' }
] as const;

export const colorGroups = [
	{
		title: 'Surfaces',
		items: [
			{ name: 'Dark', token: '--surface-dark', value: colors.surface.dark },
			{ name: 'Light', token: '--surface-light', value: colors.surface.light },
			{ name: 'Elevated', token: '--surface-elevated', value: colors.surface.elevated },
			{ name: 'Card', token: '--surface-card', value: colors.surface.card },
			{ name: 'Terminal', token: '--surface-terminal', value: colors.surface.terminal }
		]
	},
	{
		title: 'Accents',
		items: [
			{ name: 'Pink', token: '--accent-pink', value: colors.accent.pink },
			{ name: 'Pink bright', token: '--accent-pink-bright', value: colors.accent.pinkBright },
			{ name: 'Teal', token: '--accent-teal', value: colors.accent.teal },
			{ name: 'Green', token: '--accent-green', value: colors.accent.green },
			{ name: 'Green soft', token: '--accent-green-soft', value: colors.accent.greenSoft }
		]
	},
	{
		title: 'Text',
		items: [
			{ name: 'Primary dark', token: '--text-primary-dark', value: colors.text.primaryDark },
			{ name: 'Primary light', token: '--text-primary-light', value: colors.text.primaryLight },
			{ name: 'Muted', token: '--text-muted', value: colors.text.muted },
			{ name: 'Muted light', token: '--text-muted-light', value: colors.text.mutedLight }
		]
	}
] as const;
