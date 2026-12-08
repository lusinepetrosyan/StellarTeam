<script lang="ts">
	import { useI18n } from '../i18n';
	import { POSTS, formatDay, type Post } from '../resources';

	const i18n = useI18n();
	const t = $derived(i18n.t.resources);
	// posts that have their own page here open on this site; the others open the stellar.team post in a new tab
	const href = (p: Post) => (p.slug ? i18n.post(p.slug) : p.url);

	// The newest article is the big one, the next three sit in a row, and the rest can be filtered by month.
	const feat = POSTS[0];
	const row = POSTS.slice(1, 4);
	const rest = POSTS.slice(4);
	const months = [...new Set(rest.map((p) => p.month))];

	let active = $state<number | null>(null);
	const shown = $derived(rest.filter((p) => active === null || p.month === active));

	// Cards slide in as they scroll into view (and again when the filter changes). Visitors who prefer reduced motion just see them.
	const seen = $state<Record<string, boolean>>({});
	function deal(node: HTMLElement, key: string) {
		if (!('IntersectionObserver' in window) || innerHeight > 2500 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			seen[key] = true;
			return;
		}
		node.style.opacity = '0';
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					seen[key] = true;
					io.disconnect();
				}
			},
			{ rootMargin: '0px 0px -8% 0px' }
		);
		io.observe(node);
		const done = () => (node.style.opacity = '');
		node.addEventListener('animationend', done);
		return {
			destroy() {
				io.disconnect();
				node.removeEventListener('animationend', done);
			}
		};
	}
</script>

