<script lang="ts">
	import { onMount } from 'svelte';
	import { useI18n } from '../i18n';
	import { LOGOS } from '../logos';

	// TEST ONLY: /hero/1 … /hero/10 show the hero in ten alternative designs (0 = the real one). Styles at the end of this file.
	let { variant = 0 }: { variant?: number } = $props();
	const PROOF = new Set([1, 3, 5, 6, 9]); // these show the tech-stack logos instead of the six areas
	const FLOOR = new Set([1, 4, 5, 9]); // these get a soft floor shadow under the star

	const i18n = useI18n();
	const t = $derived(i18n.t.hero);

	// Where the star sits in the 960x540 art box (from the exported hero). Its base is on the horizon line, y = 357.
	const STAR = { x: 440, y: 48, s: 1.05 };
	// Wedge clip id + the offset each piece flies in from.
	const PIECES = [
		['w1', 0, -320],
		['w2', 304, -99],
		['w3', 188, 259],
		['w4', -188, 259],
		['w5', -304, -99]
	] as const;
	const NS = 'http://www.w3.org/2000/svg';

	let disc: SVGGElement;
	let streak: SVGGElement;

	const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	function el(name: string, attrs: Record<string, string | number> = {}) {
		const e = document.createElementNS(NS, name);
		for (const k in attrs) e.setAttribute(k, String(attrs[k]));
		return e;
	}

	// The "network" inside the star: random points joined by short lines, slowly rotating, with pulses travelling along them.
	// Built on mount (not in the template) because it uses Math.random, which must not differ between server and client.
	function buildDisc(g: SVGGElement) {
		const cx = 170, cy = 165, R = 165, N = 150;
		const pts: { x: number; y: number; hot: boolean }[] = [];
		const edges: [number, number][] = [];
		for (let i = 0; i < N; i++) {
			const a = Math.random() * Math.PI * 2;
			const r = Math.sqrt(Math.random()) * R;
			pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, hot: Math.random() < 0.2 });
		}
		for (let p = 0; p < N; p++)
			for (let q = p + 1; q < N; q++) {
				const dx = pts[p].x - pts[q].x, dy = pts[p].y - pts[q].y;
				if (dx * dx + dy * dy < 1600) edges.push([p, q]);
			}
		const lines = el('g', { fill: 'none' });
		for (const [a, b] of edges) lines.appendChild(el('line', { x1: pts[a].x, y1: pts[a].y, x2: pts[b].x, y2: pts[b].y }));
		const dots = el('g');
		for (const pt of pts) dots.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: pt.hot ? 2.6 : 1.6, class: pt.hot ? 'hot' : '' }));
		const pulses = el('g');
		g.append(lines, dots, pulses);
		return { g, pts, edges, pulses, live: [] as { e: [number, number]; t: number; v: number; c: Element }[], angle: Math.random() * 360 };
	}

	// The streak (the long tail of the mark) gets a flatter line pattern.
	function buildStreak(g: SVGGElement) {
		const pts: { x: number; y: number }[] = [];
		for (let x = 205; x <= 462; x += 11) {
			// top and bottom edge of the wedge at this x
			const top = 133 - ((x - 202) * 21) / 274;
			const bot = 154 - ((x - 188) * 42) / 288;
			pts.push({ x: x + (Math.random() - 0.5) * 8, y: top + 1 + Math.random() * Math.max(1, bot - top - 2) });
		}
		const lines = el('g', { fill: 'none' });
		for (let i = 0; i < pts.length - 1; i++) {
			lines.appendChild(el('line', { x1: pts[i].x, y1: pts[i].y, x2: pts[i + 1].x, y2: pts[i + 1].y }));
			if (i < pts.length - 2 && Math.random() < 0.6)
				lines.appendChild(el('line', { x1: pts[i].x, y1: pts[i].y, x2: pts[i + 2].x, y2: pts[i + 2].y }));
		}
		const dots = el('g');
		for (const p of pts) dots.appendChild(el('circle', { cx: p.x, cy: p.y, r: 1.4 }));
		g.append(lines, dots);
	}

	onMount(() => {
		const net = buildDisc(disc);
		disc.setAttribute('transform', `rotate(${net.angle} 170 165)`);
		buildStreak(streak);

		let frame = 0;
		let running = true;
		let raf = 0;
		function step() {
			net.angle += 0.1;
			net.g.setAttribute('transform', `rotate(${net.angle.toFixed(2)} 170 165)`);
			// Start a new pulse along a random line every 10 frames (max 16 at once).
			if (frame % 10 === 0 && net.live.length < 16) {
				const e = net.edges[Math.floor(Math.random() * net.edges.length)];
				const c = el('circle', { r: 2.4, class: 'pulse' });
				net.pulses.appendChild(c);
				net.live.push({ e, t: 0, v: 0.02 + Math.random() * 0.03, c });
			}
			for (let i = net.live.length - 1; i >= 0; i--) {
				const pu = net.live[i];
				const A = net.pts[pu.e[0]], B = net.pts[pu.e[1]];
				pu.t += pu.v;
				if (pu.t >= 1) {
					net.pulses.removeChild(pu.c);
					net.live.splice(i, 1);
					continue;
				}
				pu.c.setAttribute('cx', String(A.x + (B.x - A.x) * pu.t));
				pu.c.setAttribute('cy', String(A.y + (B.y - A.y) * pu.t));
				pu.c.setAttribute('opacity', (1 - Math.abs(pu.t - 0.5) * 1.6).toFixed(2));
			}
		}
		function loop() {
			if (!running) return;
			frame++;
			if (!reduceMotion()) step();
			raf = requestAnimationFrame(loop);
		}
		loop();

		// Pause when the tab is hidden.
		function onVisibility() {
			running = !document.hidden;
			if (running) loop();
		}
		document.addEventListener('visibilitychange', onVisibility);
		return () => {
			running = false;
			cancelAnimationFrame(raf);
			document.removeEventListener('visibilitychange', onVisibility);
		};
	});
