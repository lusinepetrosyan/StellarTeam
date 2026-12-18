<script lang="ts">
	import { onMount } from 'svelte';
	import { useI18n } from '../i18n';
	import { ARTICLES_BY_SLUG, liveUrl, type Article } from '../articles';
	import PostCover from './PostCover.svelte';

	// A blog post, laid out as the design prototype's post page (handoff/2026-12-07-site-prototype, <main class="po po-10">):
	// byline, the white card with the title, cover and article, FAQ, share bar, views/comments/like, Related Posts, Comments,
	// and a roulette wheel in the corner that turns as you scroll. Every word comes from src/lib/articles.ts.
	let { post }: { post: Article } = $props();

	const i18n = useI18n();
	const live = $derived(liveUrl(post.slug));
	const enc = $derived(encodeURIComponent(live));
	const related = $derived(post.related.map((slug) => ARTICLES_BY_SLUG[slug]));

	// Views, comments, Like and the comment box are visual copies of the live page until a comments backend exists.
	let liked = $state(false);
	let copied = $state(false);
	let more = $state<HTMLDetailsElement>();

	function copyLink() {
		if (!navigator.clipboard) return;
		navigator.clipboard.writeText(live).then(() => {
			copied = true;
			setTimeout(() => (copied = false), 1500);
		});
	}

	// the "More actions" menu closes on a click anywhere else
	function onDocClick(e: MouseEvent) {
		if (more?.open && !more.contains(e.target as Node)) more.open = false;
	}

	// The wheel turns with the scroll position: --prog goes from 0 at the top of the page to 1 at the bottom (two full turns).
	let prog = $state(0);
	function upd() {
		const max = document.documentElement.scrollHeight - innerHeight;
		prog = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
	}
	onMount(upd);
</script>

<svelte:document onclick={onDocClick} />
<svelte:window onscroll={upd} onresize={upd} />

