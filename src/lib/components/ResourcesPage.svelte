<script lang="ts">
	import { useI18n } from '../i18n';
	import { POSTS, formatDay, type Post } from '../resources';
	import { ARTICLES_BY_SLUG } from '../articles';

	const i18n = useI18n();
	const t = $derived(i18n.t.resources);
	// posts that have their own page here open on this site; the others open the stellar.team post in a new tab
	const href = (p: Post) => (p.slug ? i18n.post(p.slug) : p.url);
	// as on stellar.team, every card has a comment count (opens the post's comments) and a "More actions" menu with "Share Post"
	const comments = (p: Post) => (p.slug ? (ARTICLES_BY_SLUG[p.slug]?.commentsCount ?? 0) : 0);

	// the card whose "More actions" menu is open; it closes on a click anywhere else or on Escape
	let menuFor = $state<string | null>(null);
	function onDocClick(e: MouseEvent) {
		if (menuFor && !(e.target as Element).closest?.('.rsact')) menuFor = null;
	}

	// "Share Post" dialog: shares the live stellar.team post, like the share bar on the post page
	let shareOf = $state<Post | null>(null);
	let dlg = $state<HTMLDialogElement>();
	let copied = $state(false);
	const enc = $derived(shareOf ? encodeURIComponent(shareOf.url) : '');
	function openShare(p: Post) {
		menuFor = null;
		copied = false;
		shareOf = p;
		dlg?.showModal();
	}
	function copyLink() {
		if (!shareOf || !navigator.clipboard) return;
		navigator.clipboard.writeText(shareOf.url).then(() => {
			copied = true;
			setTimeout(() => (copied = false), 1500);
		});
	}

	// Top (chosen 2026-12-10, after a NuxGame-style example): the newest post as one wide row, picture left and its title,
	// the post's first paragraph and Read More right. Every other post follows in the list, filterable by month.
	const feat = POSTS[0];
	const excerpt = feat.slug ? ARTICLES_BY_SLUG[feat.slug]?.intro[0] : undefined;
	const rest = POSTS.slice(1);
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

<svelte:document onclick={onDocClick} onkeydown={(e) => e.key === 'Escape' && (menuFor = null)} />

