<script lang="ts">
	import { useI18n } from '../i18n';

	const i18n = useI18n();
	const t = $derived(i18n.t.models);

	// Text can carry *bold* (shown in the brand red) and ~italic~ parts, and \n for a line break.
	function parts(text: string) {
		return text.split(/(\*[^*]+\*|~[^~]+~|\n)/).filter(Boolean);
	}

	const selfRows = $derived(t.rows.filter((r) => r.self));
	const guidedRows = $derived(t.rows.filter((r) => !r.self));

	// Shared looks (sizes follow the width of the page: --u is 1% of it, capped; phones use their own, bigger sizes)
	const sec =
		'grid justify-items-center gap-[calc(var(--u)*3.4)] px-[5cqw] pt-[calc(var(--u)*6.5)] pb-[calc(var(--u)*7)] max-[720px]:gap-[9cqw] max-[720px]:pt-[14cqw] max-[720px]:pb-[16cqw]';
	const shead = 'grid max-w-[calc(var(--u)*60)] justify-items-center gap-[calc(var(--u)*1.2)] text-center max-[720px]:max-w-none max-[720px]:gap-[3.5cqw]';
	const h2 =
		'm-0 font-head font-extrabold tracking-[-0.02em] leading-[1.1] text-[length:max(26px,calc(var(--u)*3.3))] max-[720px]:text-[length:max(28px,8.5cqw)]';
	const lead =
		'm-0 max-w-[calc(var(--u)*52)] text-[length:max(16px,calc(var(--u)*1.3))] leading-[1.6] max-[720px]:max-w-none max-[720px]:text-[length:max(16px,4cqw)]';
	const cards = 'grid w-full max-w-[calc(var(--u)*64)] gap-[calc(var(--u)*1.4)] max-[720px]:max-w-none max-[720px]:grid-cols-1 max-[720px]:gap-[4cqw]';
	const card =
		'grid min-w-0 content-start justify-items-center gap-[calc(var(--u)*1.1)] rounded-[calc(var(--u)*1.3)] bg-tile px-[calc(var(--u)*2.8)] pt-[calc(var(--u)*3)] pb-[calc(var(--u)*3.2)] text-center shadow-[0_10px_30px_rgb(0_0_0/.06),0_1px_0_var(--color-card-line)] max-[720px]:gap-[3.5cqw] max-[720px]:rounded-[4.5cqw] max-[720px]:px-[6cqw] max-[720px]:pt-[9cqw] max-[720px]:pb-[10cqw]';
	const cardIc =
		'mb-[calc(var(--u)*0.5)] inline-grid size-[calc(var(--u)*4)] flex-none place-items-center rounded-[calc(var(--u)*1.1)] bg-brand-tint max-[720px]:mb-[1cqw] max-[720px]:size-[12cqw] max-[720px]:rounded-[3.4cqw]';
	const cardIcSvg = 'size-[calc(var(--u)*2)] fill-none stroke-brand stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-[720px]:size-[6cqw]';
	const cardP =
		'm-0 max-w-[calc(var(--u)*26)] text-[length:max(15px,calc(var(--u)*1.15))] leading-[1.6] text-ink-muted [overflow-wrap:anywhere] max-[720px]:max-w-none max-[720px]:text-[length:max(16px,4cqw)]';
	const dockIc =
		'inline-grid size-[calc(var(--u)*2.6)] flex-none place-items-center rounded-[calc(var(--u)*0.7)] bg-brand-field max-[720px]:size-[8cqw] max-[720px]:rounded-[2.2cqw]';
	const dockIcSvg = 'size-[calc(var(--u)*1.4)] fill-none stroke-white stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-[720px]:size-[4.2cqw]';
</script>