</script>

<!--
	Layout notes
	--ah : height of the star artwork. The artwork is a 16:9 picture: it is as wide as the screen on tall/narrow screens,
	       and as tall as the screen on wide/short screens (then it sits on the right). On phones it fills the hero.
	--s  : (portrait/square screens, the 'stack' layout) the design unit there: the smaller of 1% of the width and 0.45% of the height,
	       so everything always fits the screen height. --ox centers that column; --ex is the spare height, shared out between
	       the gaps; --hzs is the horizon height and --cps where the text starts; --k is the size of one star unit.
	--u  : the design unit (1% of the design width). Text and spacing use it so they scale with the artwork
	       but never grow past what the screen height can hold.
-->
<section
	id="hero"
	data-v={variant || undefined}
	class="@container relative h-[min(100svh,calc(min(56.25svw,720px)+3rem))] min-h-[320px] overflow-hidden px-[max(0px,var(--hg))] stack:flex stack:h-auto stack:min-h-svh stack:flex-col bg-[radial-gradient(70%_60%_at_62%_62%,var(--color-hero-2)_0%,var(--color-hero)_65%)] text-fg [--ah:min(100%,56.25cqw)] [--u:min(1cqw,1.778svh,16px)] [--s:min(1cqw,0.45svh)] [--k:calc(var(--s)*0.195)] [--px:calc(min(1cqw,16px)*5)] [--ox:calc((100cqw_-_var(--s)*100)/2)] [--ex:max(0px,calc(100svh_-_var(--s)*200))] [--hzs:max(calc(var(--s)*69_+_var(--ex)*0.25),calc(var(--k)*272.25_+_78px))] [--cps:calc(var(--hzs)_+_var(--s)*6_+_var(--ex)*0.15)]"
