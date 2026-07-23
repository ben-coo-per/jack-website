<script lang="ts">
	import Suit from "./Suit.svelte";
	import type { SuitName } from "./Suit.svelte";
	import CardCorner from "./CardCorner.svelte";

	interface Props {
		suit: SuitName;
		teaser: string;
	}

	let { suit, teaser }: Props = $props();
</script>

<div class="card-scene">
	<div class="card">
		<!-- back: identical across the deck, like a real one -->
		<div class="face face--back">
			<div class="back__lattice dots"></div>
			<div class="back__badge">
				<span class="back__j">j</span>
			</div>
		</div>

		<!-- front: revealed by the scroll choreography -->
		<div class="face face--front">
			<CardCorner
				{suit}
				rank="?"
				size="clamp(1.1rem, 1.8vw, 1.6rem)"
				corner="tl"
			/>
			<CardCorner
				{suit}
				rank="?"
				size="clamp(1.1rem, 1.8vw, 1.6rem)"
				corner="br"
			/>
			<Suit {suit} size="clamp(2.5rem, 5vw, 4rem)" />
			<p class="front__teaser">{teaser}</p>
			<p class="front__soon kicker">coming soon</p>
		</div>
	</div>
</div>

<style>
	.card-scene {
		perspective: 1200px;
		/* the deck focus choreography rotates the scene itself in 3D */
		transform-style: preserve-3d;
		width: var(--card-w);
	}

	.card {
		position: relative;
		width: 100%;
		aspect-ratio: var(--card-ratio);
		transform-style: preserve-3d;
		border-radius: var(--card-radius);
	}

	.face {
		position: absolute;
		inset: 0;
		border-radius: var(--card-radius);
		background: #fdfdfa;
		border: 1px solid color-mix(in srgb, #0e0d0c 18%, transparent);
		box-shadow:
			0 1px 2px rgb(14 13 12 / 0.12),
			0 12px 32px -12px rgb(14 13 12 / 0.35);
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
		transform: translateZ(0);
		overflow: hidden;
	}

	.face--front {
		transform: rotateY(180deg) translateZ(0);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.9em;
		--corner-inset: calc(var(--card-w) * 0.055);
		color: #0e0d0c;
	}

	/* card back: red dot lattice inside a red frame, j badge center */
	.face--back {
		padding: calc(var(--card-w) * 0.07);
	}
	.back__lattice {
		position: absolute;
		inset: calc(var(--card-w) * 0.07);
		border: 2px solid var(--red);
		border-radius: calc(var(--card-radius) * 0.55);
		--dot-color: color-mix(in srgb, var(--red) 55%, transparent);
		--dot-gap: calc(var(--card-w) * 0.085);
		--dot-size: calc(var(--card-w) * 0.011);
		background-color: #fdfdfa;
	}
	.back__badge {
		position: absolute;
		top: 50%;
		left: 50%;
		translate: -50% -50%;
		width: calc(var(--card-w) * 0.34);
		aspect-ratio: 1;
		rotate: 45deg;
		background: #fdfdfa;
		border: 2px solid var(--red);
		display: grid;
		place-items: center;
	}
	.back__j {
		rotate: -45deg;
		font-family: var(--font-serif);
		font-style: italic;
		font-size: calc(var(--card-w) * 0.19);
		line-height: 1;
		color: var(--red);
	}

	.front__teaser {
		font-family: var(--font-serif);
		font-style: italic;
		font-size: clamp(1rem, 1.6vw, 1.3rem);
		color: #0e0d0c;
	}
	.front__soon {
		color: var(--red);
	}
</style>
