<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import Manifesto from '$lib/components/Manifesto.svelte';
	import Deck from '$lib/components/Deck.svelte';
	import About from '$lib/components/About.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>jack — a product studio of all trades</title>
	<meta
		name="description"
		content="jack is a two-person product studio in Brooklyn, NY. Many projects, built fast — only what actually gets used survives."
	/>
</svelte:head>

<Hero />
<Manifesto />
<Deck />
<About />
<Footer />
