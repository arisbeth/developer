<script lang="ts">
	import { magnetic } from '$lib/animations/magnetic';

	let {
		title,
		link,
		category,
		image,
		accent = '#f5a7d7',
		external = true,
		cta
	}: {
		title: string;
		link: string;
		category: string;
		image?: string;
		accent?: string;
		external?: boolean;
		cta?: string;
	} = $props();
</script>

<article
	class="card"
	class:has-cta={Boolean(cta)}
	style={`--accent: ${accent}`}
	use:magnetic={{ strength: 0.055 }}
>
	<a href={link} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
		<div class="media">
			{#if image}
				<img src={image} alt={title} />
			{:else}
				<div class="generated-preview">
					<span>{title}</span>
				</div>
			{/if}
			{#if cta}
				<span class="cta">{cta}</span>
			{/if}
		</div>
		<div class="meta">
			<h3>{title}</h3>
			<p>{category}</p>
		</div>
	</a>
</article>

<style>
	a {
		display: block;
		color: inherit;
		text-decoration: none;
	}

	.card {
		position: relative;
		flex: 0 0 clamp(16rem, 36vw, 32rem);
		overflow: hidden;
		background: #16171d;
		transition:
			transform 180ms ease,
			box-shadow 180ms ease;
		will-change: transform;
	}

	.card:hover {
		box-shadow: 0 1rem 3.5rem rgba(0, 183, 167, 0.12);
	}

	.media {
		position: relative;
		overflow: hidden;
	}

	img,
	.generated-preview {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}

	img {
		transition:
			opacity 0.3s ease-in-out,
			transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
			mix-blend-mode 0.3s ease;
		opacity: 0.5;
		mix-blend-mode: luminosity;
	}
	.card:hover img {
		opacity: 1;
		mix-blend-mode: normal;
	}

	.card.has-cta:hover img,
	.card.has-cta:focus-within img {
		transform: scale(1.06);
	}

	.cta {
		position: absolute;
		inset: auto 0.9rem 0.9rem auto;
		z-index: 1;
		padding: 0.45rem 0.7rem;
		background: rgba(5, 5, 5, 0.82);
		color: #f7f7f7;
		font-size: 0.62rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		opacity: 0;
		transform: translateY(0.45rem);
		transition:
			opacity 220ms ease,
			transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
		pointer-events: none;
	}

	.card.has-cta .media::after {
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, transparent 42%, rgba(5, 5, 5, 0.55) 100%);
		content: '';
		opacity: 0;
		transition: opacity 220ms ease;
		pointer-events: none;
	}

	.card.has-cta:hover .cta,
	.card.has-cta:focus-within .cta,
	.card.has-cta:hover .media::after,
	.card.has-cta:focus-within .media::after {
		opacity: 1;
	}

	.card.has-cta:hover .cta,
	.card.has-cta:focus-within .cta {
		transform: translateY(0);
	}

	@media (prefers-reduced-motion: reduce) {
		.card.has-cta:hover img,
		.card.has-cta:focus-within img {
			transform: none;
		}
	}

	.generated-preview {
		display: grid;
		place-items: center;
		background:
			linear-gradient(135deg, color-mix(in srgb, var(--accent), black 10%), transparent 55%),
			repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.08) 0 1px, transparent 1px 13px),
			#24252b;
		color: #f7f7f7;
		font-size: clamp(1rem, 2vw, 1.45rem);
		letter-spacing: 0.1em;
		text-align: center;
		text-transform: uppercase;
	}

	.meta {
		padding: 1rem 1.1rem 1.1rem;
	}

	h3,
	p {
		margin: 0;
		font-weight: 400;
	}

	h3 {
		color: #f7f7f7;
		font-size: 0.82rem;
		letter-spacing: 0.1em;
	}

	p {
		margin-top: 0.4rem;
		color: #00b7a7;
		font-size: 0.68rem;
		letter-spacing: 0.08em;
	}
</style>
