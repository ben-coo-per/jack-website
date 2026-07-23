<script lang="ts">
	import CardCorner from "./CardCorner.svelte";
	import Suit from "./Suit.svelte";
	import { gsap, SplitText } from "$lib/motion/gsap";

	let sectionEl: HTMLElement | undefined = $state();

	$effect(() => {
		const mm = gsap.matchMedia();
		mm.add("(prefers-reduced-motion: no-preference)", () => {
			if (!sectionEl) return;
			const wordmark = sectionEl.querySelector(".hero__wordmark");
			const center = sectionEl.querySelector(".hero__center");
			const chrome = sectionEl.querySelectorAll(
				".corner, .hero__kicker, .hero__tag, .hero__cue",
			);
			const club = sectionEl.querySelector(".hero__club");

			let split: SplitText | undefined;
			let intro: gsap.core.Timeline | undefined;
			let cancelled = false;

			document.fonts.ready.then(() => {
				if (cancelled || !wordmark) return;
				split = SplitText.create(wordmark, { type: "chars" });
				intro = gsap
					.timeline({ defaults: { ease: "power4.out" } })
					.from(split.chars, {
						yPercent: 55,
						opacity: 0,
						duration: 1.1,
						stagger: 0.055,
					})
					.from(
						chrome,
						{ opacity: 0, y: 14, duration: 0.7, stagger: 0.08 },
						"-=0.55",
					)
					.from(club, { opacity: 0, duration: 0.9, ease: "none" }, "-=0.5");
			});

			// slight parallax as the hero scrolls away
			const exit = gsap.to(center, {
				yPercent: -18,
				opacity: 0.35,
				ease: "none",
				scrollTrigger: {
					trigger: sectionEl,
					start: "top top",
					end: "bottom top",
					scrub: true,
				},
			});

			return () => {
				cancelled = true;
				intro?.kill();
				split?.revert();
				exit.scrollTrigger?.kill();
				exit.kill();
			};
		});
		return () => mm.revert();
	});
</script>

<section class="hero" bind:this={sectionEl}>
	<div class="hero__frame">
		<CardCorner
			suit="clubs"
			corner="tl"
			size="clamp(1.75rem, 3.5vw, 3.25rem)"
		/>
		<CardCorner
			suit="clubs"
			corner="br"
			size="clamp(1.75rem, 3.5vw, 3.25rem)"
		/>

		<p class="kicker hero__kicker">brooklyn, ny — est. 2026</p>

		<div class="hero__center">
			<span class="hero__club" aria-hidden="true">
				<Suit suit="clubs" size="max(1.5rem, calc(var(--step-mega) * 0.17))" />
			</span>
			<h1 class="hero__wordmark">jack</h1>
			<p class="hero__tag">of <em class="accent">all</em> trades</p>
		</div>

		<div class="hero__cue" aria-hidden="true">
			<span class="kicker">01 / 05</span>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		height: 100svh;
		background: var(--paper);
		color: var(--ink);
		padding: var(--frame-inset);
	}

	/* the whole viewport reads as one card face */
	.hero__frame {
		position: relative;
		height: 100%;
		border: 1px solid var(--ink);
		border-radius: clamp(10px, 1.5vw, 22px);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		--corner-inset: clamp(1rem, 2.5vw, 2.25rem);
	}
	/* inner hairline, like a printed card border */
	.hero__frame::before {
		content: "";
		position: absolute;
		inset: clamp(5px, 0.8vw, 10px);
		border: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
		border-radius: clamp(7px, 1.1vw, 16px);
		pointer-events: none;
	}

	.hero__kicker {
		position: absolute;
		top: clamp(1.25rem, 3vw, 2.5rem);
		left: 50%;
		translate: -50% 0;
		white-space: nowrap;
	}

	.hero__center {
		position: relative;
		text-align: center;
	}

	/* the club perches above the arm of the k */
	.hero__club {
		position: absolute;
		top: calc(var(--step-mega) * -0.012);
		right: calc(var(--step-mega) * 0.004);
		display: inline-grid;
		place-items: center;
		animation: spin 6s linear infinite;
	}

	.hero__wordmark {
		font-size: var(--step-mega);
		line-height: 0.85;
		letter-spacing: -0.03em;
	}

	.hero__tag {
		margin-top: clamp(0.5rem, 2vh, 1.5rem);
		font-family: var(--font-display);
		font-size: clamp(1rem, 2.6vw, 2.25rem);
		text-transform: lowercase;
		letter-spacing: -0.01em;
	}

	.hero__cue {
		position: absolute;
		bottom: clamp(1.25rem, 3vw, 2.5rem);
		left: 50%;
		translate: -50% 0;
		display: flex;
		align-items: center;
		gap: 0.6em;
	}
	@keyframes spin {
		to {
			rotate: 360deg;
		}
	}

	@media (max-width: 720px) {
		.hero__kicker {
			white-space: normal;
			text-align: center;
			width: 80%;
		}
	}
</style>
