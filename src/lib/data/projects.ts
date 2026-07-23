import type { SuitName } from '$lib/components/Suit.svelte';

export interface ComingSoonCard {
	id: string;
	suit: SuitName;
	/** serial shown on the flipped face */
	teaser: string;
	/** three-digit index used in the focus panel */
	num: string;
	/** 2–3 sentence preview shown while the card is focused */
	blurb: string;
}

export const projects: ComingSoonCard[] = [
	{
		id: 'one',
		suit: 'clubs',
		teaser: 'no. 001',
		num: '001',
		blurb:
			'A utility we keep wishing existed. What it is, who it is for, and why it matters — the full story lands here when it is ready.'
	},
	{
		id: 'two',
		suit: 'hearts',
		teaser: 'no. 002',
		num: '002',
		blurb:
			'Something small with sharp edges. Placeholder copy for now — two or three sentences on the what and the why.'
	},
	{
		id: 'three',
		suit: 'spades',
		teaser: 'no. 003',
		num: '003',
		blurb:
			'The biggest swing of the five. Scope, audience, and reason to exist go here once the shape firms up.'
	},
	{
		id: 'four',
		suit: 'diamonds',
		teaser: 'no. 004',
		num: '004',
		blurb:
			'A weekend experiment that would not leave us alone. Notes on the build and who it serves will fill this space.'
	},
	{
		id: 'five',
		suit: 'clubs',
		teaser: 'no. 005',
		num: '005',
		blurb:
			'Still face down on purpose. When it is ready, this becomes two or three sentences about what it does and for whom.'
	}
];
