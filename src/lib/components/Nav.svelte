<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import Flag from './Flag.svelte';
	import { useI18n } from '../i18n';

	const i18n = useI18n();
	const t = $derived(i18n.t.nav);

	// The bar slides away while scrolling down and comes back on any scroll up (desktop and phone).
	// It always stays visible near the top of the page and while a link or button in it has keyboard focus.
	let hidden = $state(false);
	let scrolled = $state(false); // phones: the bar's bottom line only shows once the page has been scrolled
	let focused = $state(false);
	// the Models page starts with a red band, so on phones the bar keeps its own background there from the top
	const solid = $derived(page.route.id?.endsWith('/models') ?? false);

	onMount(() => {
		let lastY = scrollY;
		let ticking = false;
		function update() {
			const y = Math.max(0, scrollY);
			const delta = y - lastY;
			scrolled = y > 4;
			if (y < 80) hidden = false;
			else if (delta > 6) hidden = true;
			else if (delta < -6) hidden = false;
			if (Math.abs(delta) > 6 || y < 80) lastY = y;
			ticking = false;
		}
		function onScroll() {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(update);
			}
		}
		addEventListener('scroll', onScroll, { passive: true });
		return () => removeEventListener('scroll', onScroll);
	});

	const links = $derived([
		{ href: i18n.link('services'), label: t.services },
		{ href: i18n.models, label: t.models },
		{ href: i18n.resources, label: t.resources },
		{ href: i18n.link('about'), label: t.about }
	]);

	// Language menu: the two languages, each with its own flag and URL ("/" and "/tr")
	// the language switch stays on the page you are on (home, contact or models)
	const subPath = $derived(page.route.id?.endsWith('/contact') ? '/contact' : page.route.id?.endsWith('/models') ? '/models' : page.route.id?.endsWith('/resources') ? '/resources' : page.route.id?.endsWith('/privacy-policy') ? '/privacy-policy' : page.route.id?.includes('/post/') ? '/post/' + page.params.slug : '');
	const LANGS = $derived([
		{ code: 'en', short: 'EN', name: 'English', href: subPath || '/' },
		{ code: 'tr', short: 'TR', name: 'Türkçe', href: '/tr' + subPath }
	] as const);
	const current = $derived(LANGS.find((l) => l.code === i18n.lang) ?? LANGS[0]);
	let langOpen = $state(false);
	let langBox: HTMLElement;
	let langBtn: HTMLButtonElement;

	function onDocClick(e: MouseEvent) {
		if (langOpen && !langBox.contains(e.target as Node)) langOpen = false;
	}
	function onKey(e: KeyboardEvent) {
		if (e.key === 'Escape' && langOpen) {
			langOpen = false;
			langBtn.focus();
		}
	}

	// Same rule as the `dark:` variant in app.css: manual choice first, else the system setting.
	function isDark() {
		const t = document.documentElement.dataset.theme;
		return t ? t === 'dark' : !matchMedia('(prefers-color-scheme: light)').matches;
	}

	// Switching theme: the old look fades softly into the new one (the View Transitions API, see app.css).
	// Browsers without it, and visitors who prefer reduced motion, just get the instant switch.
	function toggleTheme() {
		navigator.vibrate?.(8); // a tiny tap on phones that support it
		const next = isDark() ? 'light' : 'dark';
		const apply = () => {
			document.documentElement.dataset.theme = next;
			try {
				localStorage.setItem('theme', next);
			} catch {}
		};
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) apply();
		else document.startViewTransition(apply);
	}
</script>

<svelte:document onclick={onDocClick} onkeydown={onKey} />

<a
	href="#main"
	class="absolute -top-16 focus:top-3 left-4 z-20 rounded-lg bg-brand-field px-3.5 py-2.5 font-body text-sm font-semibold text-white no-underline"
>
	{t.skip}
</a>

<nav
	aria-label={t.main}
	onfocusin={() => (focused = true)}
	onfocusout={() => (focused = false)}
	data-scrolled={scrolled || solid}
	class="fixed inset-x-0 top-0 z-10 flex transition-transform duration-300 ease-out motion-reduce:transition-none {hidden && !focused ? '-translate-y-full' : 'translate-y-0'} items-center justify-between gap-4 border-b border-line transition-[transform,border-color,background-color] max-[720px]:border-transparent max-[720px]:data-[scrolled=true]:border-line bg-nav max-[720px]:bg-transparent max-[720px]:data-[scrolled=true]:bg-nav py-3 pr-[max(1.5rem,env(safe-area-inset-right),var(--hg))] pl-[max(1.5rem,env(safe-area-inset-left),var(--hg))] max-[400px]:pr-4 max-[400px]:pl-4 font-head text-sm font-semibold text-fg min-[1280px]:py-4 min-[1280px]:text-[17px] backdrop-blur-md max-[720px]:backdrop-blur-none max-[720px]:data-[scrolled=true]:backdrop-blur-md"
