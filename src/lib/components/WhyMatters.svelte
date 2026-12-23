<script lang="ts">
	import { onMount } from 'svelte';

	import { useI18n } from '../i18n';

	const i18n = useI18n();
	const t = $derived(i18n.t.why);

	// Four cards, fanned out like a hand of playing cards: a red velvet deck, A K Q J of the four suits.
	// tx = how far from the middle, rot = tilt in degrees.
	const LOOKS = [
		{ rank: 'A', suit: 's-spade', tx: -29, rot: -12 },
		{ rank: 'K', suit: 's-heart', tx: -9.7, rot: -4 },
		{ rank: 'Q', suit: 's-club', tx: 9.7, rot: 4 },
		{ rank: 'J', suit: 's-diamond', tx: 29, rot: 12 }
	];
	const CARDS = $derived(t.cards.map((c, k) => ({ ...c, ...LOOKS[k] })));

	// The cards are dealt out when the section scrolls into view (and again if it is scrolled away and back)
	let section: HTMLElement;
	let go = $state(false);
	onMount(() => {
		if (!('IntersectionObserver' in window)) return;
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) go = true;
					else if (e.boundingClientRect.top > 0) go = false;
				}
			},
			{ threshold: 0.35 }
		);
		io.observe(section);
		return () => io.disconnect();
	});
</script>