<div class="po po-10" style="--prog: {prog.toFixed(4)}">
	<div class="powrap">
		<div class="popaper">
			<header class="pohead">
				<div class="pobyline">
					<span class="poavatar" role="img" aria-label="Writer: {post.writer}">{post.writer[0]}</span>
					<span class="poname">{post.writer}</span>
					<span class="podate">{post.date}</span>
					<details class="pomore" bind:this={more}>
						<summary aria-label="More actions" title="More actions">
							<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
						</summary>
						<div><a href="#share">Share Post</a></div>
					</details>
				</div>
				<div class="pohero">
					<h1>{post.title}</h1>
					<PostCover {post} />
				</div>
			</header>

			<article class="poart">
				<div class="pointro">
					{#each post.intro as p (p)}
						<p>{p}</p>
					{/each}
				</div>
				{#each post.sections as sec, i (sec.h)}
					<section class="posec" id="s{i}">
						<h2>{sec.h}</h2>
						{#each sec.body as item, k (k)}
							{#if typeof item === 'string'}
								<p>{item}</p>
							{:else if Array.isArray(item)}
								<ul>
									{#each item as li (li)}
										<li>{li}</li>
									{/each}
								</ul>
							{:else if 'h3' in item}
								<h3>{item.h3}</h3>
							{:else}
								<p><strong>{item.b}</strong></p>
							{/if}
						{/each}
					</section>
				{/each}
			</article>

			{#if post.faq.length}
				<section class="pofaq">
					<h2>{post.faqTitle}</h2>
					<div class="poqs">
						{#each post.faq as q, i (q.q)}
							<details class="poq" open={i === 0}>
								<summary>{q.q}</summary>
								<div>
									{#each q.a as p (p)}
										<p>{p}</p>
									{/each}
								</div>
							</details>
						{/each}
					</div>
				</section>
			{/if}

			<!-- the share buttons share the live stellar.team post -->
			<div class="poshare" id="share">
				<a href="https://www.facebook.com/sharer/sharer.php?u={enc}" target="_blank" rel="noopener" aria-label="Share via Facebook" title="Share via Facebook">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8z" fill="currentColor" /></svg>
				</a>
				<a href="https://twitter.com/intent/tweet?url={enc}&text={encodeURIComponent(post.title)}" target="_blank" rel="noopener" aria-label="Share via X (Twitter)" title="Share via X (Twitter)">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 3h3l-6.8 7.8L21.7 21h-6.3l-4.9-6.4L4.8 21h-3l7.3-8.3L1.5 3H8l4.4 5.9zm-1.1 16.2h1.7L7.2 4.7H5.4z" fill="currentColor" /></svg>
				</a>
				<a href="https://www.linkedin.com/shareArticle?mini=true&url={enc}" target="_blank" rel="noopener" aria-label="Share via LinkedIn" title="Share via LinkedIn">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.5v12h-3.6v-12zM4.7 3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM21 13.3v7.2h-3.6v-6.3c0-1.6-.6-2.7-2-2.7-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1v6.6H9.7s.1-10.7 0-12h3.6v1.7c.5-.7 1.3-1.8 3.3-1.8 2.4 0 4.4 1.6 4.4 4.9z" fill="currentColor" /></svg>
				</a>
				<button type="button" class:done={copied} onclick={copyLink} aria-label="Share via link" title="Share via link">
					<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
				</button>
				<button type="button" onclick={() => print()} aria-label="Print Post" title="Print Post">
					<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3h10v5" /><rect x="3" y="8" width="18" height="9" rx="2" /><path d="M7 13h10v8H7z" /></svg>
				</button>
			</div>
			<div class="postats">
				<span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>{post.views} views</span>
				<a href="#comments"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z" /></svg>{post.commentsCount} comments</a>
				<button type="button" class="polike" aria-label="Like post" aria-pressed={liked} onclick={() => (liked = !liked)}>
					<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10z" /></svg>
				</button>
			</div>
		</div>

		<!-- Related Posts: each card shows the post's card picture (static/images/cards/<slug>.png, with a -dark twin for dark mode,
		     the same pictures as on the Resources page), then the title and an arrow -->
		<section class="ponext list popocks">
			<div class="pohrow">
				<h2>Related Posts</h2>
				<a class="pill seeall" href={i18n.resources}>See All <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
			</div>
			<div class="popock">
				{#each related as r (r.slug)}
					<a class="popk" href={i18n.post(r.slug)}>
						<span class="pic">
							<img class="polt" src="/images/cards/{r.slug}.png" alt="" width="960" height="720" loading="lazy" />
							<img class="podk" src="/images/cards/{r.slug}-dark.png" alt="" width="960" height="720" loading="lazy" />
						</span>
						<div class="txt">
							<h3>{r.title}</h3>
							<svg aria-hidden="true"><use href="#i-arrow" /></svg>
						</div>
					</a>
				{/each}
			</div>
		</section>

		<section class="pocom" id="comments">
			<h2>Comments</h2>
			<textarea rows="1" placeholder="Write a comment..." aria-label="Write a comment..."></textarea>
		</section>
	</div>

	<div class="powheel" aria-hidden="true">
		<div class="disc"></div>
		<div class="ball"></div>
		<div class="star"><svg viewBox="34 35 442 259" aria-hidden="true"><use href="#stellar-mark" /></svg></div>
		<div class="ptr"></div>
	</div>
</div>

<style>
	/* ---------- Post page: the prototype's post CSS (handoff/2026-12-07-site-prototype, identical in the five post files).
	   The prototype's short token names are mapped to the site's tokens here; the rules below are copied as they are. */
	.po { --ink: var(--color-ink); --ink-2: var(--color-ink-muted); --card: var(--color-card); --card-line: var(--color-card-line); --brand: var(--color-brand); --brand-tint: var(--color-brand-tint); }

	.po { padding: 92px 0 80px; }
	.powrap { max-width: 1180px; margin: 0 auto; padding: 0 24px; container-type: inline-size; }
	.poart { max-width: 720px; font: 400 18px/1.68 var(--font-body); color: var(--ink); }
	.poart p { margin: 0 0 1.1em; } .poart ul { margin: 0 0 1.2em; padding-left: 1.2em; } .poart li { margin: .35em 0; }
	.poart h2 { font: 800 clamp(26px, 2.7cqw, 32px)/1.18 var(--font-head); letter-spacing: -.015em; margin: 2.1em 0 .7em; color: var(--ink); scroll-margin-top: 110px; }
	.pointro p:first-child { font: 500 clamp(19px, 1.9cqw, 23px)/1.5 var(--font-body); }
	.pohead h1 { font: 800 clamp(34px, 5.2cqw, 64px)/1.04 var(--font-head); letter-spacing: -.028em; margin: 0; }
	.pofaq { margin: 72px 0 0; }
	.pofaq h2 { font: 800 clamp(28px, 3.2cqw, 40px)/1.1 var(--font-head); letter-spacing: -.02em; margin: 0 0 24px; color: var(--ink); }
	.poq { border-top: 1px solid var(--card-line); }
	.poq:last-child { border-bottom: 1px solid var(--card-line); }
	.poq summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 24px; align-items: center; padding: 20px 0; font: 700 clamp(17px, 1.6cqw, 20px)/1.3 var(--font-head); color: var(--ink); }
	.poq summary::-webkit-details-marker { display: none; }
	.poq summary::after { content: ""; flex: none; width: 12px; height: 12px; border-right: 2.5px solid var(--brand); border-bottom: 2.5px solid var(--brand); transform: rotate(45deg); transition: transform .3s; margin-right: 6px; }
	.poq[open] summary::after { transform: rotate(-135deg); }
	.poq > div { padding: 0 0 20px; font: 400 17px/1.65 var(--font-body); color: var(--ink-2); max-width: 760px; }
	.poq > div p { margin: 0 0 .7em; }
	.ponext { margin-top: 72px; }
	/* the prototype's .pill, with the site's button red (brand-field, as every other pill here) */
	.pill { display: inline-flex; align-items: center; font: 600 1.25cqw var(--font-body); border-radius: 999px; background: var(--color-brand-field); color: #fff; text-decoration: none; white-space: nowrap; width: max-content; }
	.pill.seeall { font-size: 15px; padding: 10px 18px; min-height: 40px; gap: 8px; } .pill.seeall svg { width: 16px; height: 16px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
	.ponext.list .pohrow { display: flex; justify-content: space-between; align-items: center; gap: 24px; margin-bottom: 8px; }
	.ponext.list h2 { font: 800 clamp(28px, 3.2cqw, 40px)/1.1 var(--font-head); letter-spacing: -.02em; margin: 0; color: var(--ink); }
	@media (max-width: 720px) { .po { padding-top: 76px; } .poart { font-size: 17px; } }
	.pobyline { display: flex; align-items: center; gap: 12px; font: 500 14px var(--font-body); color: var(--ink-2); margin-bottom: 22px; position: relative; }
	.poavatar { width: 40px; height: 40px; border-radius: 50%; background: var(--brand); color: #fff; display: grid; place-items: center; font: 800 17px var(--font-head); flex: none; }
	.poname { color: var(--ink); font-weight: 600; }
	.podate::before { content: "\00b7"; margin-right: 12px; opacity: .6; }
	.pomore { margin-left: auto; position: relative; }
	.pomore summary { list-style: none; cursor: pointer; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: var(--ink-2); transition: background .2s, color .2s; }
	.pomore summary::-webkit-details-marker { display: none; }
	.pomore summary:hover, .pomore[open] summary { background: var(--brand-tint); color: var(--brand); }
	.pomore summary svg { width: 20px; height: 20px; }
	.pomore > div { position: absolute; right: 0; top: 44px; background: var(--card); border: 1px solid var(--card-line); border-radius: 12px; padding: 6px; box-shadow: 0 16px 40px rgba(0,0,0,.14); z-index: 6; min-width: 160px; }
	.pomore > div a { display: block; padding: 10px 14px; border-radius: 8px; color: var(--ink); text-decoration: none; font: 600 14px var(--font-body); }
	.pomore > div a:hover { background: var(--brand-tint); color: var(--brand); }
	.poshare { display: flex; gap: 8px; margin-top: 48px; padding-top: 22px; border-top: 1px solid var(--card-line); }
	.poshare a, .poshare button { all: unset; cursor: pointer; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--ink); border: 1px solid var(--card-line); transition: background .2s, color .2s, border-color .2s; box-sizing: border-box; }
	.poshare a:hover, .poshare button:hover, .poshare button.done { background: var(--brand); border-color: var(--brand); color: #fff; }
	.poshare a:focus-visible, .poshare button:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
	.poshare svg { width: 18px; height: 18px; }
	.postats { display: flex; align-items: center; gap: 22px; margin-top: 18px; padding: 18px 0; border-top: 1px solid var(--card-line); border-bottom: 1px solid var(--card-line); font: 500 14px var(--font-body); color: var(--ink-2); }
	.postats > * { display: inline-flex; align-items: center; gap: 7px; } .postats a { color: inherit; text-decoration: none; } .postats a:hover { color: var(--brand); }
	.postats svg { width: 18px; height: 18px; }
	.polike { all: unset; cursor: pointer; margin-left: auto; color: var(--brand); display: inline-flex; width: 36px; height: 36px; border-radius: 50%; place-items: center; justify-content: center; transition: background .2s, transform .2s; }
	.polike:hover { background: var(--brand-tint); } .polike[aria-pressed="true"] svg { fill: var(--brand); } .polike:active { transform: scale(1.2); }
	.polike:focus-visible { outline: 2px solid var(--brand); outline-offset: 3px; }
	.pocom { margin-top: 64px; }
	.pocom h2 { font: 800 clamp(24px, 2.6cqw, 32px)/1.1 var(--font-head); letter-spacing: -.02em; margin: 0 0 18px; color: var(--ink); }
	.pocom textarea { display: block; width: 100%; box-sizing: border-box; min-height: 64px; padding: 18px 20px; border: 1.5px solid var(--card-line); border-radius: 16px; background: var(--card); color: var(--ink); font: 400 16px/1.5 var(--font-body); resize: vertical; transition: border-color .2s, box-shadow .2s; }
	.pocom textarea::placeholder { color: var(--ink-2); }
	.pocom textarea:focus { outline: 0; border-color: var(--brand); box-shadow: 0 0 0 4px var(--brand-tint); }
	@media (prefers-reduced-motion: reduce) { .po *, .po *::before, .po *::after { animation: none !important; transition: none !important; } }

	.po-10 .pohead { position: relative; padding: 48px 0 24px; }
	.po-10 .pohero { position: relative; border-radius: 24px; overflow: hidden; background: #fff; box-shadow: 0 24px 60px rgba(0,0,0,.14); }
	.po-10 .pohero h1 { margin: 0; padding: 46px 56px 20px; text-align: center; color: #141a16; font: 800 clamp(28px, 3.5cqw, 50px)/1.08 var(--font-head); letter-spacing: -.02em; }
	.po-10 .pohero :global(.poimg) { position: relative; }
	.po-10 .pohero :global(.poimg)::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 72px; background: linear-gradient(#fff, rgba(255,255,255,0)); z-index: 1; }
	.po-10 .pohero :global(img) { display: block; width: 100%; height: auto; }
	.po-10 .pohero :global(.podk) { display: none; }
	.po-10 .poshare { margin-top: 48px; }
	.po-10 .poart h3 { font: 800 clamp(19px, 1.6cqw, 22px)/1.3 var(--font-head); letter-spacing: -.01em; margin: 30px 0 10px; color: var(--ink); }
	/* Reading layout (2026-12-07): white card as wide as the page grid (1180px), one centred 840px column, 18px/27px text, a full line between paragraphs */
	.po-10 .popaper { max-width: 1180px; margin: 0 auto; padding: 56px 170px 48px; box-sizing: border-box; background: #fff; border-radius: 28px; box-shadow: 0 1px 2px rgba(0,0,0,.04), 0 20px 50px rgba(0,0,0,.06); container-type: inline-size; }
	.po-10 .popaper .pohead { padding: 0 0 6px; }
	.po-10 .popaper .pohead .pobyline { margin-bottom: 26px; }
	.po-10 .popaper .pohero { border-radius: 0; overflow: visible; background: transparent; box-shadow: none; }
	.po-10 .popaper .pohero h1 { padding: 0 0 30px; text-align: left; color: var(--ink); font: 700 clamp(30px, 3.8cqw, 44px)/1.2 var(--font-head); letter-spacing: -.018em; }
	.po-10 .popaper .pohero :global(.poimg)::before { display: none; }
	.po-10 .popaper .poart { max-width: none; margin-top: 34px; font: 400 18px/1.5 var(--font-body); }
	.po-10 .popaper .poart p { margin: 0 0 27px; }
	.po-10 .popaper .pointro p:first-child { font: 400 18px/1.5 var(--font-body); }
	.po-10 .popaper .poart ul { margin: 0 0 27px; padding-left: 1.4em; } .po-10 .popaper .poart li { margin: 0; line-height: 1.5; }
	.po-10 .popaper .poart h2 { font: 700 28px/1.25 var(--font-head); letter-spacing: -.012em; margin: 44px 0 20px; padding-left: 16px; border-left: 5px solid var(--brand); }
	.po-10 .popaper .poart h3 { font: 700 20px/1.3 var(--font-head); margin: 30px 0 12px; }
	.po-10 .popaper .pofaq { margin-top: 56px; } .po-10 .popaper .pofaq h2 { font: 700 28px/1.2 var(--font-head); margin-bottom: 20px; }
	.po-10 .popaper .poq summary { font: 600 18px/1.4 var(--font-head); }
	.po-10 .popaper .poshare, .po-10 .popaper .postats { max-width: none; }
	.po-10 .popocks { max-width: 1180px; margin: 56px auto 0; }
	.po-10 .pocom { max-width: 1180px; margin-left: auto; margin-right: auto; }
	@media (max-width: 720px) { .po-10 .popaper { padding: 28px 20px 28px; border-radius: 20px; } .po-10 .popaper .pohero h1 { font-size: 27px; padding-bottom: 20px; } .po-10 .popaper .poart { font-size: 17px; margin-top: 26px; } .po-10 .popaper .poart p, .po-10 .popaper .poart ul { margin-bottom: 24px; } .po-10 .popaper .poart h2 { font-size: 24px; margin: 36px 0 16px; } }
	@media (max-width: 720px) { .po-10 .pohero { border-radius: 18px; } .po-10 .pohero h1 { padding: 26px 18px 12px; font-size: 24px; } .po-10 .pohero :global(.poimg)::before { height: 40px; } }
	.po-10 .pohead .pobyline { margin-bottom: 20px; }
	.po-10 .pobyline { position: relative; }
	.po-10 .poshare, .po-10 .postats { max-width: 720px; }
	.po-10 .poart { margin-top: 40px; }
	.po-10 .poart h2 { padding-left: 18px; border-left: 6px solid var(--brand); }
	.po-10 .posec:nth-child(even) h2 { border-color: var(--ink); }
	.po-10 .popocks .pohrow { margin-bottom: 24px; }
	.po-10 .popock { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
	.po-10 .popk { position: relative; display: grid; grid-template-rows: auto 1fr; border-radius: 22px; background: var(--card); border: 1px solid var(--card-line); color: var(--ink); text-decoration: none; font: 800 clamp(17px, 1.45cqw, 20px)/1.25 var(--font-head); letter-spacing: -.01em; overflow: hidden; transition: transform .3s, box-shadow .3s; }
	/* the picture: 4:3 like the Resources page cards, on the same confetti backdrop; the light picture multiplies onto it, dark mode swaps in the dark twin */
	.po-10 .popk .pic { position: relative; display: block; aspect-ratio: 4 / 3; overflow: hidden; background: url('/images/cards/confetti.svg') center / cover no-repeat, radial-gradient(120% 95% at 72% 0%, #ffffff 0%, #fff8f8 45%, #ffeff0 100%); }
	.po-10 .popk .pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
	.po-10 .popk .pic .polt { mix-blend-mode: multiply; }
	.po-10 .popk .pic .podk { display: none; }
	:global(:root[data-theme='dark']) .po-10 .popk .pic { background: url('/images/cards/confetti-dark.svg') center / cover no-repeat, radial-gradient(120% 95% at 72% 0%, #3d1519 0%, #2a1c20 45%, #1d2026 100%); }
	:global(:root[data-theme='dark']) .po-10 .popk .pic .polt { display: none; }
	:global(:root[data-theme='dark']) .po-10 .popk .pic .podk { display: block; }
	@media not (prefers-color-scheme: light) {
		:global(:root:not([data-theme])) .po-10 .popk .pic { background: url('/images/cards/confetti-dark.svg') center / cover no-repeat, radial-gradient(120% 95% at 72% 0%, #3d1519 0%, #2a1c20 45%, #1d2026 100%); }
		:global(:root:not([data-theme])) .po-10 .popk .pic .polt { display: none; }
		:global(:root:not([data-theme])) .po-10 .popk .pic .podk { display: block; }
	}
	.po-10 .popk .txt { display: grid; align-content: space-between; gap: 14px; padding: 18px 20px 20px; }
	.po-10 .popk h3 { margin: 0; font: inherit; }
	.po-10 .popk .txt svg { width: 22px; height: 22px; color: var(--brand); stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s; }
	.po-10 .popk:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,0,0,.16); }
	.po-10 .popk:hover .pic img { transform: scale(1.05); }
	.po-10 .popk:hover .txt svg { transform: translateX(4px); }
	@media (max-width: 720px) { .po-10 .popock { grid-template-columns: 1fr 1fr; gap: 10px; } .po-10 .popk { border-radius: 18px; font-size: 15px; } .po-10 .popk .txt { padding: 12px 14px 14px; gap: 10px; } .po-10 .popk .txt svg { width: 18px; height: 18px; } }
	.po-10 .powheel { position: fixed; right: 28px; bottom: 28px; width: 132px; height: 132px; z-index: 5; filter: drop-shadow(0 16px 30px rgba(0,0,0,.35)); }
	.po-10 .powheel .disc { position: absolute; inset: 0; border-radius: 50%; background: repeating-conic-gradient(var(--brand) 0 10deg, #141216 10deg 20deg); border: 6px solid #2a1b1d; transform: rotate(calc(var(--prog, 0) * 720deg)); transition: transform .25s linear; }
	.po-10 .powheel .disc::after { content: ""; position: absolute; inset: 30%; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #3a2a2d, #141216 70%); box-shadow: 0 0 0 3px #c9a25a; }
	.po-10 .powheel .ball { position: absolute; left: 50%; top: 10px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #fff, #c9c9c9 60%, #777); box-shadow: 0 2px 4px rgba(0,0,0,.5); }
	.po-10 .powheel .ptr { position: absolute; left: 50%; top: -8px; width: 0; height: 0; margin-left: -8px; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 14px solid var(--brand); }
	.po-10 .powheel .star { position: absolute; inset: 36%; color: #fff; display: grid; place-items: center; } .po-10 .powheel .star svg { width: 100%; height: auto; fill: currentColor; }
	@media (max-width: 720px) { .po-10 .powheel { width: 84px; height: 84px; right: 16px; bottom: 16px; } }

	/* Dark: the prototype's [data-theme="dark"] rules, in the two cases where this site is dark (see the `dark:` variant in app.css):
	   the visitor chose dark, or chose nothing on a system set to dark. */
	:global(:root[data-theme='dark']) .po-10 .pohero { background: transparent; box-shadow: none; }
	:global(:root[data-theme='dark']) .po-10 .pohero h1 { color: var(--ink); }
	:global(:root[data-theme='dark']) .po-10 .pohero :global(.poimg)::before { display: none; }
	:global(:root[data-theme='dark']) .po-10 .pohero :global(.polt) { display: none; }
	:global(:root[data-theme='dark']) .po-10 .pohero :global(.podk) { display: block; }
	:global(:root[data-theme='dark']) .po-10 .popaper { background: var(--card); box-shadow: 0 20px 50px rgba(0,0,0,.35); }
	@media not (prefers-color-scheme: light) {
		:global(:root:not([data-theme])) .po-10 .pohero { background: transparent; box-shadow: none; }
		:global(:root:not([data-theme])) .po-10 .pohero h1 { color: var(--ink); }
		:global(:root:not([data-theme])) .po-10 .pohero :global(.poimg)::before { display: none; }
		:global(:root:not([data-theme])) .po-10 .pohero :global(.polt) { display: none; }
		:global(:root:not([data-theme])) .po-10 .pohero :global(.podk) { display: block; }
		:global(:root:not([data-theme])) .po-10 .popaper { background: var(--card); box-shadow: 0 20px 50px rgba(0,0,0,.35); }
	}
</style>
