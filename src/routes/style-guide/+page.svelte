<script lang="ts">
	import ProjectCard from '$lib/components/projects/ProjectCard.svelte';
	import ColorSwatch from '$lib/components/style-guide/ColorSwatch.svelte';
	import GuideSection from '$lib/components/style-guide/GuideSection.svelte';
	import { colorGroups, components, motion, typography, utilities } from '$lib/tokens/design';
	import favicon from '$lib/assets/favicon.svg';

	const navItems = [
		{ label: 'Overview', href: '#overview' },
		{ label: 'Colors', href: '#colors' },
		{ label: 'Typography', href: '#typography' },
		{ label: 'Layout', href: '#layout' },
		{ label: 'Components', href: '#components' },
		{ label: 'Utilities', href: '#utilities' },
		{ label: 'Motion', href: '#motion' },
		{ label: 'Accessibility', href: '#accessibility' }
	];

	const typeSamples = [
		{
			label: 'Display / Name card',
			sample: 'arisbeth',
			css: 'font-size: clamp(2.4rem, 8vw, 5.2rem); letter-spacing: 0.14em;'
		},
		{
			label: 'Hero headline',
			sample: '> building digital atmosphere',
			css: 'font-size: clamp(1.65rem, 5.7vw, 4rem); line-height: 1.15;'
		},
		{
			label: 'Section title',
			sample: 'Make Contact :)',
			css: 'font-size: clamp(1rem, 2vw, 1.35rem); letter-spacing: 0.18em;'
		},
		{
			label: 'Eyebrow',
			sample: 'Turning ideas into experiences',
			css: 'font-size: clamp(0.68rem, 1.6vw, 0.95rem); letter-spacing: 0.5em; text-transform: uppercase;'
		},
		{
			label: 'Body / UI',
			sample: 'Motion, interaction and modern frontend systems.',
			css: 'font-size: clamp(0.72rem, 1.45vw, 0.86rem); letter-spacing: 0.08em;'
		},
		{
			label: 'Navigation',
			sample: 'welcome :) · about · skills',
			css: 'font-size: 0.72rem; letter-spacing: 0.08em;'
		}
	];
</script>

<svelte:head>
	<title>Style Guide | Arisbeth Portfolio</title>
	<meta
		name="description"
		content="Design system documentation for the Arisbeth portfolio — tokens, components, and patterns."
	/>
</svelte:head>

