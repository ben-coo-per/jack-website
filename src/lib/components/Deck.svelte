<script lang="ts">
	import PlayingCard from "./PlayingCard.svelte";
	import { projects } from "$lib/data/projects";
	import { gsap } from "$lib/motion/gsap";

	let sectionEl: HTMLElement | undefined = $state();

	$effect(() => {
		const mm = gsap.matchMedia();
		mm.add(
			"(prefers-reduced-motion: no-preference) and (min-width: 721px)",
			() => {
				if (!sectionEl) return;
				const slots = gsap.utils.toArray<HTMLElement>(".deck__slot", sectionEl);
				const stageEl = sectionEl.querySelector(".deck__stage") as HTMLElement;
				const headEl = sectionEl.querySelector(".deck__head") as HTMLElement;
				const focusEl = sectionEl.querySelector(".deck__focus") as HTMLElement;
				const frameEl = focusEl.querySelector(".focus__frame") as HTMLElement;
				const entries = gsap.utils.toArray<HTMLElement>(
					".focus__entry",
					focusEl,
				);
				const dockLeft = focusEl.querySelector(
					".focus__dock--left",
				) as HTMLElement;
				const dockRight = focusEl.querySelector(
					".focus__dock--right",
				) as HTMLElement;
				const pips = gsap.utils.toArray<HTMLElement>(".focus__pip", focusEl);
				const listEl = sectionEl.querySelector(".deck__list") as HTMLElement;
				const mid = (slots.length - 1) / 2;

				// while the panel is up the hand sinks until its card tops sit just
				// below the frame's bottom edge — so hand and panel never overlap
				// and no z-index juggling is needed
				const dropY = () => {
					const stage = stageEl.getBoundingClientRect();
					const frame = frameEl.getBoundingClientRect();
					const cardH = slots[0].offsetHeight;
					const baseTop = stage.top + stage.height * 0.44 - cardH / 2;
					return frame.bottom + 16 - baseTop;
				};

				// the animated panel replaces the static list visually; keep the
				// list for screen readers and hide the panel from them instead
				listEl.classList.add("sr-only");
				gsap.set(focusEl, { display: "grid" });
				gsap.set(frameEl, { autoAlpha: 0 });
				gsap.set(entries, { autoAlpha: 0, y: 24 });

				// slot base center sits at (50%, 44%) of the stage — see .deck__slot
				const dockDelta = (i: number, axis: "x" | "y") => {
					const dock = (
						i % 2 === 0 ? dockLeft : dockRight
					).getBoundingClientRect();
					const stage = stageEl.getBoundingClientRect();
					const base =
						axis === "x"
							? stage.left + stage.width / 2
							: stage.top + stage.height * 0.44;
					const center =
						axis === "x"
							? dock.left + dock.width / 2
							: dock.top + dock.height / 2;
					return center - base;
				};

				// start as a slightly messy face-down pile
				gsap.set(slots, {
					rotation: (i) => (i - mid) * 2,
					y: (i) => i * -4,
					transformOrigin: "50% 240%",
				});

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: sectionEl,
						start: "top top",
						end: "+=620%",
						pin: true,
						scrub: 0.5,
						anticipatePin: 1,
						invalidateOnRefresh: true,
					},
				});

				// deal: the pile fans open around the shared pivot
				tl.to(slots, {
					rotation: (i) => (i - mid) * 10,
					y: 0,
					duration: 1,
					ease: "power2.inOut",
					stagger: 0.07,
				});

				// the panel takes the room: heading yields, hand sinks low
				tl.to(headEl, { autoAlpha: 0, y: -24, duration: 0.35 }, 1.35);
				tl.to(slots, { y: dropY, duration: 0.5, ease: "power2.inOut" }, 1.35);
				tl.to(frameEl, { autoAlpha: 1, duration: 0.35 }, 1.5);

				// one focus phase per card: leave the hand, flip up, dock, read, return
				const F = 1.9;
				const SPAN = 1.7;
				slots.forEach((slot, i) => {
					const scene = slot.querySelector(".card-scene");
					const t = F + i * SPAN;
					const r = t + 1.2;

					tl.to(
						slot,
						{
							x: () => dockDelta(i, "x"),
							y: () => dockDelta(i, "y"),
							rotation: 0,
							duration: 0.55,
							ease: "power3.inOut",
						},
						t,
					);
					tl.to(
						scene,
						{ rotationY: 180, duration: 0.55, ease: "power3.inOut" },
						t,
					);
					tl.to(entries[i], { autoAlpha: 1, y: 0, duration: 0.3 }, t + 0.3);
					tl.to(
						pips[i],
						{ opacity: 1, backgroundColor: "#d6001c", duration: 0.2 },
						t + 0.3,
					);

					tl.to(entries[i], { autoAlpha: 0, duration: 0.2 }, r + 0.1);
					tl.to(
						pips[i],
						{ opacity: 0.2, backgroundColor: "#0e0d0c", duration: 0.2 },
						r + 0.1,
					);
					tl.to(
						scene,
						{ rotationY: 0, duration: 0.5, ease: "power3.inOut" },
						r + 0.1,
					);
					tl.to(
						slot,
						{
							x: 0,
							y: dropY,
							rotation: (i - mid) * 10,
							duration: 0.55,
							ease: "power3.inOut",
						},
						r + 0.1,
					);
				});

				// closing beat: panel away, hand and heading restored
				const END = F + slots.length * SPAN;
				tl.to(frameEl, { autoAlpha: 0, duration: 0.35 }, END);
				tl.to(slots, { y: 0, duration: 0.45, ease: "power2.inOut" }, END + 0.1);
				tl.to(headEl, { autoAlpha: 1, y: 0, duration: 0.35 }, END + 0.2);

				return () => {
					tl.scrollTrigger?.kill();
					tl.kill();
					listEl.classList.remove("sr-only");
				};
			},
		);
		return () => mm.revert();
	});
