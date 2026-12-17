<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/Footer.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import SvgDefs from '#lib/components/SvgDefs.svelte';
	import { page } from '$app/state';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import { provideI18n, type Lang } from '../lib/i18n';
	import type { LayoutProps } from './$types';
	import '../app.css';

	let { children }: LayoutProps = $props();

	// "/tr" is Turkish, everything else English. All the text comes from the dictionaries in src/lib/i18n.
	const lang = $derived<Lang>(page.params.lang === 'tr' ? 'tr' : 'en');
	const i18n = provideI18n(() => lang);
	const sub = $derived(page.route.id?.endsWith('/contact') ? 'contact' : page.route.id?.endsWith('/models') ? 'models' : page.route.id?.endsWith('/resources') ? 'resources' : page.route.id?.endsWith('/privacy-policy') ? 'privacy' : null);
	const pageMeta = $derived(sub === 'contact' ? i18n.t.contact : sub === 'models' ? i18n.t.models : sub === 'resources' ? i18n.t.resources : sub === 'privacy' ? i18n.t.privacy : null);
	// a post page is titled like the live stellar.team post; its description is the site's
	const title = $derived(page.data.post ? `${page.data.post.title} | Stellar Team` : pageMeta ? pageMeta.metaTitle : i18n.t.meta.title);

	// A new page opens at the top at once (the site's smooth scrolling would make it glide up); links within a page still glide.
	beforeNavigate(({ from, to }) => {
		if (from && to && from.url.pathname !== to.url.pathname) document.documentElement.style.scrollBehavior = 'auto';
	});
	afterNavigate(() => {
		requestAnimationFrame(() => document.documentElement.style.removeProperty('scroll-behavior'));
	});

	// keep <html lang> right when the visitor switches language without a page reload
	$effect(() => {
		document.documentElement.lang = lang;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<title>{title}</title>
	<meta name="description" content={pageMeta ? pageMeta.metaDescription : i18n.t.meta.description} />
</svelte:head>

<SvgDefs />
<Nav />

<main id="main">
	{@render children()}
</main>

<Footer />
