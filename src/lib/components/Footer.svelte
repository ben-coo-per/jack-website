<script lang="ts">
	import Suit from './Suit.svelte';
	const suits = ['clubs', 'hearts', 'spades', 'diamonds'] as const;
</script>

<footer class="footer">
	<p class="kicker footer__kicker">05 / 05 — contact</p>

	<a class="footer__mail" href="mailto:hello@jackstudio.co">hello@jackstudio.co</a>

	<div class="footer__suits" aria-hidden="true">
		{#each suits as suit (suit)}
			<Suit {suit} size="clamp(0.9rem, 1.4vw, 1.2rem)" />
		{/each}
	</div>

	<p class="footer__fine">© 2026 jack — brooklyn, ny</p>
</footer>

<style>
	.footer {
		background: var(--paper);
		color: var(--ink);
		border-top: 1px solid var(--ink);
		padding: var(--space-section) var(--gutter) clamp(2rem, 5vh, 3.5rem);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: clamp(1.5rem, 4vh, 2.5rem);
		text-align: center;
	}

	.footer__kicker {
		color: var(--red);
	}

	.footer__mail {
		font-family: var(--font-display);
		font-size: var(--step-lg);
		text-transform: lowercase;
		letter-spacing: -0.02em;
		line-height: 1;
		text-decoration: none;
		background-image: linear-gradient(var(--red), var(--red));
		background-repeat: no-repeat;
		background-position: left 96%;
		background-size: 0% 0.08em;
		transition: background-size 0.45s cubic-bezier(0.22, 1, 0.36, 1);
		word-break: break-all;
	}
	.footer__mail:hover,
	.footer__mail:focus-visible {
		background-size: 100% 0.08em;
	}

	.footer__suits {
		display: flex;
		gap: 1.25rem;
	}

	.footer__fine {
		font-size: var(--step-xs);
		letter-spacing: 0.08em;
		opacity: 0.65;
	}
</style>
