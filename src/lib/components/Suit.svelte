<script lang="ts">
	export type SuitName = 'spades' | 'hearts' | 'diamonds' | 'clubs';

	interface Props {
		suit: SuitName;
		/** any CSS size; the glyph is square */
		size?: string;
		/** when true, hearts/diamonds are red and spades/clubs ink; otherwise currentColor */
		colored?: boolean;
	}

	let { suit, size = '1em', colored = true }: Props = $props();

	const paths: Record<SuitName, string> = {
		spades:
			'M12 1.6C9.2 6.8 4 9.4 4 13.5c0 2.5 2 4.4 4.4 4.4 1.1 0 2.1-.4 2.9-1.1-.3 1.9-1.1 3.6-2.5 4.8v.8h6.4v-.8c-1.4-1.2-2.2-2.9-2.5-4.8.8.7 1.8 1.1 2.9 1.1 2.4 0 4.4-1.9 4.4-4.4 0-4.1-5.2-6.7-8-11.9Z',
		hearts:
			'M12 21.2C10.4 19.6 3 14.6 3 8.9 3 5.7 5.4 3.4 8 3.4c1.7 0 3.2 1 4 2.4.8-1.4 2.3-2.4 4-2.4 2.6 0 5 2.3 5 5.5 0 5.7-7.4 10.7-9 12.3Z',
		diamonds: 'M12 1.8 18.6 12 12 22.2 5.4 12Z',
		clubs:
			'M12 1.8a4.1 4.1 0 0 0-4.1 4.1c0 .5.1 1 .3 1.5a4.1 4.1 0 1 0 2.6 7.2c-.2 2.1-1 4-2.4 5.4v.8h7.2v-.8c-1.4-1.4-2.2-3.3-2.4-5.4a4.1 4.1 0 1 0 2.6-7.2c.2-.5.3-1 .3-1.5A4.1 4.1 0 0 0 12 1.8Z'
	};

	const isRed = $derived(suit === 'hearts' || suit === 'diamonds');
</script>

<svg
	class="suit"
	class:red={colored && isRed}
	class:black={colored && !isRed}
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="currentColor"
	aria-hidden="true"
	focusable="false"
>
	<path d={paths[suit]} />
</svg>

<style>
	.suit {
		display: inline-block;
		vertical-align: -0.12em;
		flex: none;
	}
	.red {
		color: var(--red);
	}
	.black {
		color: var(--ink);
	}
</style>
