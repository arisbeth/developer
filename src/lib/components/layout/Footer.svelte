<footer>
	<p>
		Arisbeth Portfolio · Be art even trapped in <a
			class="black-magic"
			href="/style-guide"
			aria-label="Link to design system style guide">the making</a
		><br /> · No animals were harmed in the making of this site.
	</p>
</footer>

<style>
	footer {
		display: grid;
		min-height: 3.5rem;
		place-items: center;
		background: #050505;
		color: #bdbdbd;
		font-size: 0.65rem;
		letter-spacing: 0.06em;
		text-align: center;
	}

	a.black-magic {
		position: relative;
		color: var(--accent-teal);
		text-decoration: none;
		transition:
			color 180ms ease,
			opacity 180ms ease;
	}

	a.black-magic::after {
		position: absolute;
		right: 0;
		bottom: -0.52rem;
		left: 0;
		height: 1px;
		background: #00b76b;
		content: '';
		opacity: 0;
		transform: scaleX(0.35);
		transition:
			opacity 180ms ease,
			transform 180ms ease;
	}

	a.black-magic:hover,
	a.black-magic:focus-visible {
		color: #f8a8df;
	}

	a.black-magic:hover::after,
	a.black-magic:focus-visible::after {
		opacity: 1;
		transform: scaleX(1);
	}
</style>