</script>

<section class="deck" bind:this={sectionEl}>
	<div class="deck__head">
		<p class="kicker deck__kicker">03 / 05 — projects</p>
		<h2 class="deck__title">what's <em class="accent">next</em></h2>
	</div>

	<!-- decorative — the list below carries the project content -->
	<div class="deck__stage" aria-hidden="true">
		{#each projects as project (project.id)}
			<div class="deck__slot">
				<PlayingCard suit={project.suit} teaser={project.teaser} />
			</div>
		{/each}
	</div>

	<!-- scroll-driven focus panel; the static list below carries the same content -->
	<div class="deck__focus" aria-hidden="true">
		<div class="focus__frame">
			<div class="focus__dock focus__dock--left"></div>
			<div class="focus__dock focus__dock--right"></div>
			<div class="focus__progress">
				{#each projects as project (project.id)}
					<span class="focus__pip"></span>
				{/each}
			</div>
			{#each projects as project, i (project.id)}
				<div
					class="focus__entry {i % 2 === 0
						? 'focus__entry--right'
						: 'focus__entry--left'}"
				>
					<p class="focus__num">{project.num}</p>
					<p class="kicker focus__kicker">status — unannounced</p>
					<p class="focus__blurb">{project.blurb}</p>
				</div>
			{/each}
		</div>
	</div>

	<ul class="deck__list">
		{#each projects as project (project.id)}
			<li class="deck__list-item">
				<p class="kicker deck__list-kicker">{project.teaser} — unannounced</p>
				<p class="deck__list-blurb">{project.blurb}</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	.deck {
		position: relative;
		min-height: 100svh;
		background: var(--paper);
		color: var(--ink);
		padding-block: clamp(3rem, 8vh, 6rem) 0;
		overflow: clip;
	}

	.deck__head {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-inline: var(--gutter);
	}

	.deck__kicker {
		color: var(--red);
	}

	.deck__title {
		font-size: var(--step-xl);
	}

	/* cards always render above the focus frame — one fixed layering, no
	   per-card z-index changes during the choreography */
	.deck__stage {
		position: relative;
		height: max(56svh, 440px);
		z-index: 2;
	}

	/* static fan — rotation around a shared pivot below, like cards held in a hand.
	   GSAP overrides these with inline transforms for the deal/focus choreography. */
	.deck__slot {
		position: absolute;
		left: 50%;
		top: 44%;
		margin-left: calc(var(--card-w) / -2);
		margin-top: calc(var(--card-w) * -0.7);
		transform-origin: 50% 240%;
		perspective: 1200px;
	}
	.deck__slot:nth-child(1) {
		transform: rotate(-20deg);
	}
	.deck__slot:nth-child(2) {
		transform: rotate(-10deg);
	}
	.deck__slot:nth-child(4) {
		transform: rotate(10deg);
	}
	.deck__slot:nth-child(5) {
		transform: rotate(20deg);
	}

	/* ---- focus panel (enabled at runtime by the desktop animation) ---- */

	.deck__focus {
		position: absolute;
		inset: 0;
		display: none;
		place-items: center;
		pointer-events: none;
		z-index: 1;
	}

	.focus__frame {
		position: relative;
		width: min(940px, 88%);
		min-height: calc(var(--card-w) * 1.4 + clamp(3rem, 8vh, 5rem));
		background: var(--paper);
		border: 1px solid var(--ink);
		border-radius: clamp(10px, 1.2vw, 18px);
		box-shadow: 0 30px 80px -30px rgb(14 13 12 / 0.4);
	}

	/* invisible placeholders the travelling card docks onto */
	.focus__dock {
		position: absolute;
		top: 50%;
		translate: 0 -50%;
		width: var(--card-w);
		aspect-ratio: var(--card-ratio);
	}
	.focus__dock--left {
		left: clamp(1.5rem, 4vw, 3.5rem);
	}
	.focus__dock--right {
		right: clamp(1.5rem, 4vw, 3.5rem);
	}

	.focus__entry {
		position: absolute;
		top: 50%;
		translate: 0 -50%;
		width: min(48%, 26rem);
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.focus__entry--left {
		left: clamp(2rem, 5vw, 4.5rem);
		text-align: left;
	}
	.focus__entry--right {
		right: clamp(2rem, 5vw, 4.5rem);
		text-align: left;
	}

	.focus__progress {
		position: absolute;
		bottom: clamp(1rem, 2.5vh, 1.75rem);
		left: 50%;
		translate: -50% 0;
		display: flex;
		gap: 0.8rem;
	}

	.focus__pip {
		width: 7px;
		aspect-ratio: 1;
		rotate: 45deg;
		background: var(--ink);
		opacity: 0.2;
	}

	.focus__num {
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 4.5vw, 4rem);
		line-height: 1;
	}

	.focus__kicker {
		color: var(--red);
	}

	.focus__blurb {
		font-size: var(--step-md);
		line-height: 1.5;
		max-width: 44ch;
	}

	/* ---- static fallback list (mobile, reduced motion, no JS) ---- */

	.deck__list {
		list-style: none;
		max-width: 44rem;
		margin-inline: auto;
		padding: clamp(2rem, 5vh, 3.5rem) var(--gutter) clamp(3rem, 7vh, 5rem);
		display: flex;
		flex-direction: column;
	}

	.deck__list-item {
		border-top: 1px solid color-mix(in srgb, var(--ink) 20%, transparent);
		padding-block: clamp(1.25rem, 3vh, 2rem);
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.deck__list-kicker {
		color: var(--red);
	}

	.deck__list-blurb {
		font-size: var(--step-sm);
		line-height: 1.5;
		max-width: 52ch;
	}

	@media (max-width: 720px) {
		.deck__stage {
			height: auto;
			display: flex;
			flex-direction: column;
			align-items: center;
			padding-block: 3rem 4rem;
		}
		.deck__slot {
			position: static;
			margin: 0;
			transform-origin: center;
		}
		.deck__slot + .deck__slot {
			margin-top: calc(var(--card-w) * -0.9);
		}
		.deck__slot:nth-child(odd) {
			transform: rotate(-3deg);
		}
		.deck__slot:nth-child(even) {
			transform: rotate(3deg);
		}
	}
</style>
