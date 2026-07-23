<script lang="ts">
	import Suit from './Suit.svelte';
	import type { SuitName } from './Suit.svelte';

	interface Props {
		suit: SuitName;
		rank?: string;
		corner?: 'tl' | 'br';
		/** font-size of the rank; suit scales with it */
		size?: string;
	}

	let { suit, rank = 'J', corner = 'tl', size = 'clamp(1.5rem, 3vw, 2.75rem)' }: Props = $props();

	const isRed = $derived(suit === 'hearts' || suit === 'diamonds');
</script>

<div
	class="corner corner--{corner}"
	class:corner--red={isRed}
	style:font-size={size}
	aria-hidden="true"
>
	<span class="rank">{rank}</span>
	<Suit {suit} size="0.72em" colored={false} />
</div>

<style>
	.corner {
		position: absolute;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.06em;
		line-height: 1;
		color: var(--ink);
		user-select: none;
		pointer-events: none;
	}
	.corner--red {
		color: var(--red);
	}
	.corner--tl {
		top: var(--corner-inset, 1rem);
		left: var(--corner-inset, 1rem);
	}
	.corner--br {
		bottom: var(--corner-inset, 1rem);
		right: var(--corner-inset, 1rem);
		transform: rotate(180deg);
	}
	.rank {
		font-family: var(--font-serif);
		font-size: 1em;
	}
</style>
