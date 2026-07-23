import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

/** Wire Lenis into GSAP's ticker so ScrollTrigger and smooth scroll share one loop. */
export function initLenis() {
	const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
	lenis.on('scroll', ScrollTrigger.update);

	const tick = (time: number) => lenis.raf(time * 1000);
	gsap.ticker.add(tick);
	gsap.ticker.lagSmoothing(0);

	return () => {
		gsap.ticker.remove(tick);
		lenis.destroy();
	};
}
