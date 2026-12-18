<script lang="ts">
	import { useI18n } from '../i18n';
	import { LOBBY } from '../resources';

	const i18n = useI18n();
	const t = $derived(i18n.t.resources);

	// The tiles are dealt in one after another as they scroll into view (visitors who prefer reduced motion just see them).
	const seen = $state<Record<number, boolean>>({});
	function deal(node: HTMLElement, i: number) {
		if (!('IntersectionObserver' in window) || innerHeight > 2500 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			seen[i] = true;
			return;
		}
		node.style.opacity = '0';
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					seen[i] = true;
					io.disconnect();
				}
			},
			{ threshold: 0.3 }
		);
		io.observe(node);
		const done = (e: AnimationEvent) => {
			if (e.animationName.includes('rsxdeal')) node.style.opacity = '';
		};
		node.addEventListener('animationend', done);
		return {
			destroy() {
				io.disconnect();
				node.removeEventListener('animationend', done);
			}
		};
	}
</script>

<section class="rsx" id="resources">
	<div class="head">
		<a class="k" href={i18n.resources}>{t.title}</a>
		<h2>{t.lead}</h2>
	</div>
	<div class="rsxwrap">
		<div class="rsxin">
			<div class="lobby">
				{#each LOBBY as p, i (p.url)}
					<a class="gt" class:in={seen[i]} use:deal={i} href={p.slug ? i18n.post(p.slug) : p.url} target={p.slug ? undefined : '_blank'} rel={p.slug ? undefined : 'noopener'}>
						<span class="gem"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#{p.gem}" /></svg></span>
						<h3>{p.title}</h3>
						<span class="more">{t.readMore} <svg aria-hidden="true"><use href="#i-arrow" /></svg></span>
					</a>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
/* ---------- Resources: game lobby tiles (five posts, dealt in on scroll) ---------- */
	/* --c is 1% of the width, but never more than 16px, so the heading stops growing on big screens (like --u elsewhere) */
	.rsx { container-type: inline-size; --c: min(1cqw, 16px); background: var(--color-surface); color: var(--color-ink); padding-bottom: calc(var(--c) * 7); }
	.rsx .head { text-align: center; padding-block: calc(var(--c) * 6) calc(var(--c) * 4); padding-left: max(calc(var(--c) * 5), env(safe-area-inset-left, 0px)); padding-right: max(calc(var(--c) * 5), env(safe-area-inset-right, 0px)); }
	.rsx .head .k { text-decoration: none; color: var(--color-brand); display: inline-block; font: 800 max(40px, calc(var(--c) * 5.4))/1.05 var(--font-head); letter-spacing: -.025em; margin-bottom: calc(var(--c) * 1.6); transition: transform .3s; } .rsx .head .k:hover { transform: translateY(-2px); }
	.rsx .head h2 { font-size: max(20px, calc(var(--c) * 2.9)); font-weight: 600; line-height: 1.5; max-width: calc(var(--c) * 60); margin: 0 auto; color: var(--color-ink-muted); }
	.rsx .rsxwrap { max-width: 1180px; margin: 0 auto; padding: 0 max(calc(var(--c) * 5), env(safe-area-inset-right, 0px)) 0 max(calc(var(--c) * 5), env(safe-area-inset-left, 0px)); box-sizing: content-box; }
	.rsx .rsxin { container-type: inline-size; }
	.rsx a { color: inherit; text-decoration: none; }
	.rsx h3 { margin: 0; }
	.rsx .lobby { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 1.5cqw; }
	.rsx .gt { --d: 0s; position: relative; aspect-ratio: 3 / 4.7; border-radius: 2cqw; overflow: hidden; color: #fff; display: grid; align-content: end; padding: 1.7cqw; gap: .75cqw; background: radial-gradient(120% 80% at 30% 0%, #ff5a62 0%, var(--color-brand) 38%, #5a0c12 100%); box-shadow: 0 1.4cqw 3.6cqw rgba(0,0,0,.22); transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s; }
	.rsx .gt:nth-child(2) { --d: .18s } .rsx .gt:nth-child(3) { --d: .36s } .rsx .gt:nth-child(4) { --d: .54s } .rsx .gt:nth-child(5) { --d: .72s }
	.rsx .gt:nth-child(2n) { background: radial-gradient(120% 80% at 70% 0%, #ffd3d5 0%, #fff0f0 45%, #f7f5f0 100%); color: #141a16; }
	.rsx .gt:hover { transform: translateY(-.6cqw) scale(1.02); box-shadow: 0 2.4cqw 4.8cqw rgba(0,0,0,.3); }
	.rsx .gt::before { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 40%, rgba(0,0,0,.55)); }
	.rsx .gt:nth-child(2n)::before { background: linear-gradient(transparent 40%, rgba(255,255,255,.7)); }
	/* slot-cabinet shine sweeping across each tile */
	.rsx .gt::after { content: ""; position: absolute; inset: -20% -40%; background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.32) 50%, transparent 58%); transform: translateX(-70%); animation: rsxshine 7s ease-in-out infinite; animation-delay: calc(var(--d) * 8 + 1.5s); pointer-events: none; }
	.rsx .gt:nth-child(2n)::after { background: linear-gradient(115deg, transparent 42%, rgba(232,32,42,.14) 50%, transparent 58%); }
	@keyframes rsxshine { 0%, 72% { transform: translateX(-70%) } 100% { transform: translateX(70%) } }
	.rsx .gt > * { position: relative; }
	.rsx .gt .gem { position: absolute; left: 50%; top: 25%; width: 44%; translate: -50% -50%; color: #fff; filter: drop-shadow(0 1cqw 1.6cqw rgba(0,0,0,.35)); animation: rsxfloat 5s ease-in-out infinite; animation-delay: calc(var(--d) * 3); }
	.rsx .gt:nth-child(2n) .gem { color: var(--color-brand); --gem-pip: #fff; filter: drop-shadow(0 1cqw 1.6cqw rgba(232,32,42,.3)); }
	.rsx .gt .gem svg { width: 100%; height: auto; display: block; overflow: visible; shape-rendering: geometricPrecision; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
	.rsx .gt:hover .gem svg { transform: translateY(-8%) scale(1.08) rotate(-6deg); }
	@keyframes rsxfloat { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6%) } }
	/* every title gets a four-line box, so the titles all start on the same line whether they run to three lines or four */
	.rsx .gt h3 { font: 700 1.4cqw/1.3 var(--font-head); letter-spacing: -.012em; color: #fff; min-height: 5.2em; }
	.rsx .gt:nth-child(2n) h3 { color: #141a16; }
	.rsx .more { white-space: nowrap; display: inline-flex; align-items: center; gap: .6cqw; font: 600 1.15cqw var(--font-body); background: #fff; color: var(--color-brand); border-radius: 999px; padding: .65cqw 1.2cqw; margin-top: .5cqw; justify-self: start; transition: transform .25s, box-shadow .25s; }
	.rsx .gt:nth-child(2n) .more { background: var(--color-brand); color: #fff; }
	.rsx .gt:hover .more { transform: translateY(-2px); box-shadow: 0 .6cqw 1.4cqw rgba(0,0,0,.25); }
	.rsx .more svg { width: 1.2cqw; height: 1.2cqw; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
	.rsx a:hover .more svg { transform: translateX(.35cqw); }
	/* dealt in on scroll: tile slides up like a card from the shoe, symbol pops after it */
	.rsx .gt.in { animation: rsxdeal 1.1s cubic-bezier(.2,.8,.2,1) var(--d) both; }
	.rsx .gt.in .gem { animation: rsxpop 1s cubic-bezier(.34,1.56,.64,1) calc(var(--d) + .45s) both, rsxfloat 5s ease-in-out calc(var(--d) + 1.5s) infinite; }
	@keyframes rsxdeal { from { opacity: 0; transform: translateY(14cqw) rotate(-7deg) scale(.86) } 55% { opacity: 1 } to { opacity: 1; transform: none } }
	@keyframes rsxpop { from { transform: scale(0) rotate(-40deg); opacity: 0 } 55% { opacity: 1 } to { transform: scale(1) rotate(0); opacity: 1 } }
	@media (max-width: 720px) {
	  .rsx { padding-bottom: 14cqw; } .rsx .head { padding-block: 12cqw 6cqw; } .rsx .head .k { font-size: 11cqw; margin-bottom: 4cqw; } .rsx .head h2 { font-size: 5.2cqw; max-width: none; }
	  .rsx .rsxwrap { padding: 0 5cqw; }
	  .rsx .lobby { grid-template-columns: 1fr 1fr; gap: 4.4cqw; }
	  .rsx .gt { border-radius: 5.5cqw; padding: 40cqw 5cqw 5cqw; gap: 2.2cqw; aspect-ratio: auto; }
	  .rsx .gt:first-child { grid-column: 1 / -1; padding-top: 44cqw; }
	  .rsx .gt .gem { top: 20cqw; width: 24.5cqw; } .rsx .gt:first-child .gem { width: 28cqw; top: 22cqw; }
	  /* phone: titles wrap to anywhere from two to six lines, so instead of a fixed box the title is pinned to the top of the text area and the button to the bottom */
	  .rsx .gt { align-content: start; grid-template-rows: 1fr auto; }
	  .rsx .gt h3 { font-size: 4.7cqw; min-height: 0; }
	  .rsx .more { font-size: 3.8cqw; padding: 2.2cqw 4.4cqw; gap: 1.6cqw; } .rsx .more svg { width: 3.8cqw; height: 3.8cqw; }
	  @keyframes rsxdeal { from { opacity: 0; transform: translateY(18cqw) rotate(-5deg) scale(.9) } 55% { opacity: 1 } to { opacity: 1; transform: none } }
	}
	@media (prefers-reduced-motion: reduce) { .rsx .gt, .rsx .gt::after, .rsx .gem, .rsx .gem svg, .rsx .more { animation: none !important; transition: none !important; } }
</style>
