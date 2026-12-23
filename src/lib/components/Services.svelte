<script lang="ts">
	import { TONES, type Tone } from '../tone';
	import { useI18n } from '../i18n';

	let { tone = 'auto' }: { tone?: Tone } = $props();
	const t = $derived(TONES[tone]);

	const i18n = useI18n();
	const t18 = $derived(i18n.t.services);

	// The six service groups. `inc` = what each group includes (also drawn around the hub in the diagram). The words come from the language files; the icons stay here.
	const ICONS = ['i-pokerchip', 'i-wallet', 'i-chat', 'i-igame', 'i-shield', 'i-screen'];
	const GROUPS = $derived(t18.groups.map((g, k) => ({ ...g, icon: ICONS[k] })));
	// Playing-card corner indices for the desktop panels: red suits in brand red, black suits in the text colour
	const INDEX = [
		{ rank: 'A', suit: 's-spade', red: false },
		{ rank: 'K', suit: 's-heart', red: true },
		{ rank: 'Q', suit: 's-club', red: false },
		{ rank: 'J', suit: 's-diamond', red: true },
		{ rank: '10', suit: 's-spade', red: false },
		{ rank: '9', suit: 's-heart', red: true }
	];

	// One group per slide; `current` is the slide on show (arrows, dots and swiping change it).
	let current = $state(0);
	function go(i: number) {
		current = (i + GROUPS.length) % GROUPS.length;
	}
	let startX: number | null = null;

	// Desktop: the panels are a sticky stack. Each sticks a little lower than the one before, so the earlier panels' top
	// edges peek out above the one on show, and a panel narrows a touch as the next one slides over it. This action sets
	// the nav height (the stack sits below the fixed nav) and, on scroll, each panel's width scale from how far it is covered.
	function stack(node: HTMLElement) {
		const reduce = matchMedia('(prefers-reduced-motion: reduce)');
		let raf = 0;
		const measureNav = () => {
			const nav = document.querySelector('nav');
			node.style.setProperty('--nav-h', `${nav ? Math.round(nav.getBoundingClientRect().height) : 77}px`);
		};
		const update = () => {
			raf = 0;
			const panels = Array.from(node.children) as HTMLElement[];
			const rects = panels.map((p) => p.getBoundingClientRect());
			if (!rects.length || rects[rects.length - 1].bottom < 0 || rects[0].top > innerHeight) return;
			// covered[i]: how much of panel i the next panel has slid over (0 none, 1 all); the scale adds up the panels on top
			let depth = 0;
			for (let i = panels.length - 1; i >= 0; i--) {
				const next = rects[i + 1];
				const covered = next ? Math.min(1, Math.max(0, (rects[i].bottom - next.top) / rects[i].height)) : 0;
				depth = depth * covered + covered; // panels further up only count once the one below has fully covered this one
				panels[i].style.setProperty('--sx', reduce.matches ? '1' : (1 - Math.min(0.14, 0.035 * depth)).toFixed(4));
			}
		};
		const schedule = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		const resize = () => {
			measureNav();
			schedule();
		};
		measureNav();
		update();
		addEventListener('scroll', schedule, { passive: true });
		addEventListener('resize', resize, { passive: true });
		return {
			destroy() {
				cancelAnimationFrame(raf);
				removeEventListener('scroll', schedule);
				removeEventListener('resize', resize);
			}
		};
	}
	function onPointerDown(e: PointerEvent) {
		startX = e.clientX;
	}
	function onPointerUp(e: PointerEvent) {
		if (startX === null) return;
		const dx = e.clientX - startX;
		startX = null;
		if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
	}

	// Where each tile sits around the hub (viewBox 400 x 300).
	// Phones get their own, bigger set: larger tiles and labels, so the diagram fills its box instead of leaving a wide empty margin.
	function nodes(inc: string[], phone: boolean) {
		const n = inc.length;
		const rx = phone ? 112 : 124;
		const ry = phone ? 100 : 96;
		return inc.map((label, k) => {
			const a = -Math.PI / 2 + k * ((Math.PI * 2) / n);
			const x = 200 + Math.cos(a) * rx;
			const y = 150 + Math.sin(a) * ry;
			const w = phone ? Math.max(92, label.length * 9 + 22) : Math.max(80, label.length * 7.2 + 24);
			// a wide label is pulled inward so its box stays inside the drawing (margin 6)
			const cx = Math.min(394 - w / 2, Math.max(6 + w / 2, x));
			return { label, x: +cx.toFixed(1), y: +y.toFixed(1), w, h: phone ? 38 : 32 };
		});
	}
