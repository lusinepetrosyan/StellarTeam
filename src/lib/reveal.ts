import { prefersReducedMotion } from 'svelte/motion';

// Soft motion for the direct children of an element: each one appears once, when it scrolls into view.
// Children that come into view together follow one another. Use: <div {@attach reveal('deal')}>
// Without JavaScript, or with reduced motion, everything is simply visible.

const LOOKS = {
	/** like playing cards being dealt */
	deal: { from: { opacity: 0, translate: '0 70px', rotate: '-5deg' }, duration: 800, step: 110 },
	/** smaller and calmer */
	rise: { from: { opacity: 0, translate: '0 28px' }, duration: 700, step: 90 }
};

export const reveal = (look: keyof typeof LOOKS) => (parent: HTMLElement) => {
	if (prefersReducedMotion.current) return;
	const { from, duration, step } = LOOKS[look];
	const waiting = new Map<Element, Animation>();

	const observer = new IntersectionObserver(
		(entries) => {
			let order = 0;
			for (const { target, isIntersecting } of entries) {
				if (!isIntersecting) continue;
				const animation = waiting.get(target)!;
				animation.effect!.updateTiming({ delay: order++ * step });
				animation.play();
				waiting.delete(target);
				observer.unobserve(target);
			}
		},
		{ threshold: 0.15 }
	);

	for (const child of parent.children) {
		// Decoration (svg) stays still, and so does what the visitor already sees.
		if (!(child instanceof HTMLElement) || child.getBoundingClientRect().top < innerHeight) continue;
		// Paused on its first frame, so the child is hidden until it plays. Afterwards the normal styles apply again.
		const animation = child.animate([from, {}], { duration, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' });
		animation.pause();
		waiting.set(child, animation);
		observer.observe(child);
	}

	return () => {
		observer.disconnect();
		for (const animation of waiting.values()) animation.cancel();
	};
};
