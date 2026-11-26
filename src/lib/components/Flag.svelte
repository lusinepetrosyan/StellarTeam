<script lang="ts">
	// Small flags for the language menu (drawn as SVG so there is nothing to download). en = United Kingdom, tr = Türkiye.
	let { code, class: cls = '' }: { code: 'en' | 'tr'; class?: string } = $props();

</script>

<svg class="block h-4 w-6 flex-none rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/.1)] {cls}" viewBox="0 0 30 20" aria-hidden="true">
	{#if code === 'tr'}
		<rect width="30" height="20" rx="2" fill="#E30A17" />
		<circle cx="11.5" cy="10" r="6" fill="#fff" />
		<circle cx="13" cy="10" r="4.8" fill="#E30A17" />
		<polygon points="16.30,10.00 18.27,9.32 18.30,7.24 19.56,8.91 21.55,8.30 20.35,10.00 21.55,11.70 19.56,11.09 18.30,12.76 18.27,10.68" fill="#fff" />
	{:else}
		<!-- United Kingdom (the Union Jack), stretched a little to fill the 3:2 box -->
		<svg width="30" height="20" viewBox="0 0 60 30" preserveAspectRatio="none">
			<clipPath id="gb-all"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
			<clipPath id="gb-quarters"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
			<g clip-path="url(#gb-all)">
				<path d="M0,0 v30 h60 v-30 z" fill="#012169" />
				<path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6" />
				<path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#gb-quarters)" stroke="#C8102E" stroke-width="4" />
				<path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10" />
				<path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6" />
			</g>
		</svg>
	{/if}
</svg>