>
	<!-- Logo and name as one lockup on every screen size: the star, then STELLAR (normal text colour) over TEAM (the star's red) in spaced capitals -->
	<a href={i18n.home} class="flex min-h-11 items-center whitespace-nowrap text-fg origin-left active:scale-95 transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none" aria-label={t.home}>
		<svg viewBox="20 0 440 330" width="50" height="37" class="block h-[37px] w-[50px] flex-none min-[1280px]:h-[44px] min-[1280px]:w-[60px]" aria-hidden="true"><use href="#stellar-disc" /></svg>
		<span class="relative z-[1] -ml-[8px] grid font-head text-[14.5px] leading-[1.15] font-extrabold tracking-[0.12em] uppercase min-[721px]:text-[16px] min-[1280px]:text-[18px] max-[384px]:sr-only">
			<span>Stellar</span>
			<span class="text-brand">Team</span>
		</span>
	</a>

	<div class="flex items-center gap-6 max-[720px]:gap-2 max-[400px]:gap-1.5 min-[1280px]:gap-8">
		{#each links as link (link.href)}
			<a
				href={link.href}
				class="relative flex min-h-11 items-center after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-200 hover:after:scale-x-100 active:scale-95 active:opacity-70 transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none max-[720px]:hidden"
			>
				{link.label}
			</a>
		{/each}

		<a href={i18n.contact} aria-current={page.route.id?.endsWith('/contact') ? 'page' : undefined} class="flex min-h-10 items-center rounded-full bg-brand-field px-4 text-white min-[1280px]:min-h-11 min-[1280px]:px-6 hover:brightness-110 hover:shadow-[0_6px_18px_rgb(232_32_42/.35)] active:scale-90 active:brightness-90 transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none max-[400px]:px-3">{t.contact}</a>

		<!-- Language switch (opens on click only). The current language stays where it is, as a flag and a 2-letter code. On click a white card grows around it
		     and downward, with the other language under it, and the arrow turns up. The items are real links to real pages. -->
		<div bind:this={langBox} class="relative">
			<div
				role="group"
				aria-label={t.langLabel}
				inert={!langOpen}
				aria-hidden={!langOpen}
				class="absolute -top-2 -right-2 -left-2 z-0 origin-top overflow-hidden rounded-[16px] border border-line bg-tile shadow-[0_12px_32px_rgb(0_0_0/.18)] transition-[opacity,visibility] duration-[400ms] ease-out motion-reduce:transition-none {langOpen
					? 'visible opacity-100'
					: 'invisible opacity-0'}"
			>
				<div class="h-12 min-[1280px]:h-[52px]" aria-hidden="true"></div>
				<div class="grid transition-[grid-template-rows] duration-[400ms] ease-out motion-reduce:transition-none {langOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}">
					<div class="overflow-hidden">
						{#each LANGS.filter((l) => l.code !== current.code) as l (l.code)}
							<a
								href={l.href}
								lang={l.code}
								hreflang={l.code}
								aria-label={l.name}
								onclick={() => (langOpen = false)}
								class="flex h-11 items-center gap-1.5 pl-[19px] font-head text-[13px] font-bold tracking-[0.04em] text-ink min-[1280px]:h-12 min-[1280px]:gap-2 min-[1280px]:pl-[21px] min-[1280px]:text-[15px] no-underline transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:bg-card active:bg-card motion-reduce:transition-none"
							>
								<Flag code={l.code} />
								<span>{l.short}</span>
							</a>
						{/each}
						<div class="h-1.5" aria-hidden="true"></div>
					</div>
				</div>
			</div>

			<button
				bind:this={langBtn}
				type="button"
				aria-haspopup="true"
				aria-expanded={langOpen}
				aria-label="{t.langLabel}: {current.name}"
				onclick={() => (langOpen = !langOpen)}
				class="relative z-[1] inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border bg-transparent pr-2 pl-2.5 min-[1280px]:min-h-11 min-[1280px]:gap-2 min-[1280px]:pr-2.5 min-[1280px]:pl-3 font-[inherit] text-fg active:scale-90 transition duration-[400ms] ease-out [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none {langOpen
					? 'border-transparent'
					: 'border-line hover:bg-card active:bg-card'}"
			>
				<Flag code={current.code} />
				<span class="font-head text-[13px] font-bold tracking-[0.04em] min-[1280px]:text-[15px]">{current.short}</span>
				<svg class="size-3.5 fill-none stroke-current stroke-2 transition-transform duration-[400ms] ease-out motion-reduce:transition-none {langOpen ? 'rotate-180' : ''}" viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6" /></svg>
			</button>
		</div>

		<button
			type="button"
			onclick={toggleTheme}
			aria-label={t.themeLabel}
			class="min-h-10 cursor-pointer rounded-full border border-line bg-transparent px-3.5 font-[inherit] text-fg min-[1280px]:min-h-11 min-[1280px]:px-5 hover:bg-card active:scale-90 active:bg-card transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] motion-reduce:transition-none max-[720px]:grid max-[720px]:size-10 max-[720px]:place-items-center max-[720px]:p-0"
		>
			<!-- Desktop: the words Dark / Light. Phones: a moon / sun, to save room in the bar. -->
			<span class="max-[720px]:hidden dark:hidden">{t.dark}</span>
			<span class="hidden dark:inline max-[720px]:dark:hidden">{t.light}</span>
			<svg class="hidden size-[18px] fill-none stroke-current stroke-2 max-[720px]:block max-[720px]:dark:hidden" viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
			<svg class="hidden size-[18px] fill-none stroke-current stroke-2 max-[720px]:dark:block" viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
		</button>
	</div>
</nav>
