<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import { useI18n } from '../i18n';
	import { createJump, type Jump } from '../jump';

	// Home page hero "Hyperjump": a cockpit flying through a tunnel (drawn in src/lib/jump.ts).
	// Click the button, or hold it until the ring is full, to jump to the next stop. With reduced motion there is no flight: one click jumps.
	const i18n = useI18n();
	const t = $derived(i18n.t.jump);
	const hero = $derived(i18n.t.hero);

	// The main message, then the three additional services (their texts come from that section).
	type Stop = { name: string; title: string; text: string; lead?: string };
	const stops: Stop[] = $derived([{ name: t.home, title: hero.title, lead: hero.headline.join(' '), text: hero.sub }, ...i18n.t.extra.slides]);
	let current = $state(0);
	const next = $derived((current + 1) % stops.length);
	const stop = $derived(stops[current]);

	let charge = $state(0); // 0 to 100: how full the ring is
	let jump: Jump | undefined;
	let ready = $state(false); // the tunnel fades in behind the text when it has been drawn

	function tunnel(canvas: HTMLCanvasElement) {
		jump = createJump(canvas, prefersReducedMotion.current, {
			charge: (percent) => (charge = percent),
			arrive: () => (current = next)
		});
		ready = true;
		return jump.destroy;
	}

	// A quick click flies to the next stop by itself. A longer press flies only while it is held.
	const CLICK = 400; // ms
	let pressedAt = 0; // 0: not pressed

	function press() {
		pressedAt = performance.now();
		jump?.hold(true);
	}
	function release() {
		if (pressedAt && performance.now() - pressedAt < CLICK) jump?.launch();
		cancel();
	}
	function cancel() {
		pressedAt = 0;
		jump?.hold(false);
	}

	function pressKey(e: KeyboardEvent) {
		if (prefersReducedMotion.current || (e.key !== ' ' && e.key !== 'Enter')) return;
		e.preventDefault();
		if (!e.repeat) press();
	}
	function click(e: MouseEvent) {
		if (prefersReducedMotion.current) jump?.arrive();
		else if (e.detail === 0) jump?.launch(); // a click without a press, for example from a screen reader
	}
</script>

<svelte:window onpointerup={release} onpointercancel={cancel} onblur={cancel} />