>
	{#if variant === 1 || variant === 9}
		<svg class="ribbons" viewBox="0 0 1400 850" preserveAspectRatio="none" aria-hidden="true"><path d="M700 900C1000 650 1250 700 1500 300" /><path d="M500 950C900 600 1200 750 1550 450" /><path d="M-100 700C300 450 500 650 1000 250" /></svg>
	{:else if variant === 3}
		<div class="panel" aria-hidden="true"></div>
	{:else if variant === 4}
		<div class="spot" aria-hidden="true"></div>
	{:else if variant === 7}
		<div class="rings" aria-hidden="true"><i></i><i></i><i></i></div>
	{:else if variant === 10}
		<div class="band" aria-hidden="true"></div>
	{/if}
	<!-- Red haze below the horizon, running the full width and down to the bottom of the hero -->
	<div
		aria-hidden="true"
		class="haze absolute inset-x-0 bottom-0 top-[calc((100%-var(--ah))/2+0.4378*var(--ah))] stack:top-[calc(var(--hzs)_-_var(--s)*30)] bg-[radial-gradient(ellipse_75%_75%_at_55%_100%,#E8202A,rgb(232_32_42/0))] stack:bg-[radial-gradient(ellipse_90%_100%_at_55%_100%,#E8202A,rgb(232_32_42/0))] opacity-(--haze-op)"
	></div>
	<!-- Horizon line -->
	<div
		aria-hidden="true"
		class="hz absolute inset-x-0 top-[calc((100%-var(--ah))/2+0.6044*var(--ah))] stack:top-(--hzs) h-[1.2px] bg-[linear-gradient(90deg,rgb(255_107_112/0)_40%,#ff6b70_52%,#ff6b70_84%,rgb(255_107_112/0)_97%)] opacity-(--horizon-op) stack:bg-[linear-gradient(90deg,rgb(255_107_112/0)_2%,#ff6b70_20%,#ff6b70_80%,rgb(255_107_112/0)_98%)]"
	></div>

	<!-- The star: five pieces fly in and flash once, then the finished star stays (only the network inside keeps moving) -->
	<div
		class="art absolute top-[calc((100%-var(--ah))/2)] right-[max(0px,var(--hg))] aspect-video h-(--ah) stack:inset-0 stack:aspect-auto stack:h-auto"
	>
		{#if variant === 8}
			<div class="card" aria-hidden="true"><b>A</b><b class="r">A</b></div>
		{/if}
		<div class="inner absolute inset-0">
			<svg
				viewBox="0 0 960 540"
				preserveAspectRatio={variant === 8 ? 'xMidYMid meet' : 'xMidYMid slice'}
				role="img"
				aria-label={t.starLabel}
				class="absolute inset-0 size-full overflow-visible stack:inset-auto stack:top-[calc(var(--hzs)_-_357*var(--k))] stack:left-[calc(var(--px)_+_2.5cqw_-_475.7*var(--k))] stack:h-[calc(540*var(--k))] stack:w-[calc(960*var(--k))]"
			>
				<g transform="translate({STAR.x} {STAR.y}) scale({STAR.s})" class="[transform:translate(440px,17.4px)_scale(1.05)] stack:[transform:translate(440px,48px)_scale(1.05)]">
					<!-- reflection below the horizon: a mirrored, fading copy of the star, fades in with the finished star -->
					<!-- (the outer group holds the strength, the inner one the fade-in: the fade-in animation would otherwise override the opacity) -->
					<g class="refl opacity-(--refl-op)">
						<g class="animate-whole motion-reduce:animate-none">
							<use href="#stellar-mark" fill="url(#reflect)" transform="translate(0 588) scale(1 -1)" />
						</g>
					</g>
					<g class="star-glow">
						{#each PIECES as [clip, dx, dy], k (clip)}
							<g class="animate-collect motion-reduce:animate-none" style="--dx: {dx}px; --dy: {dy}px; animation-delay: {k * 0.14}s">
								<g clip-path="url(#{clip})"><use href="#stellar-mark" fill="url(#juice)" /></g>
							</g>
						{/each}
					</g>
					<!-- the complete star (solid + network + gloss): fades in once, after all five pieces have met, and stays -->
					<g class="animate-whole motion-reduce:animate-none">
						{#if FLOOR.has(variant)}
							<ellipse cx="200" cy="298" rx="165" ry="16" fill="#000" opacity=".28" filter="url(#soft-shadow)" />
						{/if}
						{#if variant === 5}
							{#each [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1] as i (i)}
								<use href="#stellar-mark" fill="#9b0f17" transform="translate({i * 1.1} {i * 1.3})" />
							{/each}
						{/if}
						<use href="#stellar-mark" fill="url(#juice)" />
						<g clip-path="url(#mark-clip)">
							<g
								bind:this={disc}
								class="net [&_circle]:fill-white/70 [&_circle.hot]:fill-white [&_circle.pulse]:fill-white [&_line]:stroke-white/25 [&_line]:[stroke-width:.8]"
							></g>
							<g
								bind:this={streak}
								class="net [&_circle]:fill-white/70 [&_line]:stroke-white/25 [&_line]:[stroke-width:.8]"
							></g>
							<ellipse cx="130" cy="90" rx="115" ry="55" fill="url(#gloss)" opacity=".45" />
						</g>
					</g>
					<!-- thin light border around the star -->
					<use href="#stellar-mark" fill="none" stroke-width="1.4" stroke-linejoin="miter" stroke-miterlimit="24" opacity=".55" class="rim animate-rim stroke-rim motion-reduce:animate-none" />
					<circle
						cx="170"
						cy="165"
						r="90"
						fill="url(#flash-grad)"
						class="animate-flash origin-center opacity-0 [transform-box:fill-box] motion-reduce:animate-none"
					/>
				</g>
			</svg>
		</div>
	</div>

	<!-- Copy: one block (headline, text, buttons) centred on the left; the horizon line shows only behind the star, fading out at both ends. On phones all of it sits below the line, which fades out at both ends there too. -->
	<div
		class="copy absolute top-1/2 left-[max(var(--hg),4cqw,env(safe-area-inset-left))] z-[3] grid w-[calc(var(--u)*52)] -translate-y-[54%] gap-[calc(var(--u)*1.6)] short:w-[calc(var(--u)*80)] stack:relative stack:top-auto stack:left-auto stack:translate-y-0 stack:ml-(--px) stack:mt-(--cps) stack:w-[calc(100cqw_-_var(--px)*2)] stack:gap-[calc(var(--s)*3)]"
	>
		{#if variant === 7}<small class="kick">{t.slogan}</small>{/if}
		<h1
			class="m-0 short:max-w-[calc(var(--u)*46)] font-head text-[length:calc(var(--u)*4.6)] leading-[1.02] font-bold tracking-[-0.015em] [text-shadow:0_0_20px_var(--color-hero),0_0_6px_var(--color-hero)] text-balance stack:text-[length:min(max(calc(var(--s)*9.3),min(9cqw,2.4rem)),8.9cqw)]"
		>
			{#each t.headline as line, k (k)}{#if k}{' '}{/if}<span class="block">{line}</span>{/each}
		</h1>
		<p class="sub mt-[calc(var(--u)*2.6)] max-w-[40ch] text-[length:max(18px,calc(var(--u)*1.85))] leading-normal text-fg-muted [text-shadow:0_0_20px_var(--color-hero),0_0_6px_var(--color-hero)] short:max-w-none short:text-[length:16px] stack:mt-0 stack:max-w-none stack:text-fg stack:text-[length:min(max(17px,calc(var(--s)*5.1)),24px)]">
			{t.sub}
		</p>
		<div class="flex flex-wrap gap-[calc(var(--u)*1)] stack:mt-[calc(var(--s)*5)] stack:flex-nowrap stack:gap-[calc(var(--s)*2)]">
			<a
				href={i18n.link('services')}
				class="b1 inline-flex min-h-11 items-center gap-[calc(var(--u)*0.6)] rounded-full bg-brand-field px-[calc(var(--u)*1.9)] py-[calc(var(--u)*1)] font-body text-[length:max(15px,calc(var(--u)*1.25))] font-semibold whitespace-nowrap text-white no-underline stack:grow stack:justify-center stack:gap-2 stack:px-[max(8px,calc(var(--s)*2.6))] stack:py-[calc(var(--s)*2.4)] stack:min-w-0 stack:text-[length:clamp(11px,3.8cqw,16px)]"
			>
				{t.primary}
				<svg class="size-4 stack:hidden" aria-hidden="true"><use href="#i-arrow" /></svg>
			</a>
			<a
				href={i18n.contact}
				class="b2 inline-flex min-h-11 items-center rounded-full border border-line bg-tile px-[calc(var(--u)*1.9)] py-[calc(var(--u)*1)] font-body text-[length:max(15px,calc(var(--u)*1.25))] font-semibold whitespace-nowrap text-ink no-underline stack:grow stack:justify-center stack:px-[max(8px,calc(var(--s)*2.6))] stack:py-[calc(var(--s)*2.4)] stack:min-w-0 stack:text-[length:clamp(11px,3.8cqw,16px)]"
			>
				{t.secondary}
			</a>
		</div>
	</div>

	<!-- Service areas along the bottom, under a thin divider. On phones they become a small labelled group of tags that fills the lower part of the screen. -->
	<div
		class="strip absolute inset-x-[max(var(--hg),4cqw)] bottom-[calc(var(--u)*2.2)] z-[3] flex justify-between border-t border-line pt-[calc(var(--u)*1.5)] font-head text-[length:max(13px,calc(var(--u)*1.15))] font-semibold text-fg short:hidden stack:border-0 stack:@container stack:relative stack:inset-auto stack:ml-(--px) stack:mt-auto stack:w-[calc(100cqw_-_var(--px)*2)] stack:pt-[calc(var(--s)*4)] stack:pb-[calc(var(--s)*3)] stack:grid stack:grid-cols-3 stack:gap-[6px] stack:max-[340px]:grid-cols-2"
	>
		{#if PROOF.has(variant)}
			<span class="proof-label stack:col-span-3 stack:text-center font-body text-[length:max(11px,calc(var(--u)*0.8))] font-bold tracking-[0.16em] uppercase opacity-80">{i18n.t.stack.title}</span>
			{#each LOGOS.slice(0, 6) as [name, file] (file)}
				<img src="/logos/{file}.png" alt={name} class="logo-mono h-[calc(var(--u)*2.6)] w-auto max-w-[calc(var(--u)*9)] object-contain stack:h-[calc(var(--s)*7)] stack:justify-self-center" />
			{/each}
		{:else}
			<p class="m-0 hidden w-full text-center text-[length:max(11px,min(3.4cqw,14px))] font-bold tracking-[0.12em] uppercase stack:col-span-3 stack:mb-1 stack:block">{t.areasTitle}</p>
			{#each t.areas as area (area)}
				<span class="stack:flex stack:min-h-[calc(var(--s)*10)] stack:items-center stack:justify-center stack:rounded-xl stack:border stack:border-line stack:px-1 stack:py-1.5 stack:text-center stack:leading-tight stack:whitespace-nowrap stack:text-[length:max(11px,min(3.3cqw,15px))]">{area}</span>
			{/each}
		{/if}
	</div>
</section>

<style>
	/* ---- TEST ONLY: the ten hero variants (/hero/1 … /hero/10). Nothing below applies to the real hero (no data-v). ---- */
	section[data-v] { --color-hero: transparent; --color-hero-2: transparent; }
	section[data-v] .hz { opacity: 0; }
	section[data-v]:not([data-v='2']):not([data-v='4']):not([data-v='7']) .haze { opacity: 0; }
	section[data-v]:not([data-v='2']):not([data-v='7']) .refl { opacity: 0; }
	section[data-v] .strip { align-items: center; }
	section[data-v] .strip:has(.proof-label) { justify-content: flex-start; gap: calc(var(--u) * 2.4); }

	/* colour fields: white type, white solid button, the second button as a plain link, white proof logos */
	section[data-v='1'], section[data-v='2'], section[data-v='4'], section[data-v='6'], section[data-v='7'], section[data-v='8'], section[data-v='9'], section[data-v='10'] { color: #fff; }
	section[data-v='1'] .sub, section[data-v='2'] .sub, section[data-v='4'] .sub, section[data-v='6'] .sub, section[data-v='7'] .sub, section[data-v='8'] .sub, section[data-v='9'] .sub, section[data-v='10'] .sub { color: rgb(255 255 255 / 0.88); }
	section[data-v='1'] .b1, section[data-v='2'] .b1, section[data-v='4'] .b1, section[data-v='6'] .b1, section[data-v='7'] .b1, section[data-v='8'] .b1, section[data-v='9'] .b1, section[data-v='10'] .b1 { background: #fff; color: #141a16; }
	section[data-v='1'] .b2, section[data-v='2'] .b2, section[data-v='4'] .b2, section[data-v='6'] .b2, section[data-v='7'] .b2, section[data-v='8'] .b2, section[data-v='9'] .b2, section[data-v='10'] .b2 { background: transparent; border-color: transparent; color: #fff; }
	section[data-v='1'] .strip, section[data-v='2'] .strip, section[data-v='4'] .strip, section[data-v='6'] .strip, section[data-v='7'] .strip, section[data-v='8'] .strip, section[data-v='9'] .strip, section[data-v='10'] .strip { color: rgb(255 255 255 / 0.82); border-color: rgb(255 255 255 / 0.25); }
	section[data-v='1'] .strip span, section[data-v='2'] .strip span, section[data-v='4'] .strip span, section[data-v='7'] .strip span, section[data-v='8'] .strip span, section[data-v='10'] .strip span { border-color: rgb(255 255 255 / 0.3); }
	section[data-v='1'] img, section[data-v='6'] img, section[data-v='9'] img { filter: brightness(0) invert(1); }
	section[data-v='3'] .b2, section[data-v='5'] .b2 { background: transparent; border-color: currentColor; color: inherit; }

	/* star fills: CSS beats the fill attribute on the <use> elements */
	section[data-v='1'] :global(use[fill='url(#juice)']), section[data-v='3'] :global(use[fill='url(#juice)']), section[data-v='6'] :global(use[fill='url(#juice)']) { fill: url(#juice-white); }
	section[data-v='2'] :global(use[fill='url(#juice)']), section[data-v='7'] :global(use[fill='url(#juice)']) { fill: url(#juice-neon); }
	section[data-v='4'] :global(use[fill='url(#juice)']), section[data-v='10'] :global(use[fill='url(#juice)']) { fill: url(#juice-gloss); }
	section[data-v='5'] :global(use[fill='url(#juice)']) { fill: #ff3a44; }
	section[data-v='8'] :global(use[fill='url(#juice)']) { fill: #e8202a; }
	section[data-v='9'] :global(use[fill='url(#juice)']) { fill: url(#juice-glass); }
	/* on a white star the network and the rim turn red */
	section[data-v='1'] .net :global(circle), section[data-v='3'] .net :global(circle), section[data-v='6'] .net :global(circle) { fill: rgb(232 32 42 / 0.6); }
	section[data-v='1'] .net :global(circle.hot), section[data-v='3'] .net :global(circle.hot), section[data-v='6'] .net :global(circle.hot), section[data-v='1'] .net :global(circle.pulse), section[data-v='3'] .net :global(circle.pulse), section[data-v='6'] .net :global(circle.pulse) { fill: #e8202a; }
	section[data-v='1'] .net :global(line), section[data-v='3'] .net :global(line), section[data-v='6'] .net :global(line) { stroke: rgb(232 32 42 / 0.28); }
	section[data-v='1'] .rim, section[data-v='3'] .rim, section[data-v='6'] .rim { stroke: rgb(232 32 42 / 0.35); }
	section[data-v='9'] .rim { stroke: #fff; stroke-width: 3; opacity: 0.9; }

	/* 01 red field */
	section[data-v='1'] { background: radial-gradient(120% 90% at 85% 20%, #ff4a53, #e8202a 45%, #c6151e); --star-glow: drop-shadow(0 30px 40px rgb(0 0 0 / 0.35)); }
	.ribbons { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
	.ribbons path { fill: none; stroke: #fff; stroke-width: 90; opacity: 0.08; filter: blur(18px); }
	/* 02 midnight neon */
	section[data-v='2'] { background: radial-gradient(70% 60% at 70% 55%, #2a0d12, #07080c 70%); --star-glow: drop-shadow(0 0 24px rgb(255 42 53 / 0.85)) drop-shadow(0 0 80px rgb(255 42 53 / 0.45)); --haze-op: 0.3; }
	/* 03 split panel */
	section[data-v='3'] { background: #fff; --star-glow: drop-shadow(-20px 30px 30px rgb(0 0 0 / 0.3)); }
	.panel { position: absolute; top: 0; bottom: 0; left: 52%; right: 0; background: #e8202a; }
	section[data-v='3'] .art { right: auto; left: calc(47% - var(--ah) * 0.88); }
	section[data-v='3'] .copy { width: calc(var(--u) * 48); }
	/* 04 stage light */
	section[data-v='4'] { background: radial-gradient(60% 50% at 50% 0%, #5a0b12, #220408 60%, #120305); --star-glow: drop-shadow(0 50px 50px rgb(0 0 0 / 0.6)); --haze-op: 0.25; }
	.spot { position: absolute; left: 50%; top: -25%; width: 64%; height: 130%; margin-left: -8%; background: radial-gradient(50% 50% at 50% 30%, rgb(255 120 128 / 0.35), transparent 70%); transform: skewX(-8deg); }
	/* 05 monolith */
	section[data-v='5'] { background: radial-gradient(80% 70% at 75% 60%, #fff, #f7f3ea 70%); --star-glow: drop-shadow(0 40px 40px rgb(120 10 20 / 0.25)); }
	section[data-v='5'] h1 { font-size: calc(var(--u) * 5); }
	/* 06 billboard */
	section[data-v='6'] { background: linear-gradient(135deg, #ff3842, #e8202a 50%, #b9131c); --star-glow: drop-shadow(0 40px 60px rgb(0 0 0 / 0.35)); }
	section[data-v='6'] .art { transform: translate(46%, 9%) scale(1.8); transform-origin: 100% 50%; }
	/* 07 orbit */
	section[data-v='7'] { background: radial-gradient(60% 70% at 72% 50%, #1b0a10, #07080c 70%); --star-glow: drop-shadow(0 0 30px rgb(255 60 70 / 0.9)) drop-shadow(0 0 90px rgb(255 42 53 / 0.4)); --haze-op: 0.2; }
	.rings { position: absolute; right: -8%; top: -5%; width: 72%; aspect-ratio: 1; }
	.rings i { position: absolute; inset: 0; border: 1px solid rgb(255 255 255 / 0.14); border-radius: 50%; transform: rotateX(68deg) rotate(-18deg); }
	.rings i:nth-child(2) { inset: 12%; border-color: rgb(255 90 100 / 0.35); }
	.rings i:nth-child(3) { inset: 26%; border-color: rgb(255 255 255 / 0.1); }
	.kick { display: block; font: 700 max(11px, calc(var(--u) * 0.85)) Inter, sans-serif; letter-spacing: 0.2em; text-transform: uppercase; color: #ff6b70; margin-bottom: calc(var(--u) * 1.2); }
	/* 08 the card */
	section[data-v='8'] { background: radial-gradient(80% 80% at 70% 50%, #9c1018, #4a080d 75%); --star-glow: none; }
	section[data-v='8'] .art { transform: perspective(1400px) rotateY(-16deg) rotateX(5deg) rotate(5deg); transform-origin: 70% 50%; }
	section[data-v='8'] .card { position: absolute; top: 3%; bottom: 13%; right: 10%; width: 44%; background: #fff; border-radius: calc(var(--u) * 3); box-shadow: -40px 60px 80px rgb(0 0 0 / 0.5), inset 0 0 0 10px #fff, inset 0 0 0 12px #f0e9e0; }
	section[data-v='8'] .card b { position: absolute; left: 6%; top: 3%; font: 800 calc(var(--u) * 5) / 1 Figtree, sans-serif; color: #e8202a; }
	section[data-v='8'] .card b.r { left: auto; right: 6%; top: auto; bottom: 3%; transform: rotate(180deg); }
	section[data-v='8'] .inner { transform: translate(6.4%, -2%) scale(0.7); }
	/* 09 glass */
	section[data-v='9'] { background: linear-gradient(120deg, #ff3842, #c3151e 55%, #7d0b12); --star-glow: drop-shadow(0 30px 40px rgb(0 0 0 / 0.35)); }
	/* 10 ink and red: the star stands in front of the About band */
	section[data-v='10'] { background: #0f1114; --star-glow: drop-shadow(0 40px 50px rgb(0 0 0 / 0.7)) drop-shadow(0 0 60px rgb(255 107 112 / 0.35)); overflow: visible; clip-path: inset(0 0 -60% 0); z-index: 2; }
	.band { position: absolute; left: 0; right: 0; top: 56%; height: 44%; background: linear-gradient(180deg, transparent, rgb(232 32 42 / 0.55) 40%, rgb(232 32 42 / 0.9)); }
	section[data-v='10'] .art { top: calc((100% - var(--ah)) / 2 + var(--ah) * 0.5); z-index: 4; }
	section[data-v='10'] .copy { top: 42%; }
	section[data-v='10'] .strip { display: none; }

	/* phones: the colour fields keep the stacked layout; only the parts that depend on a right-hand column change */
	@media (max-aspect-ratio: 1/1) {
		section[data-v='3'] .art, section[data-v='6'] .art, section[data-v='8'] .art, section[data-v='10'] .art { transform: none; left: 0; right: 0; top: 0; }
		section[data-v='8'] .inner { transform: none; }
		section[data-v='8'] .card { display: none; }
		.panel { left: 0; top: 0; height: 52%; bottom: auto; }
		section[data-v='10'] { overflow: hidden; clip-path: none; }
	}
</style>