<div class="guide">
	<header class="guide-header glass-surface">
		<div class="guide-header-inner">
			<a class="back-link" href="/">← portfolio</a>
			<p class="guide-kicker">Design system</p>
			<h1>Style Guide</h1>

			<img
				src={favicon}
				class="float-right -mt-10 rounded-full outline-none border-[#707278] border-5"
				alt="Arisbeth logo"
				width="120"
				height="120"
			/>
		</div>
	</header>

	<div class="guide-layout">
		<aside class="guide-nav" aria-label="Style guide sections">
			<nav>
				{#each navItems as item}
					<a href={item.href}>{item.label}</a>
				{/each}
			</nav>
		</aside>

		<main class="guide-main">
			<GuideSection
				id="overview"
				title="Overview"
				description="Unified reference for the visual language, reusable building blocks, and interaction patterns used across this portfolio."
			>
				<div class="overview-grid">
					<article class="panel">
						<h3>Principles</h3>
						<ul>
							<li>Terminal-inspired typography with monospace rhythm</li>
							<li>Dark/light section alternation for narrative pacing</li>
							<li>Accent colors reserved for interaction and emphasis</li>
							<li>Motion supports content — never blocks it</li>
						</ul>
					</article>
					<article class="panel">
						<h3>Stack</h3>
						<ul>
							<li>SvelteKit + Svelte 5 runes</li>
							<li>Scoped component styles + CSS custom properties</li>
							<li>Tailwind available via app.css import</li>
							<li>Custom Svelte actions for scroll and hover motion</li>
						</ul>
					</article>
					<article class="panel">
						<h3>Tokens file</h3>
						<p>
							Programmatic tokens live in <code>$lib/tokens/design.ts</code>. CSS variables are
							defined in <code>app.css</code> under <code>:root</code>.
						</p>
					</article>
				</div>
			</GuideSection>

			<GuideSection
				id="colors"
				tone="light"
				title="Color palette"
				description="Surfaces alternate between near-black and warm off-white. Accents pair pink highlights with teal/green terminal cues."
			>
				{#each colorGroups as group}
					<div class="token-group">
						<h3>{group.title}</h3>
						<div class="swatch-grid">
							{#each group.items as item}
								<ColorSwatch name={item.name} token={item.token} value={item.value} />
							{/each}
						</div>
					</div>
				{/each}

				<div class="token-group">
					<h3>Usage notes</h3>
					<ul class="notes">
						<li><strong>Pink</strong> — CTAs, active nav, hover accents</li>
						<li><strong>Teal / green</strong> — subtitles, terminal text, focus on inputs</li>
						<li><strong>Light surface</strong> — about, skills, contact sections</li>
						<li><strong>Dark surface</strong> — hero, work, footer, navigation glass</li>
					</ul>
				</div>
			</GuideSection>

			<GuideSection
				id="typography"
				title="Typography"
				description="Andale Mono sets the tone. Sizes use fluid clamp() scales; letter-spacing carries hierarchy more than weight."
			>
				<p class="family-sample">{typography.fontFamily}</p>

				<div class="type-grid">
					{#each typeSamples as sample}
						<article class="type-card">
							<p class="type-label">{sample.label}</p>
							<p class="type-preview">{sample.sample}</p>
							<code>{sample.css}</code>
						</article>
					{/each}
				</div>
			</GuideSection>

			<GuideSection
				id="layout"
				tone="light"
				title="Layout & spacing"
				description="Sections use full-width backgrounds with centered content. Spacing relies on clamp() for responsive rhythm."
			>
				<div class="layout-demo">
					<div class="tone-block dark">
						<p>tone="dark"</p>
						<span>background: var(--surface-dark)</span>
					</div>
					<div class="tone-block light">
						<p>tone="light"</p>
						<span>background: var(--surface-light)</span>
					</div>
				</div>

				<table class="token-table">
					<thead>
						<tr>
							<th>Token</th>
							<th>Value</th>
							<th>Use</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><code>--container</code></td>
							<td>1440px</td>
							<td>Max content width reference</td>
						</tr>
						<tr>
							<td><code>--space-section-y</code></td>
							<td>clamp(4rem, 9vw, 7rem)</td>
							<td>Vertical section padding</td>
						</tr>
						<tr>
							<td><code>--space-inline</code></td>
							<td>clamp(1.25rem, 4vw, 3rem)</td>
							<td>Horizontal gutters</td>
						</tr>
					</tbody>
				</table>
			</GuideSection>

			<GuideSection
				id="components"
				title="Components"
				description="Live previews of the reusable UI pieces that compose the portfolio."
			>
				<div class="component-index">
					{#each components as component}
						<article class="component-card">
							<h3>{component.name}</h3>
							<code>{component.path}</code>
							<p>{component.role}</p>
						</article>
					{/each}
				</div>

				<div class="demo-block">
					<h3>Navigation link</h3>
					<nav class="demo-nav" aria-label="Navigation preview">
						<a href="/" class="active">welcome :)</a>
						<a href="/">about</a>
						<a href="/">skills</a>
					</nav>
				</div>

				<div class="demo-block light-surface">
					<h3>Primary button</h3>
					<button type="button" class="demo-button">Send</button>
					<p class="demo-note">Pink fill + offset shadow; shifts on hover/focus.</p>
				</div>

				<div class="demo-block light-surface">
					<h3>Form fields</h3>
					<form class="demo-form" onsubmit={(e) => e.preventDefault()}>
						<input type="text" placeholder="Your Name*" aria-label="Your Name" />
						<textarea rows="3" placeholder="Your Message*" aria-label="Your Message"></textarea>
					</form>
				</div>

				<div class="demo-block light-surface">
					<h3>Social icon button</h3>
					<div class="demo-socials">
						<a href="/" aria-label="GitHub preview">
							<svg viewBox="0 0 20 20" aria-hidden="true">
								<path
									d="M8.2 16.7c-5 1.5-5-2.5-7-3m14 6v-3.9c0-1.1.1-1.5-.5-2.1 2-.2 4.1-1 4.1-4.5a3.5 3.5 0 0 0-1-2.5 3.3 3.3 0 0 0-.1-2.5s-.8-.3-2.6 1a9 9 0 0 0-4.7 0c-1.8-1.3-2.6-1-2.6-1a3.3 3.3 0 0 0-.1 2.5 3.5 3.5 0 0 0-1 2.5c0 3.5 2.1 4.3 4.1 4.5-.5.5-.8 1.1-.8 2.2v3.8"
								/>
							</svg>
						</a>
					</div>
				</div>

				<div class="demo-block">
					<h3>Terminal block</h3>
					<div class="demo-terminal">
						<h4>Frontend:</h4>
						<p>Svelte · SvelteKit · JavaScript · HTML5 · CSS3 · Tailwind CSS</p>
					</div>
				</div>

				<div class="demo-block">
					<h3>Glass surface</h3>
					<div class="glass-demo">
						<div class="glass-sample glass-surface">
							<span>.glass-surface</span>
						</div>
						<div class="glass-sample glass-overlay">
							<span>.glass-overlay</span>
						</div>
					</div>
				</div>

				<div class="demo-block">
					<h3>Project card</h3>
					<div class="card-rail">
						<ProjectCard
							title="Camp Aranzazu"
							link="https://camparanzazu.org"
							category="Craft CMS + Custom Frontend"
							accent="#00b7a7"
						/>
						<ProjectCard
							title="Little Woodrows"
							link="https://littlewoodrows.com/"
							category="WordPress + Custom Theme"
							accent="#f5a7d7"
						/>
					</div>
				</div>
			</GuideSection>

			<GuideSection
				id="utilities"
				tone="light"
				title="Utilities"
				description="Global classes and patterns shared across the project."
			>
				<table class="token-table">
					<thead>
						<tr>
							<th>Class / API</th>
							<th>Description</th>
						</tr>
					</thead>
					<tbody>
						{#each utilities as utility}
							<tr>
								<td><code>{utility.name}</code></td>
								<td>{utility.use}</td>
							</tr>
						{/each}
						<tr>
							<td><code>Section tone</code></td>
							<td>Pass <code>tone="light"</code> to alternate section backgrounds</td>
						</tr>
						<tr>
							<td><code>use:reveal</code></td>
							<td>Scroll reveal action — optional <code>delay</code> prop</td>
						</tr>
					</tbody>
				</table>
			</GuideSection>

			<GuideSection
				id="motion"
				title="Motion"
				description="Animations are short, eased, and respect prefers-reduced-motion."
			>
				<table class="token-table">
					<thead>
						<tr>
							<th>Token</th>
							<th>Value</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><code>--ease-out</code></td>
							<td>{motion.easing.out}</td>
						</tr>
						<tr>
							<td><code>--ease-soft</code></td>
							<td>{motion.easing.soft}</td>
						</tr>
						<tr>
							<td><code>--duration-fast</code></td>
							<td>{motion.duration.fast}</td>
						</tr>
						<tr>
							<td><code>--duration-normal</code></td>
							<td>{motion.duration.normal}</td>
						</tr>
						<tr>
							<td><code>--duration-slow</code></td>
							<td>{motion.duration.slow}</td>
						</tr>
					</tbody>
				</table>

				<div class="motion-list">
					{#each motion.actions as action}
						<article class="component-card">
							<h3>{action.name}</h3>
							<code>{action.file}</code>
							<p>{action.use}</p>
						</article>
					{/each}
				</div>
			</GuideSection>

			<GuideSection
				id="accessibility"
				tone="light"
				title="Accessibility"
				description="Patterns already applied in the portfolio codebase."
			>
				<ul class="notes">
					<li>Focus rings use <code>#f8a8df</code> on navigation and interactive controls</li>
					<li>Form inputs expose visible labels via visually-hidden text</li>
					<li>Icon-only links include <code>aria-label</code></li>
					<li>Mobile menu traps scroll and closes on Escape</li>
					<li><code>prefers-reduced-motion</code> disables transitions in Header and hero</li>
					<li>
						Project images use descriptive <code>alt</code> text; decorative images use
						<code>aria-hidden</code>
					</li>
				</ul>

				<div class="demo-block">
					<h3>Focus preview</h3>
					<button type="button" class="demo-button focus-demo">Focus me</button>
				</div>
			</GuideSection>
		</main>
	</div>

	<footer class="guide-footer">
		<p>Style Guide · Arisbeth Portfolio · <a href="/">Back to site</a></p>
	</footer>
</div>

<style>
	.guide {
		min-height: 100vh;
		background: var(--surface-dark);
		color: var(--text-primary-dark);
	}

	.guide-header {
		position: sticky;
		top: 0;
		z-index: 20;
		padding: 1rem clamp(1.25rem, 4vw, 2.5rem);
		border-bottom: 1px solid color-mix(in srgb, var(--text-primary-dark) 8%, transparent);
	}

	.guide-header-inner {
		width: min(72rem, 100%);
		margin: 0 auto;
	}

	.back-link {
		display: inline-block;
		margin-bottom: 0.75rem;
		color: var(--accent-teal);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-decoration: none;
	}

	.back-link:hover,
	.back-link:focus-visible {
		color: var(--accent-pink-bright);
	}

	.guide-kicker {
		margin: 0 0 0.35rem;
		color: var(--accent-pink-soft);
		font-size: 0.68rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
	}

	.guide-header h1 {
		margin: 0;
		font-size: clamp(1.5rem, 4vw, 2.4rem);
		font-weight: 400;
		letter-spacing: 0.1em;
	}

	.guide-layout {
		display: grid;
		grid-template-columns: minmax(11rem, 14rem) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 3rem);
		width: min(80rem, 100%);
		margin: 0 auto;
		padding: clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2.5rem) 0;
	}

	.guide-nav {
		position: sticky;
		top: 7rem;
		align-self: start;
		height: fit-content;
	}

	.guide-nav nav {
		display: grid;
		gap: 0.55rem;
	}

	.guide-nav a {
		color: color-mix(in srgb, var(--text-primary-dark) 72%, transparent);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-decoration: none;
		transition: color var(--duration-fast) ease;
	}

	.guide-nav a:hover,
	.guide-nav a:focus-visible {
		color: var(--accent-pink-bright);
	}

	.guide-main {
		min-width: 0;
	}

	.overview-grid,
	.component-index,
	.motion-list {
		display: grid;
		gap: 1rem;
	}

	@media (min-width: 720px) {
		.overview-grid,
		.component-index,
		.motion-list {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.panel,
	.component-card,
	.type-card {
		padding: 1.1rem 1.2rem;
		border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
		background: color-mix(in srgb, currentColor 4%, transparent);
	}

	.panel h3,
	.component-card h3,
	.demo-block h3,
	.token-group h3 {
		margin: 0 0 0.75rem;
		font-size: 0.82rem;
		font-weight: 500;
		letter-spacing: 0.1em;
	}

	.panel ul,
	.notes {
		margin: 0;
		padding-left: 1.1rem;
		font-size: 0.74rem;
		line-height: 1.65;
		letter-spacing: 0.05em;
	}

	.panel p,
	.component-card p {
		margin: 0.5rem 0 0;
		font-size: 0.74rem;
		line-height: 1.6;
		letter-spacing: 0.05em;
	}

	code {
		font-size: 0.64rem;
		color: var(--accent-teal);
	}

	.token-group + .token-group {
		margin-top: 2rem;
	}

	.swatch-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
		gap: 1rem;
	}

	.family-sample {
		margin: 0 0 1.5rem;
		padding: 1rem 1.2rem;
		border: 1px dashed color-mix(in srgb, currentColor 18%, transparent);
		font-size: 0.78rem;
		letter-spacing: 0.06em;
	}

	.type-grid {
		display: grid;
		gap: 1rem;
	}

	.type-label {
		margin: 0 0 0.65rem;
		color: var(--accent-pink-soft);
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.type-preview {
		margin: 0 0 0.75rem;
		font-size: clamp(0.95rem, 2.5vw, 1.35rem);
		line-height: 1.35;
		letter-spacing: 0.08em;
	}

	.layout-demo {
		display: grid;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	@media (min-width: 640px) {
		.layout-demo {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.tone-block {
		padding: 2rem 1.2rem;
		border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
	}

	.tone-block p {
		margin: 0 0 0.35rem;
		font-size: 0.82rem;
		letter-spacing: 0.1em;
	}

	.tone-block span {
		font-size: 0.64rem;
		color: color-mix(in srgb, currentColor 58%, transparent);
	}

	.tone-block.dark {
		background: var(--surface-dark);
		color: var(--text-primary-dark);
	}

	.tone-block.light {
		background: var(--surface-light);
		color: var(--text-primary-light);
	}

	.token-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.72rem;
		letter-spacing: 0.05em;
	}

	.token-table th,
	.token-table td {
		padding: 0.75rem 0.65rem;
		border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent);
		text-align: left;
		vertical-align: top;
	}

	.token-table th {
		font-weight: 500;
	}

	.demo-block {
		margin-top: 2rem;
		padding-top: 2rem;
		border-top: 1px solid color-mix(in srgb, currentColor 10%, transparent);
	}

	.demo-block.light-surface {
		padding: 1.2rem;
		background: var(--surface-light);
		color: var(--text-primary-light);
		border-top: 0;
	}

	.demo-nav {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
	}

	.demo-nav a {
		position: relative;
		color: #fff;
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-decoration: none;
	}

	.demo-nav a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -8px;
		height: 1px;
		background: var(--accent-green);
		opacity: 0;
		transform: scaleX(0.3);
		transition:
			transform var(--duration-normal) ease,
			opacity var(--duration-normal) ease;
	}

	.demo-nav a.active,
	.demo-nav a:hover,
	.demo-nav a:focus-visible {
		color: var(--accent-pink-bright);
	}

	.demo-nav a.active::after,
	.demo-nav a:hover::after,
	.demo-nav a:focus-visible::after {
		opacity: 1;
		transform: scaleX(1);
	}

	.demo-button {
		border: 0;
		background: var(--accent-pink);
		box-shadow: 0.55rem 0.55rem 0 var(--shadow-button);
		color: var(--text-primary-light);
		cursor: pointer;
		font: inherit;
		font-size: 0.74rem;
		letter-spacing: 0.08em;
		padding: 0.7rem 1rem;
		transition:
			transform var(--duration-fast) ease,
			box-shadow var(--duration-fast) ease;
	}

	.demo-button:hover,
	.demo-button:focus-visible {
		box-shadow: 0.25rem 0.25rem 0 var(--shadow-button);
		transform: translate(0.3rem, 0.3rem);
	}

	.focus-demo:focus-visible {
		outline: 2px solid var(--focus-ring);
		outline-offset: 6px;
	}

	.demo-form {
		display: grid;
		gap: 0.7rem;
		max-width: 24rem;
	}

	.demo-form input,
	.demo-form textarea {
		width: 100%;
		border: 0;
		background: var(--surface-elevated);
		color: var(--surface-light);
		font: inherit;
		font-size: 0.74rem;
		letter-spacing: 0.08em;
		outline: 1px solid transparent;
		padding: 0.58rem 0.8rem;
	}

	.demo-form input:focus,
	.demo-form textarea:focus {
		outline-color: var(--focus-input);
	}

	.demo-note {
		margin: 0.75rem 0 0;
		font-size: 0.68rem;
		color: color-mix(in srgb, currentColor 62%, transparent);
	}

	.demo-socials {
		display: flex;
		gap: 0.85rem;
	}

	.demo-socials a {
		display: grid;
		width: 2.65rem;
		aspect-ratio: 1;
		place-items: center;
		border: 1px solid var(--border-subtle);
		border-radius: 50%;
		color: var(--surface-elevated);
		transition:
			background var(--duration-fast) ease,
			border-color var(--duration-fast) ease,
			color var(--duration-fast) ease,
			transform var(--duration-fast) ease;
	}

	.demo-socials a:hover,
	.demo-socials a:focus-visible {
		border-color: var(--accent-green);
		background: var(--surface-elevated);
		color: var(--accent-pink);
		transform: translateY(-0.22rem);
	}

	.demo-socials svg {
		width: 1.25rem;
		height: 1.25rem;
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-width: 1.45;
	}

	.demo-terminal {
		max-width: 42rem;
		padding: 1.2rem 1.4rem;
		background: var(--surface-terminal);
		color: var(--accent-green);
	}

	.demo-terminal h4,
	.demo-terminal p {
		margin: 0;
		font-size: 0.78rem;
		letter-spacing: 0.06em;
		line-height: 1.45;
	}

	.demo-terminal p {
		margin-top: 0.35rem;
		color: var(--accent-green-soft);
	}

	.glass-demo {
		display: grid;
		gap: 1rem;
		background: linear-gradient(135deg, #00b7a7 0%, #f5a7d7 45%, #050505 100%);
		padding: 1.5rem;
	}

	@media (min-width: 640px) {
		.glass-demo {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.glass-sample {
		display: grid;
		min-height: 7rem;
		place-items: center;
		padding: 1rem;
	}

	.glass-sample span {
		font-size: 0.72rem;
		letter-spacing: 0.08em;
	}

	.card-rail {
		display: flex;
		gap: 1rem;
		overflow-x: auto;
		padding-bottom: 0.5rem;
	}

	.guide-footer {
		margin-top: 2rem;
		padding: 1.5rem clamp(1.25rem, 4vw, 2.5rem) 2rem;
		border-top: 1px solid color-mix(in srgb, var(--text-primary-dark) 8%, transparent);
		text-align: center;
	}

	.guide-footer p {
		margin: 0;
		color: var(--text-muted);
		font-size: 0.62rem;
		letter-spacing: 0.08em;
	}

	.guide-footer a {
		color: var(--accent-teal);
	}

	@media (max-width: 860px) {
		.guide-layout {
			grid-template-columns: 1fr;
		}

		.guide-nav {
			position: static;
			overflow-x: auto;
		}

		.guide-nav nav {
			grid-auto-flow: column;
			grid-auto-columns: max-content;
			gap: 1rem;
			padding-bottom: 0.5rem;
		}
	}
</style>
