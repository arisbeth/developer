<script lang="ts">
	let {
		name,
		token,
		value,
		text = 'dark'
	}: {
		name: string;
		token: string;
		value: string;
		text?: 'dark' | 'light';
	} = $props();
</script>

<article class="swatch" style={`--swatch:${value}; --swatch-text:${text === 'light' ? '#f7f7f7' : '#26272c'}`}>
	<div class="chip" aria-hidden="true"></div>
	<div class="meta">
		<p class="name">{name}</p>
		<code>{token}</code>
		<p class="value">{value}</p>
	</div>
</article>

<style>
	.swatch {
		display: grid;
		gap: 0.85rem;
	}

	.chip {
		aspect-ratio: 16 / 9;
		border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
		background: var(--swatch);
	}

	.meta {
		display: grid;
		gap: 0.25rem;
	}

	.name {
		margin: 0;
		font-size: 0.74rem;
		letter-spacing: 0.08em;
	}

	code,
	.value {
		margin: 0;
		font-size: 0.62rem;
		letter-spacing: 0.04em;
	}

	code {
		color: var(--accent-teal);
	}

	.value {
		color: color-mix(in srgb, currentColor 58%, transparent);
	}
</style>