{#snippet cover(p: Post)}
	<span class="cov"><span class="gem"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#{p.gem}" /></svg></span></span>
{/snippet}

{#snippet card(p: Post, k: number, key: string)}
	<a class="rscard" class:k1={k % 2 === 1} class:in={seen[key]} use:deal={key} href={href(p)} target={p.slug ? undefined : '_blank'} rel={p.slug ? undefined : 'noopener'}>
		{@render cover(p)}
		<span class="b">
			<span class="rsmeta"><time>{formatDay(i18n.lang, p.month, p.day)}</time></span>
			<h3>{p.title}</h3>
			<span class="more">{t.readMore} <svg aria-hidden="true"><use href="#i-arrow" /></svg></span>
		</span>
	</a>
{/snippet}

<section class="rs" id="resources">
	<div class="rshead">
		<h1>{t.title}</h1>
		<p class="lead">{t.lead}</p>
	</div>
	<div class="rswrap">
		<a class="rsfeat" href={href(feat)} target={feat.slug ? undefined : '_blank'} rel={feat.slug ? undefined : 'noopener'}>
			{@render cover(feat)}
			<span class="txt">
				<span class="rsmeta"><time>{formatDay(i18n.lang, feat.month, feat.day)}</time></span>
				<h2>{feat.title}</h2>
				<span class="more">{t.readMore} <svg aria-hidden="true"><use href="#i-arrow" /></svg></span>
			</span>
		</a>
		<div class="rsrow">
			{#each row as p, i (p.url)}
				{@render card(p, i + 1, p.url)}
			{/each}
		</div>
	</div>
	<div class="rsband">
		<div class="rsfilter" role="group" aria-label={t.filter}>
			{#each months as m (m)}
				<button type="button" class="chip" aria-pressed={active === m} onclick={() => (active = active === m ? null : m)}>{formatDay(i18n.lang, m, 1, 'long')}</button>
			{/each}
		</div>
		<div class="rsgrid">
			{#each shown as p, i (active + p.url)}
				{@render card(p, i + 4, active + p.url)}
			{/each}
		</div>
	</div>
</section>

<style>
/* ---------- resources page (EveryMatrix news pattern) ---------- */
	.rs { container-type: inline-size; --u: min(1cqw, 16px); background: var(--color-surface); color: var(--color-ink); }
	.rs h1, .rs h2, .rs h3, .rs p { margin: 0; }
	.rs .rshead { padding: calc(env(safe-area-inset-top, 0px) + calc(var(--u)*7)) max(calc(var(--u)*5), env(safe-area-inset-right, 0px)) calc(var(--u)*3) max(calc(var(--u)*5), env(safe-area-inset-left, 0px)); display: grid; gap: calc(var(--u)*1.2); }
	.rs .rshead h1 { font: 800 max(22px, calc(var(--u)*4.6))/1.02 var(--font-head); letter-spacing: -.025em; }
	.rs .rshead .lead { font: 400 max(13px, calc(var(--u)*1.5))/1.55 var(--font-body); color: var(--color-ink-muted); max-width: 46ch; }
	.rs .rswrap { padding: 0 max(calc(var(--u)*5), env(safe-area-inset-right, 0px)) 0 max(calc(var(--u)*5), env(safe-area-inset-left, 0px)); display: grid; gap: calc(var(--u)*1.6); }
	.rs a { color: inherit; text-decoration: none; }
	.rs .cov { position: relative; display: block; overflow: hidden; background: radial-gradient(120% 90% at 30% 0%, #ff5a62 0%, var(--color-brand) 38%, #5a0c12 100%); }
	.rs .cov::before { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 45%, rgba(0,0,0,.35)); }
	.rs .cov .gem { position: absolute; left: 50%; top: 50%; width: 30%; transform: translate(-50%, -50%); color: #fff; filter: drop-shadow(0 calc(var(--u)*1) calc(var(--u)*1.6) rgba(0,0,0,.35)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
	.rs .cov .gem svg { width: 100%; height: auto; display: block; }
	.rs .k1 .cov { background: radial-gradient(120% 90% at 70% 0%, #ffd3d5 0%, #fff0f0 45%, #f7f5f0 100%); }
	.rs .k1 .cov::before { background: linear-gradient(transparent 45%, rgba(255,255,255,.5)); }
	.rs .k1 .cov .gem { color: var(--color-brand); filter: drop-shadow(0 calc(var(--u)*1) calc(var(--u)*1.6) rgba(232,32,42,.3)); }
	.rs .rsmeta { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u)*1); font: 500 max(13px, calc(var(--u)*.95)) var(--font-body); color: var(--color-ink-muted); font-variant-numeric: tabular-nums; }
	.rs .more { display: inline-flex; align-items: center; gap: calc(var(--u)*.5); font: 600 max(13px, calc(var(--u)*1.05)) var(--font-body); color: var(--color-brand); margin-top: auto; }
	.rs .more svg { width: calc(var(--u)*1); height: calc(var(--u)*1); stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
	.rs a:hover .more svg { transform: translateX(calc(var(--u)*.35)); }
	/* featured */
	.rs .rsfeat { display: grid; grid-template-columns: 1.1fr 1fr; background: var(--color-tile); border-radius: calc(var(--u)*2); overflow: hidden; box-shadow: 0 1px 0 var(--color-card-line), 0 18px 48px rgba(0,0,0,.08); }
	.rs .rsfeat .cov { min-height: calc(var(--u)*27); }
	.rs .rsfeat .cov .gem { width: 34%; }
	.rs .rsfeat .txt { padding: calc(var(--u)*3.2) calc(var(--u)*3.4); display: grid; gap: calc(var(--u)*1.4); align-content: center; }
	.rs .rsfeat h2 { font: 800 max(22px, calc(var(--u)*2.7))/1.12 var(--font-head); letter-spacing: -.02em; text-wrap: balance; }
	.rs .rsfeat .more { margin-top: calc(var(--u)*.4); font-size: max(13px, calc(var(--u)*1.15)); }
	/* cards */
	.rs .rsrow, .rs .rsgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: calc(var(--u)*1.6); }
	.rs .rscard { display: grid; grid-template-rows: auto 1fr; background: var(--color-tile); border-radius: calc(var(--u)*1.6); overflow: hidden; box-shadow: 0 1px 0 var(--color-card-line), 0 10px 30px rgba(0,0,0,.06); transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s; }
	.rs .rscard:hover { transform: translateY(-calc(var(--u)*.4)); box-shadow: 0 1px 0 var(--color-card-line), 0 22px 50px rgba(0,0,0,.12); }
	.rs .rscard:hover .cov .gem, .rs .rsfeat:hover .cov .gem { transform: translate(-50%, -54%) scale(1.08); }
	.rs .rscard .cov { aspect-ratio: 16 / 9; }
	.rs .rscard .b { padding: calc(var(--u)*1.5) calc(var(--u)*1.6) calc(var(--u)*1.7); display: grid; gap: calc(var(--u)*.9); align-content: start; }
	.rs .rscard h3 { font: 700 max(13px, calc(var(--u)*1.3))/1.3 var(--font-head); letter-spacing: -.012em; }
	.rs .rscard .more { padding-top: calc(var(--u)*.6); }
	/* band with month filter */
	.rs .rsband { margin-top: calc(var(--u)*4); background: var(--color-card); padding: calc(var(--u)*4.5) max(calc(var(--u)*5), env(safe-area-inset-right, 0px)) calc(var(--u)*7) max(calc(var(--u)*5), env(safe-area-inset-left, 0px)); display: grid; gap: calc(var(--u)*2.6); }
	.rs .rsfilter { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--u)*.7); }
	.rs .chip { font: 600 max(13px, calc(var(--u)*1)) var(--font-head); color: var(--color-ink); background: var(--color-tile); border: 1px solid var(--color-card-line); border-radius: 999px; padding: 0 calc(var(--u)*1.4); min-height: 44px; cursor: pointer; transition: background .2s, color .2s, border-color .2s, transform .2s; }
	.rs .chip:hover { border-color: var(--color-brand); color: var(--color-brand); }
	.rs .chip[aria-pressed="true"] { background: var(--color-brand); border-color: var(--color-brand); color: #fff; }
	.rs .chip:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 2px; }
	.rs .rscard.in { animation: rsin .6s cubic-bezier(.2,.8,.2,1) both; }
	@keyframes rsin { from { opacity: 0; transform: translateY(calc(var(--u)*1.2)) } to { opacity: 1; transform: none } }
	@media (prefers-reduced-motion: reduce) { .rs *, .rs *::before, .rs *::after { animation: none !important; transition: none !important; } }
	@media (max-width: 720px) {
	  .rs .rshead { padding: calc(env(safe-area-inset-top, 0px) + 24cqw) 5cqw 7cqw; gap: 4cqw; } .rs .rshead h1 { font-size: 11cqw; } .rs .rshead .lead { font-size: 4.2cqw; }
	  .rs .rswrap { padding: 0 5cqw; gap: 5cqw; }
	  .rs .rsmeta { font-size: 3.4cqw; }
	  .rs .more { font-size: 3.8cqw; gap: 1.6cqw; } .rs .more svg { width: 3.6cqw; height: 3.6cqw; }
	  .rs .rsfeat { grid-template-columns: 1fr; border-radius: 5cqw; } .rs .rsfeat .cov { min-height: 58cqw; } .rs .rsfeat .txt { padding: 7cqw 6cqw 8cqw; gap: 4cqw; }
	  .rs .rsfeat h2 { font-size: 6.8cqw; } .rs .rsfeat .more { font-size: 4cqw; }
	  .rs .rsrow, .rs .rsgrid { grid-template-columns: 1fr; gap: 5cqw; }
	  .rs .rscard { border-radius: 5cqw; } .rs .rscard .b { padding: 5.5cqw 6cqw 7cqw; gap: 3cqw; } .rs .rscard h3 { font-size: 5cqw; } .rs .rscard .more { padding-top: 2cqw; }
	  .rs .rsband { margin-top: 12cqw; padding: 10cqw 5cqw 14cqw; gap: 8cqw; }
	  .rs .rsfilter { gap: 2.2cqw; } .rs .chip { font-size: 3.4cqw; padding: 0 4.2cqw; min-height: 44px; }
	}
	
</style>
