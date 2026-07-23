<script lang="ts">
	import { gsap, SplitText } from '$lib/motion/gsap';

	let sectionEl: HTMLElement | undefined = $state();
	let textEl: HTMLParagraphElement | undefined = $state();

	$effect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			let split: SplitText | undefined;
			let tween: gsap.core.Tween | undefined;
			let cancelled = false;

			// split after fonts load so word measurement is final
			document.fonts.ready.then(() => {
				if (cancelled || !textEl || !sectionEl) return;
				split = SplitText.create(textEl, { type: 'words' });
				tween = gsap.fromTo(
					split.words,
					{ opacity: 0.14 },
					{
						opacity: 1,
						stagger: 0.05,
						ease: 'none',
						scrollTrigger: {
							trigger: sectionEl,
							start: 'top top',
							end: 'bottom bottom',
							scrub: 0.4
						}
					}
				);
			});

			return () => {
				cancelled = true;
				tween?.scrollTrigger?.kill();
				tween?.kill();
				split?.revert();
			};
		});
		return () => mm.revert();
	});
</script>

<section class="manifesto section--inverse dots" bind:this={sectionEl}>
	<div class="manifesto__sticky">
		<p class="kicker manifesto__kicker">02 / 05 — manifesto (draft, rewrite pending)</p>
		<p class="manifesto__text" bind:this={textEl}>
			jack of all trades, master of <em class="accent">none?</em> we're two people who build
			<em class="accent">fast,</em> launch often, and keep only what actually gets
			<em class="accent">used.</em>
		</p>
	</div>
</section>

<style>
	.manifesto {
		min-height: 260svh;
	}

	.manifesto__sticky {
		position: sticky;
		top: 0;
		height: 100svh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: clamp(1.5rem, 4vh, 3rem);
		padding-inline: var(--gutter);
	}

	.manifesto__kicker {
		color: var(--red);
	}

	.manifesto__text {
		font-family: var(--font-display);
		font-size: clamp(2rem, 5.6vw, 6.5rem);
		line-height: 1.04;
		letter-spacing: -0.015em;
		text-transform: lowercase;
		text-align: center;
		max-width: 20ch;
	}
</style>
