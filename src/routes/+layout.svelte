<script lang="ts">
	import '@fontsource/archivo-black';
	import '@fontsource/archivo/400.css';
	import '@fontsource/archivo/600.css';
	import '@fontsource/instrument-serif';
	import '@fontsource/instrument-serif/400-italic.css';
	import '$lib/styles/tokens.css';
	import '$lib/styles/base.css';
	import '$lib/styles/utilities.css';
	import favicon from '$lib/assets/favicon.svg';
	import { initLenis } from '$lib/motion/scroll';
	import { ScrollTrigger } from '$lib/motion/gsap';

	let { children } = $props();

	$effect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const destroy = initLenis();
		// section heights settle once the display fonts swap in
		document.fonts.ready.then(() => ScrollTrigger.refresh());
		return destroy;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#fdfdfa" />
</svelte:head>

{@render children()}
