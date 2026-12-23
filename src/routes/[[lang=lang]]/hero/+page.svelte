<script lang="ts">
	import { HERO_VARIANTS } from '../../../lib/hero-variants';
</script>

<!-- TEST ONLY: index of the ten hero variants -->
<section class="mx-auto max-w-[1180px] px-6 pt-32 pb-24 text-ink">
	<p class="m-0 font-head text-[13px] font-extrabold tracking-[0.14em] text-brand uppercase">Test only</p>
	<h1 class="mt-2 font-head text-[40px] leading-[1.05] font-extrabold tracking-[-0.02em]">Hero variants</h1>
	<p class="mt-3 max-w-[70ch] text-ink-muted">Ten alternative first screens on the real home page, with the real star animation. Each keeps the site's words. Open one, scroll into About, use the pill at the bottom right to step through them.</p>
	<ol class="mt-10 grid list-none grid-cols-2 gap-4 p-0 max-[720px]:grid-cols-1">
		{#each HERO_VARIANTS as { name, note, swatch }, i (name)}
			<li>
				<a href="/hero/{i + 1}" class="grid grid-cols-[72px_1fr] items-center gap-5 rounded-2xl border border-card-line bg-card p-4 text-ink no-underline hover:border-brand">
					<span class="aspect-[4/3] rounded-xl" style="background: {swatch}" aria-hidden="true"></span>
					<span><b class="font-head text-[17px] font-extrabold">{String(i + 1).padStart(2, '0')} · {name}</b><br /><span class="text-[14px] text-ink-muted">{note}</span></span>
				</a>
			</li>
		{/each}
	</ol>
</section>