{#snippet rich(text: string)}{#each parts(text) as p, i (i)}{#if p === '\n'}<br />{:else if p.startsWith('*')}<b class="font-bold text-brand [.on-brand_&]:text-white">{p.slice(1, -1)}</b>{:else if p.startsWith('~')}<em>{p.slice(1, -1)}</em>{:else}{p}{/if}{/each}{/snippet}

<section id="models" class="@container overflow-hidden bg-surface text-ink [--u:min(1cqw,16px)]">
	<!-- Red hero: slow rings and a big faded star behind the title -->
	<div
		class="on-brand relative isolate overflow-hidden bg-brand-field px-[5cqw] pt-[calc(var(--u)*8)] pb-[15cqw] text-center text-white max-[720px]:px-[6cqw] max-[720px]:pt-[calc(env(safe-area-inset-top)+26cqw)] max-[720px]:pb-[34cqw]"
	>
		<svg class="rings pointer-events-none absolute top-[82%] left-1/2 z-0 size-[120cqw] -translate-x-1/2 -translate-y-1/2 overflow-visible max-[720px]:top-[60%] max-[720px]:size-[210cqw]" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
			<g class="rip"><circle r="70" /><circle r="70" /><circle r="70" /><circle r="70" /><circle r="70" /><circle r="70" /></g>
			<g class="orb a"><circle r="54" class="dash" /></g>
			<g class="orb b"><circle r="82" class="dash" /></g>
			<g class="orb c"><circle r="30" class="thin" /></g>
		</svg>
		<svg viewBox="34 35 442 259" class="pointer-events-none absolute top-full left-1/2 z-0 h-auto w-[50cqw] -translate-x-1/2 -translate-y-[58%] fill-white opacity-[0.13] max-[720px]:w-[110%] max-[720px]:-translate-y-[62%]" aria-hidden="true"><use href="#stellar-mark" /></svg>
		<div class="relative z-[1] grid justify-items-center gap-[calc(var(--u)*1.6)] max-[720px]:gap-[5cqw]">
			<h1 class="m-0 font-head text-[length:max(34px,calc(var(--u)*4.8))] leading-[1.05] font-extrabold tracking-[-0.025em] text-balance max-[720px]:text-[length:max(36px,11cqw)]">{t.title}</h1>
			<p class="m-0 max-w-[calc(var(--u)*46)] text-[length:max(17px,calc(var(--u)*1.45))] leading-[1.6] text-white/90 max-[720px]:max-w-none max-[720px]:text-[length:max(17px,4.2cqw)]">
				{@render rich(t.leads[0])}<br />{@render rich(t.leads[1].replace('\n', ' '))}
			</p>
		</div>
	</div>

	<!-- The two models -->
	<div class="{sec} bg-surface">
		<div class={shead}>
			<span class="inline-grid size-[calc(var(--u)*3)] place-items-center rounded-full bg-brand-tint max-[720px]:size-[10cqw]" aria-hidden="true">
				<svg viewBox="34 35 442 259" class="h-auto w-[64%] overflow-visible fill-brand"><use href="#stellar-mark" /></svg>
			</span>
			<h2 class={h2}>{@render rich(t.leads[2])}</h2>
		</div>
		<div class="{cards} grid-cols-2">
			{#each [{ m: t.self, id: 'self', ic: 'i-people' }, { m: t.guided, id: 'guided', ic: 'i-compass' }] as { m, id, ic } (id)}
				<article {id} class={card}>
					<span class={cardIc}><svg class={cardIcSvg} aria-hidden="true"><use href="#{ic}" /></svg></span>
					<h3 class="m-0 font-head text-[length:max(20px,calc(var(--u)*1.6))] leading-[1.2] font-bold tracking-[-0.01em] max-[720px]:text-[length:max(22px,5.6cqw)]">{m.name}</h3>
					{#each m.text as para (para)}
						<p class={cardP}>{@render rich(para)}</p>
					{/each}
				</article>
			{/each}
		</div>
	</div>

	<!-- When to choose which -->
	<div class="{sec} bg-tile">
		<div class="grid w-full max-w-[calc(var(--u)*64)] grid-cols-[1fr_1.15fr] items-start gap-[calc(var(--u)*5)] max-[720px]:max-w-none max-[720px]:grid-cols-1 max-[720px]:gap-[8cqw]">
			<div class="sticky top-[calc(var(--u)*7)] grid gap-[calc(var(--u)*1.2)] max-[720px]:static max-[720px]:gap-[3cqw]">
				<h2 class={h2}>{t.chooseTitle}</h2>
				<p class="{lead} max-w-[calc(var(--u)*30)] text-ink-muted">{t.chooseText}</p>
			</div>
			<div class="grid gap-[calc(var(--u)*0.8)] max-[720px]:gap-[3cqw]">
				{#each [{ m: t.self, rows: selfRows, ic: 'i-people' }, { m: t.guided, rows: guidedRows, ic: 'i-compass' }] as { m, rows, ic } (m.name)}
					<h4 class="m-0 pt-[calc(var(--u)*1.2)] pb-[calc(var(--u)*0.4)] font-head text-[length:max(13px,calc(var(--u)*1.2))] leading-[1.3] font-bold tracking-[0.06em] text-link uppercase first:pt-0 max-[720px]:pt-[4cqw] max-[720px]:pb-[1cqw] max-[720px]:text-[length:max(13px,3.6cqw)]">{t.chooseIf(m.name)}</h4>
					<ul class="m-0 grid list-none gap-[calc(var(--u)*0.8)] p-0 max-[720px]:gap-[3cqw]">
						{#each rows as r (r.text)}
							<li class="grid grid-cols-[auto_1fr_auto] items-center gap-[calc(var(--u)*1.1)] rounded-[calc(var(--u)*0.9)] bg-surface py-[calc(var(--u)*1.1)] pr-[calc(var(--u)*1.1)] pl-[calc(var(--u)*1.4)] text-[length:max(15px,calc(var(--u)*1.2))] leading-[1.4] font-semibold text-ink transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgb(0_0_0/.07)] motion-reduce:transition-none max-[720px]:gap-[3cqw] max-[720px]:rounded-[3cqw] max-[720px]:py-[4cqw] max-[720px]:pr-[3.5cqw] max-[720px]:pl-[4.5cqw] max-[720px]:text-[length:max(15px,3.9cqw)]">
								<svg class="size-[calc(var(--u)*1.5)] fill-none stroke-brand stroke-[2.6] [stroke-linecap:round] [stroke-linejoin:round] max-[720px]:size-[4.6cqw]" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check" /></svg>
								<span>{r.text}</span>
								<span class="inline-grid size-[calc(var(--u)*2.6)] place-items-center rounded-[calc(var(--u)*0.7)] bg-tile max-[720px]:size-[8cqw] max-[720px]:rounded-[2.2cqw]" aria-hidden="true">
									<svg class="size-[calc(var(--u)*1.4)] fill-none stroke-brand stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-[720px]:size-[4.2cqw]"><use href="#{ic}" /></svg>
								</span>
							</li>
						{/each}
					</ul>
				{/each}
			</div>
		</div>
	</div>

	<!-- Hybrid approach, and where to go next -->
	<div class="{sec} on-brand bg-brand-field">
		<div class={shead}>
			<h2 class="{h2} text-white">{t.hybridTitle}</h2>
			<p class="{lead} text-white/90">{t.hybridText}</p>
		</div>
		<div class="{cards} grid-cols-[2fr_1fr] items-stretch">
			<div class="{card} content-center justify-items-stretch !p-[calc(var(--u)*3)] text-left max-[720px]:!px-[6cqw] max-[720px]:!py-[8cqw] !bg-surface">
				<div class="track grid grid-cols-[auto_1fr_auto] items-center gap-[calc(var(--u)*1.4)] max-[720px]:grid-cols-1 max-[720px]:justify-items-center max-[720px]:gap-[4cqw]" aria-hidden="true">
					<span class="inline-flex items-center gap-[calc(var(--u)*0.8)] font-head text-[length:max(14px,calc(var(--u)*1.15))] font-bold whitespace-nowrap text-ink max-[720px]:gap-[2.4cqw] max-[720px]:text-[length:max(15px,3.8cqw)]">
						<span class={dockIc}><svg class={dockIcSvg}><use href="#i-compass" /></svg></span>{t.guided.name}
					</span>
					<span class="line relative h-1 rounded bg-card-line max-[720px]:h-[30cqw] max-[720px]:w-1">
						<i class="fill absolute top-0 bottom-0 left-0 rounded bg-brand-field"></i>
						<i class="ball absolute top-1/2 left-0 size-[calc(var(--u)*1.5)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-field shadow-[0_0_0_calc(var(--u)*0.4)_var(--color-brand-tint)] max-[720px]:size-[4.5cqw] max-[720px]:shadow-[0_0_0_1.2cqw_var(--color-brand-tint)]"></i>
					</span>
					<span class="inline-flex items-center gap-[calc(var(--u)*0.8)] font-head text-[length:max(14px,calc(var(--u)*1.15))] font-bold whitespace-nowrap text-ink max-[720px]:gap-[2.4cqw] max-[720px]:text-[length:max(15px,3.8cqw)]">
						<span class={dockIc}><svg class={dockIcSvg}><use href="#i-people" /></svg></span>{t.self.name}
					</span>
				</div>
			</div>

			<div
				class="relative grid min-w-0 content-start justify-items-start gap-[calc(var(--u)*1)] overflow-hidden rounded-[calc(var(--u)*1.3)] bg-[linear-gradient(160deg,var(--color-surface),var(--color-brand-tint))] px-[calc(var(--u)*2.8)] pt-[calc(var(--u)*3)] pb-[calc(var(--u)*3.2)] text-left text-ink shadow-[0_14px_34px_rgb(0_0_0/.14)] max-[720px]:gap-[3cqw] max-[720px]:rounded-[4.5cqw] max-[720px]:px-[6cqw] max-[720px]:pt-[9cqw] max-[720px]:pb-[10cqw]"
			>
				<h3 class="m-0 font-head text-[length:max(22px,calc(var(--u)*1.7))] leading-[1.2] font-bold text-link max-[720px]:text-[length:max(24px,6cqw)]">{t.nextTitle}</h3>
				<p class="{cardP} max-[720px]:!max-w-full">{t.nextText}</p>
				<a
					href={i18n.contact}
					class="relative z-[1] mt-[calc(var(--u)*0.8)] inline-flex min-h-[52px] w-max items-center gap-[calc(var(--u)*0.7)] rounded-full bg-brand-field px-[calc(var(--u)*2.2)] py-[calc(var(--u)*1.1)] text-[length:max(15px,calc(var(--u)*1.3))] leading-none font-bold whitespace-nowrap text-white no-underline shadow-[0_10px_24px_rgb(232_32_42/.28)] transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:brightness-110 active:scale-95 motion-reduce:transition-none max-[720px]:mt-[2.5cqw] max-[720px]:gap-[2.2cqw] max-[720px]:px-[7cqw] max-[720px]:py-[3.8cqw] max-[720px]:text-[length:max(16px,4.3cqw)]"
				>
					{t.nextCta}
					<svg class="size-4" aria-hidden="true"><use href="#i-arrow" /></svg>
				</a>
				<svg viewBox="34 35 442 259" class="pointer-events-none absolute -right-[22%] -bottom-[14%] h-auto w-[70%] fill-brand opacity-[0.16] max-[720px]:-right-[28%] max-[720px]:-bottom-[10%] max-[720px]:w-[80%]" aria-hidden="true"><use href="#stellar-mark" /></svg>
			</div>
		</div>
	</div>
</section>

<style>
	/* Hero rings: ripples grow out of the bottom centre while two dashed rings turn slowly */
	.rings circle {
		fill: none;
		stroke: #fff;
		stroke-width: 1.5px;
		vector-effect: non-scaling-stroke;
		transform-box: fill-box;
		transform-origin: center;
	}
	.rip circle {
		opacity: 0;
		animation: ripple 36s linear infinite;
	}
	.rip circle:nth-child(2) { animation-delay: -6s; }
	.rip circle:nth-child(3) { animation-delay: -12s; }
	.rip circle:nth-child(4) { animation-delay: -18s; }
	.rip circle:nth-child(5) { animation-delay: -24s; }
	.rip circle:nth-child(6) { animation-delay: -30s; }
	.orb { transform-origin: 0 0; }
	.orb.a { animation: spin 160s linear infinite; }
	.orb.b { animation: spin 110s linear infinite reverse; }
	.orb.c { animation: spin 70s linear infinite; }
	.dash { opacity: 0.12; stroke-dasharray: 3 5; stroke-linecap: round; }
	.orb.a .dash { stroke-dasharray: 2 7; }
	.thin { opacity: 0.1; stroke-width: 1px; }

	/* Hybrid line: the red fill and the dot travel from one model to the other (sideways on desktop, downward on phones) */
	.fill { width: 0; animation: fill-x 6s cubic-bezier(0.5, 0, 0.3, 1) infinite; }
	.ball { animation: ball-x 6s cubic-bezier(0.5, 0, 0.3, 1) infinite; }

	@keyframes ripple {
		0% { transform: scale(0.18); opacity: 0; }
		10% { opacity: 0.2; }
		60% { opacity: 0.07; }
		100% { transform: scale(1.3); opacity: 0; }
	}
	@keyframes spin { to { transform: rotate(360deg); } }
	@keyframes fill-x {
		0%, 8% { width: 0; }
		65%, 92% { width: 100%; }
		100% { width: 100%; opacity: 0; }
	}
	@keyframes ball-x {
		0%, 8% { left: 0; }
		65%, 92% { left: 100%; }
		100% { left: 100%; opacity: 0; }
	}
	@keyframes fill-y {
		0%, 8% { height: 0; }
		65%, 92% { height: 100%; }
		100% { height: 100%; opacity: 0; }
	}
	@keyframes ball-y {
		0%, 8% { top: 0; }
		65%, 92% { top: 100%; }
		100% { top: 100%; opacity: 0; }
	}
	@media (max-width: 720px) {
		.fill { width: 100%; height: 0; bottom: auto; animation-name: fill-y; }
		.ball { left: 50%; top: 0; animation-name: ball-y; }
	}
	@media (prefers-reduced-motion: reduce) {
		.rip circle, .orb, .fill, .ball { animation: none; }
		.fill { width: 100%; }
		.ball { left: 100%; }
	}
</style>
