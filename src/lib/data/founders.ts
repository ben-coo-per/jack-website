import type { SuitName } from "$lib/components/Suit.svelte";

export interface Founder {
	name: string;
	suit: Extract<SuitName, "hearts" | "clubs">;
	role: string;
	bio: string;
}

export const founders: Founder[] = [
	{
		name: "Brett",
		suit: "clubs",
		role: "builds, tests, ships",
		bio: "Fill this in, or Maybe an illustration instead",
	},
	{
		name: "Ben",
		suit: "hearts",
		role: "builds, breaks, fixes",
		bio: "Fill this in, or Maybe an illustration instead",
	},
];
