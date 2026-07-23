<script lang="ts">
	import CardCorner from './CardCorner.svelte';
	import Suit from './Suit.svelte';
	import { founders, type Founder } from '$lib/data/founders';
	import { gsap } from '$lib/motion/gsap';

	let sectionEl: HTMLElement | undefined = $state();

	$effect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			if (!sectionEl) return;
			const cards = gsap.utils.toArray<HTMLElement>('.jack-card', sectionEl);
			const tweens = cards.map((card, i) =>
				gsap.from(card, {
					y: 90,
					opacity: 0,
					duration: 0.9,
					delay: i * 0.12,
					ease: 'power3.out',
					scrollTrigger: { trigger: card, start: 'top 78%' }
				})
			);
			return () => {
				tweens.forEach((t) => {
					t.scrollTrigger?.kill();
					t.kill();
				});
			};
		});
		return () => mm.revert();
	});
</script>

{#snippet cardHalf(founder: Founder)}
	<div class="jack-card__half">
		<Suit suit={founder.suit} size="1.4em" />
		<p class="jack-card__name">{founder.name}</p>
		<p class="jack-card__role accent">{founder.role}</p>
		<p class="jack-card__bio">{founder.bio}</p>
	</div>
{/snippet}

<section class="about section--inverse" bind:this={sectionEl}>
	<div class="about__head">
		<p class="kicker about__kicker">04 / 05 — founders</p>
		<h2 class="about__title">the <em class="accent">two</em> of us</h2>
	</div>

	<div class="about__cards">
		{#each founders as founder (founder.suit)}
			<article class="jack-card" data-suit={founder.suit}>
				<CardCorner suit={founder.suit} corner="tl" size="clamp(1.4rem, 2.4vw, 2.2rem)" />
				<CardCorner suit={founder.suit} corner="br" size="clamp(1.4rem, 2.4vw, 2.2rem)" />
				{@render cardHalf(founder)}
				<div class="jack-card__divider" aria-hidden="true"></div>
				<div class="jack-card__mirror" aria-hidden="true">
					{@render cardHalf(founder)}
				</div>
			</article>
		{/each}
	</div>
</section>

<style>
	.about {
		padding: var(--space-section) var(--gutter);
	}

	.about__head {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: clamp(3rem, 8vh, 6rem);
	}

	.about__kicker {
		color: var(--red);
	}

	.about__title {
		font-size: var(--step-xl);
	}

	.about__cards {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: clamp(2rem, 5vw, 5rem);
	}

	/* a court card: white face, corner indices, true rotational symmetry */
	.jack-card {
		position: relative;
		width: min(400px, 86vw);
		aspect-ratio: var(--card-ratio);
		background: #fdfdfa;
		color: #0e0d0c;
		border-radius: clamp(12px, 1.6vw, 20px);
		border: 1px solid color-mix(in srgb, #0e0d0c 20%, transparent);
		box-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.5);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem);
		--corner-inset: clamp(0.9rem, 1.8vw, 1.5rem);
		--ink: #0e0d0c;
	}
	.jack-card:nth-child(odd) {
		transform: rotate(-2deg);
	}
	.jack-card:nth-child(even) {
		transform: rotate(2deg);
	}

	.jack-card__half {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.5rem;
	}

	.jack-card__mirror {
		transform: rotate(180deg);
	}

	.jack-card__divider {
		height: 1px;
		background: var(--red);
		margin-block: clamp(0.75rem, 2vh, 1.5rem);
		align-self: stretch;
	}

	.jack-card__name {
		font-family: var(--font-display);
		font-size: clamp(1.4rem, 2.6vw, 2rem);
		text-transform: lowercase;
		line-height: 1;
	}

	.jack-card__role {
		font-size: clamp(1.05rem, 1.8vw, 1.4rem);
		line-height: 1.2;
	}

	.jack-card__bio {
		font-size: var(--step-sm);
		max-width: 26ch;
		line-height: 1.45;
	}
</style>