<section id="hero" class="hyperjump">
	<canvas {@attach tunnel} class:ready aria-hidden="true"></canvas>
	<svg class="dash" viewBox="0 0 1440 280" preserveAspectRatio="none" aria-hidden="true">
		<path class="edge" d="M0 40L330 96 430 60H1010L1110 96 1440 40V280H0z" />
		<path class="line" d="M0 40L330 96 430 60H1010L1110 96 1440 40" />
		<path class="face" d="M0 74L322 128 430 92H1010L1118 128 1440 74V280H0z" />
		<path class="slot" d="M470 74h70l-6 8h-70zM900 74h70l6 8h-70z" />
	</svg>

	<div class="copy" aria-live="polite">
		<h1 class:main={stop.lead} style:scale={1 + charge * 0.0012}>{stop.title}</h1>
		{#if stop.lead}<p class="lead">{stop.lead}</p>{/if}
		<p>{stop.text}</p>
	</div>

	<div class="panel">
		<p class="where">{t.next}<br /><b>{stops[next].name}</b></p>
		<button
			type="button"
			style:--charge="{charge}%"
			onpointerdown={(e) => e.button === 0 && press()}
			onkeydown={pressKey}
			onkeyup={release}
			onclick={click}
			oncontextmenu={(e) => e.preventDefault()}
		>
			<span>{t.hold[0]}<br />{t.hold[1]}</span>
		</button>
		<a href={i18n.contact}>{hero.secondary}</a>
	</div>
</section>

<style>
	/* The nav is transparent on the tunnel until the page is scrolled */
	:global(body:has(.hyperjump) nav[data-scrolled='false']) {
		--color-brand: light-dark(#e8202a, #fff);
		--color-disc-bg: light-dark(#ffe4e5, #fff);
		--color-disc-fg: light-dark(#e8202a, #0f1014);
		--color-line: light-dark(rgb(21 22 28 / 0.2), rgb(255 255 255 / 0.35));
		--color-tile: light-dark(#fff, #0d0e12);
		background: linear-gradient(light-dark(rgb(255 255 255 / 0.94), rgb(5 5 8 / 0.88)) 62%, transparent) border-box no-repeat;
		border-color: transparent;
		backdrop-filter: none;
		-webkit-backdrop-filter: none;
	}
	:global(body:has(.hyperjump) nav[data-scrolled='false'] a[href$='/contact']) {
		background: light-dark(var(--color-brand-field), #fff);
		color: light-dark(#fff, #0f1014);
	}

	section {
		--panel: light-dark(#fff, #07080c);
		--on-panel: light-dark(#15161c, #fff);
		--track: light-dark(#cfced0, #2b2d35); /* the empty ring around the button */
		position: relative;
		isolation: isolate;
		display: flex;
		flex-direction: column;
		min-height: 100svh;
		overflow: hidden;
		background: light-dark(#fff, #0b0c11);
		color: var(--on-panel);
	}
	canvas {
		position: absolute;
		inset: 0;
		z-index: -2;
		width: 100%;
		height: 100%;
		opacity: 0;
		transition: opacity 0.8s ease-out;
	}
	canvas.ready {
		opacity: 1;
	}

	/* The cockpit: the red line and the panel under it */
	.dash {
		position: absolute;
		inset: auto 0 0;
		z-index: -1;
		width: 100%;
		height: 31%;
	}
	.edge {
		fill: light-dark(#e3e2dd, #000);
	}
	.line {
		fill: none;
		stroke: #d31b22;
		stroke-width: 5;
	}
	.face {
		fill: var(--panel);
	}
	.slot {
		fill: var(--track);
	}

	.copy {
		margin: auto;
		padding: 72px 16px 27svh;
		text-align: center;
	}
	h1 {
		max-width: 14em;
		margin: 0 auto 20px;
		font: 700 clamp(31px, min(4.6vw, 8.2svh), 76px) / 1.04 var(--font-head);
		letter-spacing: -0.015em;
		text-wrap: balance;
	}
	h1.main {
		margin-bottom: 16px;
		font-size: clamp(38px, min(6vw, 10.5svh), 98px);
	}
	.copy p {
		max-width: 34em;
		margin: auto;
		font-size: clamp(16px, 1.4vw, 20px);
		line-height: 1.5;
		text-wrap: balance;
	}
	.copy .lead {
		margin-bottom: 12px;
		font: 700 clamp(19px, 2.1vw, 32px) / 1.25 var(--font-head);
		letter-spacing: -0.01em;
	}

	.panel {
		position: absolute;
		inset: auto 0 clamp(18px, 4svh, 40px);
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 24px;
		align-items: end;
		padding: 0 max(var(--hg), 5vw, 16px);
	}
	.where {
		margin: 0;
		font-size: 18px;
		line-height: 1.35;
	}

	button {
		position: relative;
		width: clamp(128px, min(13vw, 21svh), 176px);
		aspect-ratio: 1;
		border: 0;
		border-radius: 50%;
		background: conic-gradient(var(--on-panel) var(--charge), var(--track) 0);
		cursor: pointer;
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
		-webkit-tap-highlight-color: transparent;
	}
	button span {
		position: absolute;
		inset: 9px;
		display: grid;
		place-content: center;
		border-radius: 50%;
		background: radial-gradient(circle at 40% 25%, #ff5a5f, #d91f27 55%, #a81218);
		box-shadow: inset 0 -8px 0 #7d0c11;
		color: #fff;
		font: 800 19px / 1.1 var(--font-head);
	}
	button:active span {
		inset: 12px;
		box-shadow: inset 0 -3px 0 #7d0c11;
	}

	a {
		justify-self: end;
		display: inline-flex;
		align-items: center;
		min-height: 48px;
		padding: 0 24px;
		border-radius: 999px;
		background: var(--on-panel);
		color: var(--panel);
		font-weight: 700;
		text-decoration: none;
		white-space: nowrap;
		transition: transform 0.2s ease-out;
	}
	a:hover {
		transform: translateY(-2px);
	}

	section :focus-visible {
		outline: 3px solid var(--on-panel);
		outline-offset: 4px;
	}

	@media (max-width: 820px) {
		.dash {
			height: 36%;
		}
		.copy {
			padding-bottom: 36svh;
		}
		.panel {
			grid-template-columns: 1fr;
			justify-items: center;
			gap: 12px;
		}
		.where {
			display: none;
		}
		a {
			justify-self: center;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		canvas,
		a {
			transition: none;
		}
	}
</style>
