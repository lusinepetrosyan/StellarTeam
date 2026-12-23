<script lang="ts">
	import About from '#lib/components/About.svelte';
	import AdditionalServices from '#lib/components/AdditionalServices.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import HowYouOperate from '#lib/components/HowYouOperate.svelte';
	import Resources from '#lib/components/Resources.svelte';
	import ReachOut from '#lib/components/ReachOut.svelte';
	import TechStack from '#lib/components/TechStack.svelte';
	import Services from '#lib/components/Services.svelte';
	import WhyMatters from '#lib/components/WhyMatters.svelte';
	import { HERO_VARIANTS } from '../../../../lib/hero-variants';
	import type { PageProps } from './$types';

	// TEST ONLY: the whole home page with hero variant {v}. The page forces the theme the variant was designed for
	// and lets the nav sit transparent on the colour field; both are undone when leaving the page.
	let { data }: PageProps = $props();
	const v = $derived(data.v);
	const info = $derived(HERO_VARIANTS[v - 1]);

	$effect(() => {
		const html = document.documentElement;
		const prev = html.dataset.theme;
		html.dataset.theme = info.theme;
		html.dataset.heroField = info.field;
		return () => {
			if (prev) html.dataset.theme = prev;
			else delete html.dataset.theme;
			delete html.dataset.heroField;
		};
	});
</script>

<Hero variant={v} />
<About />
<Services />
<AdditionalServices />
<HowYouOperate />
<WhyMatters />
<TechStack />
<Resources />
<ReachOut />

<!-- switcher: previous / next variant and back to the index -->
<nav class="fixed right-4 bottom-4 z-20 flex items-center gap-1 rounded-full border border-line bg-tile p-1 font-body text-[13px] font-semibold text-ink shadow-[0_12px_32px_rgb(0_0_0/.25)]" aria-label="Hero variants">
	<a href="/hero/{v === 1 ? 10 : v - 1}" class="grid size-9 place-items-center rounded-full no-underline hover:bg-card" aria-label="Previous variant">‹</a>
	<a href="/hero" class="px-2 no-underline">{String(v).padStart(2, '0')} · {info.name}</a>
	<a href="/hero/{v === 10 ? 1 : v + 1}" class="grid size-9 place-items-center rounded-full no-underline hover:bg-card" aria-label="Next variant">›</a>
</nav>