</script>

<!-- The diagram for one group: its items around a hub, joined by dashed lines that flow. phone = the bigger version drawn for phone cards. -->
{#snippet diagram(g: { name: string; text: string; inc: string[]; icon: string }, phone: boolean)}
		<circle cx="200" cy="150" r={phone ? 104 : 96} class="fill-brand opacity-[0.12]" />
		{#each nodes(g.inc, phone) as nd (nd.label)}
			<line x1="200" y1="150" x2={nd.x} y2={nd.y} class="animate-flow fill-none stroke-brand stroke-[1.6] opacity-55 [stroke-dasharray:6_6] motion-reduce:animate-none" />
			<rect x={(nd.x - nd.w / 2).toFixed(1)} y={(nd.y - nd.h / 2).toFixed(1)} width={nd.w} height={nd.h} rx="8" class="fill-sv-tile stroke-sv-chip-line" />
			<text x={nd.x} y={nd.y + (phone ? 5.5 : 4)} text-anchor="middle" class="fill-sv-ink font-body font-semibold {phone ? 'text-[16.5px]' : 'text-[11.5px]'}">{nd.label}</text>
		{/each}
		{#if phone}
			<circle cx="200" cy="150" r="46" class="fill-brand" />
			<svg x="174" y="124" width="52" height="52" viewBox="0 0 24 24"><use href="#{g.icon}" class="fill-none stroke-white stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" /></svg>
		{:else}
			<circle cx="200" cy="150" r="34" class="fill-brand" />
			<svg x="184" y="134" width="32" height="32" viewBox="0 0 24 24"><use href="#{g.icon}" class="fill-none stroke-white stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" /></svg>
		{/if}
{/snippet}

<section
	id="services"
	class="@container grid gap-[calc(var(--u)*3)] {t.section} pt-[calc(var(--u)*6)] pr-[max(calc(var(--u)*5),env(safe-area-inset-right))] pb-[calc(var(--u)*7)] pl-[max(calc(var(--u)*5),env(safe-area-inset-left))] [--u:min(1cqw,16px)] max-[720px]:gap-[6cqw] max-[720px]:pt-[12cqw] max-[720px]:pb-[14cqw]"
>
	<!-- Heading -->
	<div class="grid w-full max-w-[1180px] justify-items-center gap-[calc(var(--u)*1.6)] justify-self-center pb-[var(--u)] text-center max-[720px]:gap-[3cqw]">
		<p class="m-0 font-head text-[length:calc(var(--u)*5.2)] leading-none font-extrabold tracking-[-0.01em] {t.kicker} max-[720px]:text-[length:max(30px,9cqw)]">{t18.kicker}</p>
		<h2 class="m-0 -mt-[calc(var(--u)*0.6)] max-w-[22ch] font-head text-[length:calc(var(--u)*4)] leading-[1.05] font-bold tracking-[-0.01em] text-balance max-[720px]:-mt-[1cqw] max-[720px]:text-[length:max(26px,7cqw)]">
			{t18.title}
		</h2>
		<p class="max-w-[52ch] text-[length:max(15px,calc(var(--u)*1.5))] leading-normal {t.sub} max-[720px]:text-[length:max(15px,3.2cqw)]">
			{t18.sub}
		</p>
	</div>

	<!-- Desktop and tablets: one panel per group, text on one side and the diagram on the other (the sides alternate) -->
	<div class="grid w-full max-w-[1180px] gap-[calc(var(--u)*2)] justify-self-center max-[720px]:hidden" use:stack>
		{#each GROUPS as g, i (g.name)}
			<!-- sticky stack: panel i sticks 12px lower than panel i-1 and paints over it; --sx is set on scroll by the action -->
			<div
				class="relative grid min-w-0 grid-cols-2 items-center gap-[calc(var(--u)*3)] rounded-[calc(var(--u)*2.4)] border border-card-line bg-tile px-[calc(var(--u)*3.4)] py-[calc(var(--u)*3.8)] text-sv-ink shadow-sv sticky origin-top [transform:scaleX(var(--sx,1))] [top:calc(var(--nav-h,77px)+var(--u)*1.4+var(--i)*12px)] [z-index:calc(var(--i)+1)]"
				style="--i: {i}"
			>
				<!-- Corner indices, the bottom one upside down like a real playing card -->
				{#each [false, true] as flipped (flipped)}
					<span
						class="absolute z-[1] grid justify-items-center gap-[2px] font-head text-[length:max(17px,calc(var(--u)*1.9))] leading-none font-extrabold {INDEX[i].red ? 'text-brand' : 'text-sv-ink'} {flipped ? 'right-[calc(var(--u)*1.2)] bottom-[calc(var(--u)*1.1)] rotate-180' : 'top-[calc(var(--u)*1.1)] left-[calc(var(--u)*1.2)]'}"
						aria-hidden="true"
					>
						{INDEX[i].rank}<svg class="size-[max(11px,calc(var(--u)*1.2))] fill-current"><use href="#{INDEX[i].suit}" /></svg>
					</span>
				{/each}
				<div class="grid gap-[calc(var(--u)*1.4)] {i % 2 ? 'order-2' : ''}">
					<h3 class="m-0 font-head text-[length:max(22px,calc(var(--u)*3.2))] leading-[1.03] font-extrabold tracking-[-0.015em]">{g.name}</h3>
					<p class="m-0 max-w-[36ch] text-[length:max(15px,calc(var(--u)*1.6))] leading-normal text-sv-muted">{g.text}</p>
					<span class="text-[length:max(11px,calc(var(--u)*1.05))] font-bold tracking-[0.14em] text-sv-muted uppercase">{t18.includes}</span>
					<div class="grid grid-cols-2 gap-[calc(var(--u)*0.8)_calc(var(--u)*1.2)]">
						{#each g.inc as item (item)}
							<span class="flex items-center gap-[calc(var(--u)*0.7)] text-[length:max(14px,calc(var(--u)*1.3))] leading-[1.3] font-medium text-sv-ink">
								<svg class="size-[max(18px,calc(var(--u)*1.5))] flex-none rounded-full bg-brand-field fill-none stroke-white stroke-[2.6] p-[3px] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><use href="#i-check" /></svg>
								{item}
							</span>
						{/each}
					</div>
					<a
						href={i18n.models}
						class="mt-[calc(var(--u)*0.3)] inline-flex min-h-11 w-max items-center gap-[calc(var(--u)*0.6)] rounded-full bg-brand-field px-[calc(var(--u)*1.9)] py-[var(--u)] text-[length:max(15px,calc(var(--u)*1.25))] font-semibold whitespace-nowrap text-white no-underline"
					>
						{t18.cta}
						<svg class="size-4" aria-hidden="true"><use href="#i-arrow" /></svg>
					</a>
				</div>

				<!-- Diagram: the items around a hub, joined by dashed lines that flow, on a soft red glow -->
				<div class="relative aspect-[4/3] rounded-[calc(var(--u)*1.8)] bg-[radial-gradient(circle_at_50%_50%,light-dark(#fde3e4,#4a1f23),light-dark(#fff,#232930)_70%)]" aria-hidden="true">
					<svg viewBox="0 0 400 300" class="absolute inset-0 size-full">
						{@render diagram(g, false)}
					</svg>
				</div>
			</div>
		{/each}
	</div>

	<!-- Phones only: swipeable cards, one group per card (diagram on top, then title, text, tags and button), with dots underneath -->
	<div
		class="relative grid w-full justify-self-center gap-[3cqw] min-[721px]:hidden"
		role="region"
		aria-roledescription="carousel"
		aria-label={t18.region}
		onpointerdown={onPointerDown}
		onpointerup={onPointerUp}
	>
		<div class="overflow-hidden rounded-[calc(var(--u)*2.4)] [touch-action:pan-y] max-[720px]:rounded-[5cqw]">
			<div class="flex transition-transform duration-[550ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none" style="transform: translateX(-{current * 100}%)">
				{#each GROUPS as g, i (g.name)}
					<div
						class="relative grid min-w-0 flex-[0_0_100%] grid-cols-2 items-center gap-[calc(var(--u)*2)] rounded-[calc(var(--u)*2.4)] border border-card-line bg-tile p-[calc(var(--u)*2)] text-sv-ink shadow-sv max-[720px]:grid-cols-1 max-[720px]:content-start max-[720px]:gap-[3cqw] max-[720px]:rounded-[5cqw] max-[720px]:px-[2.5cqw] max-[720px]:pt-[10cqw] max-[720px]:pb-[9cqw]"
						role="group"
						aria-roledescription="slide"
						aria-label={t18.slide(i + 1, GROUPS.length, g.name)}
						inert={i !== current}
					>
						<!-- Corner indices, as on the desktop cards: the picture sits inset below the top-left index -->
						{#each [false, true] as flipped (flipped)}
							<span
								class="absolute z-[1] grid justify-items-center gap-[2px] font-head text-[length:max(17px,5cqw)] leading-none font-extrabold {INDEX[i].red ? 'text-brand' : 'text-sv-ink'} {flipped ? 'right-[3.4cqw] bottom-[2.4cqw] rotate-180' : 'top-[2.6cqw] left-[3.4cqw]'}"
								aria-hidden="true"
							>
								{INDEX[i].rank}<svg class="size-[max(11px,3.2cqw)] fill-current"><use href="#{INDEX[i].suit}" /></svg>
							</span>
						{/each}
						<div class="grid gap-[calc(var(--u)*1.4)] px-[calc(var(--u)*3)] py-[calc(var(--u)*2.6)] max-[720px]:gap-[3cqw] max-[720px]:px-[2.5cqw] max-[720px]:pt-[2cqw] max-[720px]:pb-[3cqw]">
							<h3 class="m-0 font-head text-[length:max(24px,calc(var(--u)*3))] leading-[1.05] font-extrabold tracking-[-0.015em] text-balance max-[720px]:text-[length:max(28px,7.2cqw)]">{g.name}</h3>
							<p class="m-0 max-w-[46ch] text-[length:max(16px,calc(var(--u)*1.4))] leading-normal text-sv-muted max-[720px]:max-w-none max-[720px]:text-[length:max(16px,4cqw)]">{g.text}</p>
							<span class="text-[length:max(11px,calc(var(--u)*1.05))] font-bold tracking-[0.14em] text-sv-muted uppercase max-[720px]:text-[length:max(11px,2.6cqw)]">{t18.includes}</span>
							<div class="grid grid-cols-2 gap-[calc(var(--u)*0.8)_calc(var(--u)*1.2)] max-[720px]:gap-[2.4cqw_3cqw]">
								{#each g.inc as item (item)}
									<span class="flex items-center gap-[calc(var(--u)*0.7)] text-[length:max(14px,calc(var(--u)*1.3))] leading-[1.3] font-medium text-sv-ink max-[720px]:gap-[2cqw] max-[720px]:text-[length:max(14px,3.6cqw)]">
										<svg class="size-[max(18px,calc(var(--u)*1.5))] flex-none rounded-full bg-brand-field fill-none stroke-white stroke-[2.6] p-[3px] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><use href="#i-check" /></svg>
										{item}
									</span>
								{/each}
							</div>
							<a
								href={i18n.models}
								class="mt-[calc(var(--u)*0.3)] inline-flex min-h-11 w-max items-center gap-[calc(var(--u)*0.6)] rounded-full bg-brand-field px-[calc(var(--u)*1.9)] py-[var(--u)] text-[length:max(15px,calc(var(--u)*1.25))] font-semibold whitespace-nowrap text-white no-underline max-[720px]:gap-2 max-[720px]:px-[4cqw] max-[720px]:py-[2.4cqw] max-[720px]:text-[length:max(15px,3.4cqw)]"
							>
								{t18.cta}
								<svg class="size-4" aria-hidden="true"><use href="#i-arrow" /></svg>
							</a>
						</div>

						<!-- Diagram: the items around a hub, joined by dashed lines that flow (a bigger version for phones), on a soft red glow -->
						<div class="relative aspect-[4/3] rounded-[calc(var(--u)*1.8)] bg-[radial-gradient(circle_at_50%_50%,light-dark(#fde3e4,#4a1f23),light-dark(#fff,#232930)_70%)] max-[720px]:order-first max-[720px]:rounded-[3cqw]" aria-hidden="true">
							<svg viewBox="0 0 400 300" class="absolute inset-0 size-full">
								{@render diagram(g, true)}
							</svg>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Dots -->
		<div class="flex justify-center gap-[calc(var(--u)*0.6)] max-[720px]:gap-[1cqw]" role="tablist" aria-label={t18.choose}>
			{#each GROUPS as g, i (g.name)}
				<button type="button" role="tab" aria-label={g.name} aria-selected={i === current} onclick={() => go(i)} class="cursor-pointer border-0 bg-transparent p-[12px]">
					<span
						class="block h-[max(8px,calc(var(--u)*0.9))] rounded-full transition-all duration-[250ms] max-[720px]:h-[max(10px,2.4cqw)] {i === current
							? 'w-[max(26px,calc(var(--u)*2.6))] bg-brand max-[720px]:w-[max(38px,7cqw)]'
							: 'w-[max(8px,calc(var(--u)*0.9))] max-[720px]:w-[max(10px,2.4cqw)] ' + t.dot}"
					></span>
				</button>
			{/each}
		</div>
	</div>
</section>
