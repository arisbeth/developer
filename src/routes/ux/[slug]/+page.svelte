<script lang="ts">
	import { reveal } from '$lib/animations/reveal';
	import Footer from '$lib/components/layout/Footer.svelte';
	import Header from '$lib/components/layout/Header.svelte';

	let { data } = $props();
	const study = $derived(data.study);

	const sections = [
		{ id: 'context', label: 'Context & Problem' },
		{ id: 'research', label: 'Research & Discovery' },
		{ id: 'proposal', label: 'Proposal & Technical Approach' },
		{ id: 'impact', label: 'Impact & Metrics' }
	];
</script>

<svelte:head>
	<title>{study.title} | UX Case Study | Arisbeth</title>
	<meta name="description" content={study.overview} />
</svelte:head>

<Header />

<main>
	<article class="study">
		<header class="hero" use:reveal>
			<p class="kicker">>_ UX Case Study · Storytelling</p>
			<p class="back">
				<a href="/#work">← work</a>
			</p>
			<h1>{study.title}</h1>
			<p class="overview">{study.overview}</p>

			<dl class="facts">
				<div>
					<dt>Role</dt>
					<dd>{study.role}</dd>
				</div>
				<div>
					<dt>Client</dt>
					<dd>{study.client}</dd>
				</div>
				<div>
					<dt>Timeline</dt>
					<dd>{study.timeline} · {study.year}</dd>
				</div>
				<div>
					<dt>Tools</dt>
					<dd>{study.tools.join(' · ')}</dd>
				</div>
			</dl>
		</header>

		<figure class="cover" use:reveal={{ delay: 80 }}>
			<img src={study.image} alt="{study.title} project cover" />
			<figcaption>{study.category}</figcaption>
		</figure>

		<nav class="toc" aria-label="Case study sections" use:reveal={{ delay: 100 }}>
			{#each sections as section, index}
				<a href={`#${section.id}`}>
					<span>0{index + 1}</span>
					{section.label}
				</a>
			{/each}
		</nav>

		<section id="context" class="block" use:reveal>
			<p class="index">01</p>
			<h2>Context & Problem</h2>
			<p class="lead">What was the user and business challenge?</p>
			<div class="grid">
				<div>
					<h3>The challenge</h3>
					<p>{study.context.challenge}</p>
				</div>
				<div>
					<h3>User</h3>
					<p>{study.context.user}</p>
				</div>
				<div>
					<h3>Business</h3>
					<p>{study.context.business}</p>
				</div>
			</div>
		</section>

		<section id="research" class="block" use:reveal>
			<p class="index">02</p>
			<h2>Research & Discovery</h2>
			<p class="lead">Methods used (interviews, data) and key findings / insights.</p>
			<ul class="methods">
				{#each study.research.methods as method}
					<li>{method}</li>
				{/each}
			</ul>
			<div class="insights">
				{#each study.research.insights as insight}
					<article>
						<h3>{insight.title}</h3>
						<p>{insight.body}</p>
					</article>
				{/each}
			</div>
		</section>

		<section id="proposal" class="block" use:reveal>
			<p class="index">03</p>
			<h2>Proposal & Technical Approach</h2>
			<p class="lead">Flows, information architecture, visual decisions and implementation.</p>
			<div class="grid">
				<div>
					<h3>Flows</h3>
					<p>{study.proposal.flows}</p>
				</div>
				<div>
					<h3>Information architecture</h3>
					<p>{study.proposal.ia}</p>
				</div>
				<div>
					<h3>Visual decisions</h3>
					<p>{study.proposal.visual}</p>
				</div>
				<div>
					<h3>Implementation</h3>
					<p>{study.proposal.implementation}</p>
				</div>
			</div>
		</section>

		<section id="impact" class="block" use:reveal>
			<p class="index">04</p>
			<h2>Impact & Metrics</h2>
			<p class="lead">How was the success or benefit of the project measured?</p>
			<p class="narrative">{study.impact.narrative}</p>
			<div class="metrics">
				{#each study.impact.metrics as metric}
					<div class="metric">
						<p class="value">{metric.value}</p>
						<p class="label">{metric.label}</p>
					</div>
				{/each}
			</div>
		</section>

		<footer class="study-footer">
			<a href="/#work">← Back to work</a>
		</footer>
	</article>
</main>

<Footer />

<style>
	main {
		background: #050505;
		color: #f7f7f7;
	}

	.study {
		padding: clamp(6.5rem, 12vw, 9rem) 0 clamp(4rem, 8vw, 6rem);
	}

	.hero,
	.cover,
	.toc,
	.block,
	.study-footer {
		width: min(72rem, calc(100% - clamp(2rem, 8vw, 6rem)));
		margin-inline: auto;
	}

	.kicker {
		margin: 0 0 1.2rem;
		color: #f0a5d8;
		font-size: clamp(0.68rem, 1.6vw, 0.95rem);
		letter-spacing: 0.4em;
		text-transform: uppercase;
	}

	.back {
		margin: 0 0 1.8rem;
	}

	.back a,
	.study-footer a,
	.toc a {
		position: relative;
		color: #bdbdbd;
		text-decoration: none;
		letter-spacing: 0.08em;
		transition: color 180ms ease;
	}

	.back a:hover,
	.study-footer a:hover,
	.toc a:hover,
	.back a:focus-visible,
	.study-footer a:focus-visible,
	.toc a:focus-visible {
		color: #f8a8df;
	}

	h1 {
		margin: 0 0 1.2rem;
		font-size: clamp(2.1rem, 7vw, 4.6rem);
		font-weight: 400;
		letter-spacing: 0.06em;
		line-height: 1.05;
	}

	.overview {
		max-width: 42rem;
		margin: 0 0 2.4rem;
		color: #bdbdbd;
		font-size: clamp(0.9rem, 1.8vw, 1.1rem);
		letter-spacing: 0.04em;
		line-height: 1.7;
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
		gap: 1.4rem 1.8rem;
		margin: 0;
	}

	.facts dt {
		margin-bottom: 0.35rem;
		color: #00b7a7;
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.facts dd {
		margin: 0;
		font-size: 0.82rem;
		letter-spacing: 0.04em;
		line-height: 1.5;
	}

	.cover {
		margin-top: clamp(2.4rem, 5vw, 3.8rem);
	}

	.cover img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 8;
		object-fit: cover;
		opacity: 0.88;
	}

	.cover figcaption {
		margin-top: 0.7rem;
		color: #00b7a7;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
	}

	.toc {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		gap: 1rem 1.5rem;
		margin-top: clamp(2.4rem, 5vw, 3.4rem);
		padding: 1.4rem 0;
		border-top: 1px solid rgba(112, 114, 120, 0.35);
		border-bottom: 1px solid rgba(112, 114, 120, 0.35);
	}

	.toc a {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.78rem;
	}

	.toc span {
		color: #00b7a7;
		font-size: 0.62rem;
		letter-spacing: 0.16em;
	}

	.block {
		padding: clamp(3.2rem, 7vw, 5.4rem) 0;
		border-bottom: 1px solid rgba(112, 114, 120, 0.28);
		scroll-margin-top: 5.5rem;
	}

	.index {
		margin: 0 0 0.6rem;
		color: #00b7a7;
		font-size: 0.72rem;
		letter-spacing: 0.22em;
	}

	h2 {
		margin: 0 0 0.7rem;
		font-size: clamp(1.15rem, 3vw, 1.7rem);
		font-weight: 400;
		letter-spacing: 0.08em;
	}

	.lead,
	.narrative {
		max-width: 40rem;
		margin: 0 0 2rem;
		color: #bdbdbd;
		font-size: 0.88rem;
		letter-spacing: 0.03em;
		line-height: 1.75;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 1.6rem 1.8rem;
	}

	h3 {
		margin: 0 0 0.55rem;
		color: #f5a7d7;
		font-size: 0.72rem;
		font-weight: 400;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.grid p,
	.insights p,
	.methods {
		margin: 0;
		font-size: 0.82rem;
		letter-spacing: 0.03em;
		line-height: 1.75;
		color: #f7f7f7;
	}

	.methods {
		display: grid;
		gap: 0.55rem;
		margin: 0 0 2rem;
		padding: 0;
		list-style: none;
	}

	.methods li {
		padding-left: 1rem;
		background: linear-gradient(#00b7a7, #00b7a7) 0 0.65em / 0.4rem 1px no-repeat;
	}

	.insights {
		display: grid;
		gap: 1.1rem;
	}

	.insights article {
		padding: 1.15rem 1.2rem;
		background: #16171d;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
		gap: 1.2rem;
	}

	.metric {
		padding: 1.2rem 1rem 1.3rem;
		background: #16171d;
	}

	.value {
		margin: 0 0 0.45rem;
		color: #00b7a7;
		font-size: clamp(1.6rem, 4vw, 2.2rem);
		letter-spacing: 0.04em;
	}

	.label {
		margin: 0;
		color: #bdbdbd;
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		line-height: 1.5;
	}

	.study-footer {
		padding-top: 2.4rem;
		font-size: 0.78rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.cover img {
			opacity: 1;
		}
	}
</style>