<section bind:this={section} id="why" class="@container bg-surface pb-[calc(var(--u)*5)] text-ink [--u:min(1cqw,16px)] max-[720px]:pb-[12cqw]">
	<!-- Heading -->
	<div
		class="grid justify-items-center gap-[calc(var(--u)*1.6)] pt-[calc(var(--u)*6)] pr-[max(calc(var(--u)*5),env(safe-area-inset-right))] pb-[var(--u)] pl-[max(calc(var(--u)*5),env(safe-area-inset-left))] text-center max-[720px]:gap-[3cqw] max-[720px]:pt-[12cqw] max-[720px]:pb-[4cqw]"
	>
		<p class="m-0 font-head text-[length:calc(var(--u)*5.2)] leading-none font-extrabold tracking-[-0.01em] text-brand max-[720px]:text-[length:max(30px,9cqw)]">{t.kicker}</p>
		<h2 class="m-0 max-w-[30ch] font-head text-[length:max(22px,calc(var(--u)*3))] leading-[1.1] font-bold tracking-[-0.01em] text-balance max-[720px]:max-w-none max-[720px]:text-[length:max(22px,5.4cqw)]">
			{t.title}
		</h2>
	</div>

	<!-- The hand of cards (on phones: a 2 x 2 grid) -->
	<!-- isolate: the hovered card raises its z-index, and without its own stacking context it would also rise above the fixed nav -->
	<div
		class="relative isolate mx-auto mt-[var(--u)] h-[calc(var(--u)*31)] max-w-[1180px] max-[720px]:mt-[4cqw] max-[720px]:grid max-[720px]:h-auto max-[720px]:grid-cols-2 max-[720px]:gap-[3cqw] max-[720px]:px-[5cqw]"
	>
		{#each CARDS as c, k (c.title)}
			<!-- Outer box: where the card sits in the fan (and the dealing animation). It never moves on hover, so the pointer
			     cannot slip off a lifting card onto its neighbour and flicker. The inner card is what lifts. -->
			<div
				class="group absolute bottom-0 left-1/2 -ml-[calc(var(--u)*9.4)] h-[calc(var(--u)*27)] w-[calc(var(--u)*18.75)] origin-[50%_100%] [transform:translateX(var(--tx))_rotate(var(--rot))] hover:z-10 motion-reduce:animate-none {go ? 'animate-deal' : ''} max-[720px]:relative max-[720px]:bottom-auto max-[720px]:left-auto max-[720px]:m-0 max-[720px]:h-auto max-[720px]:w-auto max-[720px]:animate-none max-[720px]:[transform:none]"
				style="--tx: calc(var(--u) * {c.tx}); --rot: {c.rot}deg; animation-delay: {k * 0.1}s"
			>
				<div
					class="relative grid h-full content-center gap-[calc(var(--u)*0.8)] overflow-hidden rounded-[calc(var(--u)*1.5)] bg-[linear-gradient(160deg,#ff5a60_0%,#e8202a_42%,#7d0a11_100%)] px-[calc(var(--u)*2)] py-[calc(var(--u)*4)] text-center text-white shadow-[0_calc(var(--u)*1.6)_calc(var(--u)*4)_rgb(0_0_0/.28)] transition-[translate,rotate,scale,box-shadow] duration-700 ease-out before:pointer-events-none before:absolute before:inset-0 before:z-[2] before:bg-[linear-gradient(115deg,rgb(255_255_255/.26)_0%,rgb(255_255_255/.26)_16%,transparent_30%)] before:content-[''] group-hover:scale-[1.025] group-hover:[translate:0_calc(var(--u)*-1.1)] group-hover:[rotate:calc(var(--rot)*-0.5)] group-hover:shadow-[0_calc(var(--u)*2)_calc(var(--u)*5)_rgb(0_0_0/.34)] max-[720px]:group-hover:[rotate:0deg] max-[720px]:group-hover:[translate:0_-1cqw] motion-reduce:transition-none motion-reduce:group-hover:[translate:none] motion-reduce:group-hover:[rotate:none] motion-reduce:group-hover:scale-100 max-[720px]:min-h-[64cqw] max-[720px]:gap-[2.5cqw] max-[720px]:rounded-[4cqw] max-[720px]:px-[4cqw] max-[720px]:py-[11cqw] max-[720px]:shadow-[0_4cqw_8cqw_rgb(0_0_0/.2)]"
				>
					<!-- Corner indices, the bottom one upside down like a real card -->
					<span class="absolute top-[calc(var(--u)*0.9)] left-[calc(var(--u)*0.9)] z-[1] grid justify-items-center gap-[2px] font-head text-[length:max(18px,calc(var(--u)*2.2))] leading-none font-extrabold max-[720px]:top-[3cqw] max-[720px]:left-[3cqw] max-[720px]:text-[length:max(18px,5.4cqw)]" aria-hidden="true">
						{c.rank}<svg class="size-[max(12px,calc(var(--u)*1.4))] fill-current max-[720px]:size-[max(12px,3.4cqw)]"><use href="#{c.suit}" /></svg>
					</span>
					<span class="absolute right-[calc(var(--u)*0.9)] bottom-[calc(var(--u)*0.9)] z-[1] grid rotate-180 justify-items-center gap-[2px] font-head text-[length:max(18px,calc(var(--u)*2.2))] leading-none font-extrabold max-[720px]:right-[3cqw] max-[720px]:bottom-[3cqw] max-[720px]:text-[length:max(18px,5.4cqw)]" aria-hidden="true">
						{c.rank}<svg class="size-[max(12px,calc(var(--u)*1.4))] fill-current max-[720px]:size-[max(12px,3.4cqw)]"><use href="#{c.suit}" /></svg>
					</span>
					<!-- Suit watermark behind the text -->
					<svg class="absolute top-1/2 left-1/2 size-[calc(var(--u)*14.5)] -translate-1/2 fill-current opacity-12 max-[720px]:size-[36cqw]" aria-hidden="true"><use href="#{c.suit}" /></svg>
					<h3 class="relative z-[1] m-0 font-head text-[length:max(22px,calc(var(--u)*2.6))] leading-[0.98] font-extrabold tracking-[-0.03em] max-[720px]:text-[length:max(22px,6cqw)]">{c.title}</h3>
					<p class="relative z-[1] m-0 text-[length:max(14px,calc(var(--u)*1.1))] leading-[1.45] text-white/80 max-[720px]:text-[length:max(14px,3.4cqw)]">{c.text}</p>
				</div>
			</div>
		{/each}
	</div>
</section>