<!-- Every card shows the post's card picture, light and dark (static/images/cards/<slug>.png and <slug>-dark.png, 960×720 (4:3), named by the
     stellar.team slug at the end of `url`). Both load lazily, so the one the theme hides is not fetched. -->
{#snippet cover(p: Post)}
	{@const slug = p.url.slice(p.url.lastIndexOf('/') + 1)}
	<span class="cov pic">
		<img class="polt" src="/images/cards/{slug}.png" alt="" width="960" height="720" loading="lazy" />
		<img class="podk" src="/images/cards/{slug}-dark.png" alt="" width="960" height="720" loading="lazy" />
	</span>
{/snippet}

<!-- date and the "More actions" menu (⋮ → Share Post), as on stellar.team -->
{#snippet meta(p: Post, key: string)}
	<span class="rsmeta">
		<time>{formatDay(i18n.lang, p.month, p.day)}</time>
		<span class="rsact">
			<button type="button" class="rsdots" aria-label="More actions" title="More actions" aria-expanded={menuFor === key} onclick={() => (menuFor = menuFor === key ? null : key)}>
				<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
			</button>
			{#if menuFor === key}
				<span class="rsmenu" role="menu">
					<button type="button" role="menuitem" onclick={() => openShare(p)}>
						<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l7 7-7 7" /><path d="M21 12h-9a8 8 0 0 0-8 8" /></svg>
						Share Post
					</button>
				</span>
			{/if}
		</span>
	</span>
{/snippet}

<!-- "Read More"; the whole card is the link (the title link stretches over it) -->
{#snippet more()}
	<span class="more" aria-hidden="true">{t.readMore} <svg aria-hidden="true"><use href="#i-arrow" /></svg></span>
{/snippet}

<!-- the card's last row, as on stellar.team: a hairline, then the comment count (opens the post's comments) -->
{#snippet stat(p: Post)}
	{@const n = comments(p)}
	<span class="rsstat">
		<a class="rscom" href="{href(p)}#comments" target={p.slug ? undefined : '_blank'} rel={p.slug ? undefined : 'noopener'} aria-label="{n} comments" title="{n} comments">
			<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z" /></svg>{n}
		</a>
	</span>
{/snippet}

{#snippet card(p: Post, key: string)}
	<article class="rscard" class:in={seen[key]} use:deal={key}>
		{@render cover(p)}
		<span class="b">
			{@render meta(p, key)}
			<h3><a class="rslink" href={href(p)} target={p.slug ? undefined : '_blank'} rel={p.slug ? undefined : 'noopener'}>{p.title}</a></h3>
			{@render more()}
		</span>
		{@render stat(p)}
	</article>
{/snippet}

<section class="rs" id="resources">
	<div class="rshead">
		<h1>{t.title}</h1>
		<p class="lead">{t.lead}</p>
	</div>
	<div class="rswrap">
		<article class="rsfeat">
			{@render cover(feat)}
			<span class="txt">
				{@render meta(feat, 'feat')}
				<h2><a class="rslink" href={href(feat)} target={feat.slug ? undefined : '_blank'} rel={feat.slug ? undefined : 'noopener'}>{feat.title}</a></h2>
				{#if excerpt}<p class="ex">{excerpt}</p>{/if}
				<!-- the featured post's button reads "Load More" (chosen 2026-12-10; same red button as the cards) -->
				<span class="more" aria-hidden="true">{t.loadMore} <svg aria-hidden="true"><use href="#i-arrow" /></svg></span>
			</span>
			{@render stat(feat)}
		</article>
	</div>
	<div class="rsband">
		<div class="rsfilter" role="group" aria-label={t.filter}>
			{#each months as m (m)}
				<button type="button" class="chip" aria-pressed={active === m} onclick={() => (active = active === m ? null : m)}>{formatDay(i18n.lang, m, 1, 'long')}</button>
			{/each}
		</div>
		<div class="rsgrid">
			{#each shown as p (active + p.url)}
				{@render card(p, active + p.url)}
			{/each}
		</div>
	</div>

	<dialog class="rsshare" bind:this={dlg} aria-labelledby="rsshare-h" onclose={() => (shareOf = null)} onclick={(e) => e.target === dlg && dlg?.close()}>
		<button type="button" class="x" aria-label="Close" onclick={() => dlg?.close()}>
			<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
		</button>
		<h2 id="rsshare-h">Share Post</h2>
		{#if shareOf}
			<div class="rsnet">
				<a href="https://www.facebook.com/sharer/sharer.php?u={enc}" target="_blank" rel="noopener" aria-label="Share via Facebook" title="Share via Facebook">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8z" fill="currentColor" /></svg>
				</a>
				<a href="https://twitter.com/intent/tweet?url={enc}&text={encodeURIComponent(shareOf.title)}" target="_blank" rel="noopener" aria-label="Share via X (Twitter)" title="Share via X (Twitter)">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 3h3l-6.8 7.8L21.7 21h-6.3l-4.9-6.4L4.8 21h-3l7.3-8.3L1.5 3H8l4.4 5.9zm-1.1 16.2h1.7L7.2 4.7H5.4z" fill="currentColor" /></svg>
				</a>
				<a href="https://www.linkedin.com/shareArticle?mini=true&url={enc}" target="_blank" rel="noopener" aria-label="Share via LinkedIn" title="Share via LinkedIn">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.5v12h-3.6v-12zM4.7 3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM21 13.3v7.2h-3.6v-6.3c0-1.6-.6-2.7-2-2.7-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1v6.6H9.7s.1-10.7 0-12h3.6v1.7c.5-.7 1.3-1.8 3.3-1.8 2.4 0 4.4 1.6 4.4 4.9z" fill="currentColor" /></svg>
				</a>
				<button type="button" class:done={copied} onclick={copyLink} aria-label="Share via link" title="Share via link">
					<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
				</button>
			</div>
		{/if}
	</dialog>
</section>

<style>
/* ---------- resources page (EveryMatrix news pattern) ---------- */
	/* card style (chosen 2026-12-10, "option C"): grey page, white cards; each card is picture → date → title → Read More → comment count (picture moved to the top 2026-12-10) */
	.rs { container-type: inline-size; --u: min(1cqw, 16px); /* side padding: at least 5u, and on wide screens whatever keeps the content at 1280px (a little wider than the other sections' 1180px, so the cards are bigger) */ --pad: max(calc(var(--u)*5), calc((100cqw - 1280px) / 2)); background: var(--color-card); color: var(--color-ink); }
	.rs h1, .rs h2, .rs h3, .rs p { margin: 0; }
	.rs .rshead { padding: calc(env(safe-area-inset-top, 0px) + calc(var(--u)*7)) max(var(--pad), env(safe-area-inset-right, 0px)) calc(var(--u)*3) max(var(--pad), env(safe-area-inset-left, 0px)); display: grid; gap: calc(var(--u)*1.2); }
	.rs .rshead h1 { font: 800 max(22px, calc(var(--u)*4.6))/1.02 var(--font-head); letter-spacing: -.025em; }
	.rs .rshead .lead { font: 400 max(13px, calc(var(--u)*1.5))/1.55 var(--font-body); color: var(--color-ink-muted); max-width: 46ch; }
	/* top: the featured post as one wide row (chosen 2026-12-10) */
	.rs .rswrap { padding: 0 max(var(--pad), env(safe-area-inset-right, 0px)) 0 max(var(--pad), env(safe-area-inset-left, 0px)); }
	.rs a { color: inherit; text-decoration: none; }
	.rs .cov { position: relative; display: block; overflow: hidden; background: radial-gradient(120% 90% at 30% 0%, #ff5a62 0%, var(--color-brand) 38%, #5a0c12 100%); }
	.rs .cov::before { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 45%, rgba(0,0,0,.35)); }
	/* card pictures sit on a soft red-tinted panel with faint confetti; the light picture is multiplied so its white melts into the tint */
	.rs .cov.pic { background: url('/images/cards/confetti.svg') center / cover no-repeat, radial-gradient(120% 95% at 72% 0%, #ffffff 0%, #fff8f8 45%, #ffeff0 100%); }
	.rs .cov.pic::before { display: none; }
	.rs .cov.pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
	.rs .cov.pic .polt { mix-blend-mode: multiply; }
	.rs .cov.pic .podk { display: none; }
	.rs .rscard:hover .cov.pic img, .rs .rsfeat:hover .cov.pic img { transform: scale(1.05); }
	/* dark: the visitor chose dark, or chose nothing on a system set to dark (the same two cases as the `dark:` variant in app.css) */
	:global(:root[data-theme='dark']) .rs .cov.pic { background: url('/images/cards/confetti-dark.svg') center / cover no-repeat, radial-gradient(120% 95% at 72% 0%, #3d1519 0%, #2a1c20 45%, #1d2026 100%); }
	:global(:root[data-theme='dark']) .rs .cov.pic .polt { display: none; }
	:global(:root[data-theme='dark']) .rs .cov.pic .podk { display: block; }
	@media not (prefers-color-scheme: light) {
		:global(:root:not([data-theme])) .rs .cov.pic { background: url('/images/cards/confetti-dark.svg') center / cover no-repeat, radial-gradient(120% 95% at 72% 0%, #3d1519 0%, #2a1c20 45%, #1d2026 100%); }
		:global(:root:not([data-theme])) .rs .cov.pic .polt { display: none; }
		:global(:root:not([data-theme])) .rs .cov.pic .podk { display: block; }
	}
	/* the date is quiet grey text; "Read More" is the button */
	.rs .rsmeta { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u)*1); font: 500 max(12px, calc(var(--u)*.88)) var(--font-body); color: var(--color-ink-muted); font-variant-numeric: tabular-nums; }
	.rs .more { white-space: nowrap; display: inline-flex; align-items: center; justify-self: start; gap: calc(var(--u)*.55); font: 600 max(13px, calc(var(--u)*.95))/1 var(--font-body); color: #fff; background: var(--color-brand); border-radius: 999px; padding: calc(var(--u)*.75) calc(var(--u)*1.3); min-height: 40px; box-sizing: border-box; margin-top: calc(var(--u)*.3); box-shadow: 0 6px 16px rgba(232,32,42,.22); transition: background .25s, box-shadow .25s; }
	.rs .rscard:hover .more, .rs .rsfeat:hover .more { background: #c4141d; box-shadow: 0 8px 22px rgba(232,32,42,.32); }
	/* the whole card is the title link: its ::after covers the card; the menu and the comment count sit above it */
	.rs .rscard, .rs .rsfeat { position: relative; }
	.rs .rslink::after { content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
	.rs .rslink:focus-visible { outline: none; }
	.rs .rslink:focus-visible::after { outline: 2px solid var(--color-brand); outline-offset: -2px; }
	.rs .rsmeta { justify-self: stretch; }
	.rs .rsstat { order: 3; display: flex; margin: 0 calc(var(--u)*1.5); padding: calc(var(--u)*.5) 0 calc(var(--u)*.6); border-top: 1px solid var(--color-card-line); }
	.rs .rscom { position: relative; z-index: 2; display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 4px 0 0; font: 500 max(13px, calc(var(--u)*.9)) var(--font-body); color: var(--color-ink-muted); font-variant-numeric: tabular-nums; transition: color .2s; }
	.rs .rscom svg { width: 18px; height: 18px; }
	.rs .rscom:hover { color: var(--color-brand); }
	.rs .rscom:focus-visible, .rs .rsdots:focus-visible, .rs .rsmenu button:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 2px; }
	.rs .rsact { position: relative; z-index: 3; margin: -8px -8px -8px 0; }
	.rs .rsdots { all: unset; cursor: pointer; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: var(--color-ink-muted); transition: background .2s, color .2s; }
	.rs .rsdots svg { width: 18px; height: 18px; }
	.rs .rsdots:hover, .rs .rsdots[aria-expanded="true"] { background: var(--color-brand-tint); color: var(--color-brand); }
	.rs .rsmenu { position: absolute; right: 0; top: 40px; min-width: 170px; padding: 6px; background: var(--color-card); border: 1px solid var(--color-card-line); border-radius: 12px; box-shadow: 0 16px 40px rgba(0,0,0,.14); }
	.rs .rsmenu button { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 8px; font: 600 14px var(--font-body); color: var(--color-ink); white-space: nowrap; }
	.rs .rsmenu button svg { width: 18px; height: 18px; }
	.rs .rsmenu button:hover { background: var(--color-brand-tint); color: var(--color-brand); }
	/* "Share Post" dialog */
	.rs .rsshare { margin: auto; border: 0; padding: calc(var(--u)*2.6) calc(var(--u)*3.4) calc(var(--u)*3); border-radius: 20px; background: var(--color-card); color: var(--color-ink); box-shadow: 0 30px 80px rgba(0,0,0,.25); text-align: center; min-width: min(340px, 86vw); box-sizing: border-box; }
	.rs .rsshare::backdrop { background: rgba(12,14,18,.55); backdrop-filter: blur(3px); }
	.rs .rsshare h2 { font: 700 18px var(--font-head); margin: 0 0 20px; }
	.rs .rsshare .x { all: unset; cursor: pointer; position: absolute; top: 10px; right: 10px; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: var(--color-ink-muted); }
	.rs .rsshare .x:hover { background: var(--color-brand-tint); color: var(--color-brand); }
	.rs .rsshare .x svg { width: 18px; height: 18px; }
	.rs .rsnet { display: flex; justify-content: center; gap: 12px; }
	.rs .rsnet a, .rs .rsnet button { all: unset; box-sizing: border-box; cursor: pointer; width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; color: var(--color-ink); border: 1px solid var(--color-card-line); transition: background .2s, color .2s, border-color .2s; }
	.rs .rsnet svg { width: 20px; height: 20px; }
	.rs .rsnet a:hover, .rs .rsnet button:hover, .rs .rsnet button.done { background: var(--color-brand); border-color: var(--color-brand); color: #fff; }
	.rs .rsnet a:focus-visible, .rs .rsnet button:focus-visible, .rs .rsshare .x:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 3px; }
	.rs .more svg { width: calc(var(--u)*1); height: calc(var(--u)*1); stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
	.rs .rscard:hover .more svg, .rs .rsfeat:hover .more svg { transform: translateX(calc(var(--u)*.35)); }
	/* featured: compact, text left, picture right (inset, rounded) */
	/* featured: picture left (stretches to the text's height), date + menu, title, the post's first paragraph, Read More, then the comment count */
	.rs .rsfeat { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); grid-template-areas: "pic txt" "pic stat"; grid-template-rows: 1fr auto; column-gap: calc(var(--u)*3); }
	.rs .rsfeat .cov { grid-area: pic; min-height: calc(var(--u)*22); border-radius: calc(var(--u)*1.6); box-shadow: 0 1px 2px rgba(0,0,0,.04), 0 10px 30px rgba(0,0,0,.06); }
	.rs .rsfeat .cov.pic img { object-fit: contain; }
	.rs .rsfeat .txt { grid-area: txt; padding: calc(var(--u)*.3) 0 calc(var(--u)*1.1); display: grid; align-content: start; gap: calc(var(--u)*1.15); justify-items: start; }
	.rs .rsfeat h2 { font: 800 max(22px, calc(var(--u)*2.55))/1.1 var(--font-head); letter-spacing: -.022em; text-wrap: balance; }
	.rs .rsfeat .ex { margin: 0; font: 400 max(15px, calc(var(--u)*1.18))/1.55 var(--font-body); color: var(--color-ink-muted); max-width: 44ch; }
	.rs .rsfeat .more { font-size: max(13px, calc(var(--u)*1)); }
	.rs .rsfeat .rsstat { grid-area: stat; margin: 0; }
	.rs .rscard .more { align-self: end; }
	/* cards: picture on top (the card's rounded corners clip it), then the text, then the comment count */
	.rs .rsgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: calc(var(--u)*1.6); }
	.rs .rscard { display: flex; flex-direction: column; background: var(--color-tile); border-radius: calc(var(--u)*1.4); overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,.04), 0 10px 30px rgba(0,0,0,.05); transition: transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s; }
	.rs .rscard:hover { transform: translateY(calc(var(--u)*-.4)); box-shadow: 0 1px 2px rgba(0,0,0,.05), 0 22px 50px rgba(0,0,0,.1); }
	/* pictures sit in a 4:3 frame, as on stellar.team */
	.rs .rscard .cov { order: 1; flex-shrink: 0; aspect-ratio: 4 / 3; border-radius: 0; }
	/* the text area fills the card and the title row stretches, so "Read More" sits on one line across every card in a row */
	.rs .rscard .b { order: 2; flex: 1 0 auto; padding: calc(var(--u)*1.4) calc(var(--u)*1.5) calc(var(--u)*1.3); display: grid; grid-template-rows: auto 1fr auto; gap: calc(var(--u)*.8); align-content: stretch; }
	.rs .rscard h3 { font: 700 max(15px, calc(var(--u)*1.32))/1.3 var(--font-head); letter-spacing: -.01em; min-height: 2.64em; }
	.rs .rscard .more { font-size: max(13px, calc(var(--u)*.95)); }
	/* band with month filter: same grey as the page, set off by a hairline */
	.rs .rsband { margin-top: calc(var(--u)*4); background: transparent; border-top: 1px solid var(--color-card-line); padding: calc(var(--u)*4.5) max(var(--pad), env(safe-area-inset-right, 0px)) calc(var(--u)*7) max(var(--pad), env(safe-area-inset-left, 0px)); display: grid; gap: calc(var(--u)*2.6); }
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
	  .rs .rswrap { padding: 0 5cqw; gap: 5cqw; grid-template-columns: 1fr; }
	  .rs .rsmeta { font-size: 3.4cqw; }
	  .rs .more, .rs .rscard .more, .rs .rsfeat .more { font-size: 3.8cqw; gap: 1.6cqw; padding: 2.6cqw 4.6cqw; min-height: 44px; } .rs .more svg { width: 3.6cqw; height: 3.6cqw; }
	  .rs .rsfeat { grid-template-columns: 1fr; grid-template-areas: "pic" "txt" "stat"; grid-template-rows: auto; row-gap: 5cqw; } .rs .rsfeat .txt { padding: 0; gap: 3cqw; } .rs .rsfeat .cov { aspect-ratio: 4 / 3; min-height: 0; border-radius: 4cqw; } .rs .rsfeat .ex { font-size: 4cqw; }
	  .rs .rsfeat h2 { font-size: 6cqw; }
	  .rs .rsgrid { grid-template-columns: 1fr; gap: 5cqw; }
	  .rs .rscard { border-radius: 5cqw; } .rs .rscard .b { padding: 5.5cqw 6cqw 5cqw; gap: 3cqw; } .rs .rscard h3 { font-size: 5.2cqw; min-height: 0; }
	  .rs .rsband { margin-top: 12cqw; padding: 10cqw 5cqw 14cqw; gap: 8cqw; }
	  .rs .rsdots { width: 44px; height: 44px; } .rs .rscom { min-height: 44px; font-size: 3.6cqw; } .rs .rsstat { margin: 0 6cqw; padding: 1.5cqw 0 2cqw; }
	  .rs .rsfilter { gap: 2.2cqw; } .rs .chip { font-size: 3.4cqw; padding: 0 4.2cqw; min-height: 44px; }
	}
	
</style>
