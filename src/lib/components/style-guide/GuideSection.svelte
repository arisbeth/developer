<script lang="ts">
	let {
		id,
		title,
		description,
		tone = 'dark',
		children
	}: {
		id: string;
		title: string;
		description?: string;
		tone?: 'dark' | 'light';
		children: import('svelte').Snippet;
	} = $props();
</script>

<section {id} class:light={tone === 'light'}>
	<div class="inner">
		<header class="section-head">
			<p class="eyebrow">{id.replace(/-/g, ' ')}</p>
			<h2>{title}</h2>
			{#if description}
				<p class="description">{description}</p>
			{/if}
		</header>

		<div class="content">
			{@render children()}
		</div>
	</div>
</section>

<style>
	section {
		padding: clamp(4rem, 8vw, 6rem) clamp(1.25rem, 4vw, 2.5rem);
		background: var(--surface-dark);
		color: var(--text-primary-dark);
		scroll-margin-top: 5rem;
	}

	.light {
		background: var(--surface-light);
		color: var(--text-primary-light);
	}

	.inner {
		width: min(72rem, 100%);
		margin: 0 auto;
	}

	.section-head {
		margin-bottom: clamp(2rem, 4vw, 3rem);
		max-width: 42rem;
	}

	.eyebrow {
		margin: 0 0 0.75rem;
		color: var(--accent-pink-soft);
		font-size: 0.68rem;
		letter-spacing: 0.22em;
		text-transform: uppercase;
	}

	.light .eyebrow {
		color: var(--accent-teal);
	}

	h2 {
		margin: 0;
		font-size: clamp(1.35rem, 3vw, 2rem);
		font-weight: 400;
		letter-spacing: 0.08em;
	}

	.description {
		margin: 1rem 0 0;
		max-width: 38rem;
		color: color-mix(in srgb, currentColor 72%, transparent);
		font-size: 0.78rem;
		line-height: 1.6;
		letter-spacing: 0.06em;
	}
</style>
