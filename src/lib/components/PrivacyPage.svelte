<script lang="ts">
	// The privacy policy, word for word as on https://www.stellar.team/privacy-policy (English on both language versions, like the posts).
	// The live page lays each part out as a row: the heading on the left, its paragraphs on the right.
	type Part = string | { text: string; href: string };
	type Row = { h: string; p: Part[][] };

	const TITLE = 'Privacy Policy';
	const ROWS: Row[] = [
		{
			h: 'A Legal Disclaimer',
			p: [
				[
					'The explanations and information provided on this page are only general and high-level explanations and information on how to write your own document of a Privacy Policy. You should not rely on this article as legal advice or as recommendations regarding what you should actually do, because we cannot know in advance what are the specific privacy policies you wish to establish between your business and your customers and visitors. We recommend that you seek legal advice to help you understand and to assist you in the creation of your own Privacy Policy.'
				]
			]
		},
		{
			h: 'Privacy Policy - The Basics',
			p: [
				[
					'Having said that, a privacy policy is a statement that discloses some or all of the ways a website collects, uses, discloses, processes, and manages the data of its visitors and customers. It usually also includes a statement regarding the website’s commitment to protecting its visitors’ or customers’ privacy, and an explanation about the different mechanisms the website is implementing in order to protect privacy.'
				],
				[
					'Different jurisdictions have different legal obligations of what must be included in a Privacy Policy. You are responsible to make sure you are following the relevant legislation to your activities and location.'
				]
			]
		},
		{
			h: 'What to Include in the Privacy Policy',
			p: [
				[
					'Generally speaking, a Privacy Policy often addresses these types of issues: the types of information the website is collecting and the manner in which it collects the data; an explanation about why is the website collecting these types of information; what are the website’s practices on sharing the information with third parties; ways in which your visitors an customers can exercise their rights according to the relevant privacy legislation; the specific practices regarding minors’ data collection; and much much more.'
				],
				['To learn more about this, check out our article “', { text: 'Creating a Privacy Policy', href: 'https://support.wix.com/en/article/creating-a-privacy-policy' }, '”.']
			]
		}
	];
</script>

<section class="pp" aria-labelledby="pp-title">
	<div class="pphead">
		<h1 id="pp-title">{TITLE}</h1>
	</div>
	<div class="ppwrap">
		{#each ROWS as row (row.h)}
			<section class="pprow">
				<h2>{row.h}</h2>
				<div class="pptext">
					{#each row.p as para, i (i)}
						<p>
							{#each para as part, k (k)}
								{#if typeof part === 'string'}{part}{:else}<a href={part.href} target="_blank" rel="noopener">{part.text}</a>{/if}
							{/each}
						</p>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</section>

<style>
	/* ---------- Privacy Policy: a reading page. Page header as on Resources, then one row per part (heading | text). ---------- */
	.pp { container-type: inline-size; --u: min(1cqw, 16px); background: var(--color-surface); color: var(--color-ink); }
	.pp h1, .pp h2, .pp p { margin: 0; }
	.pp .pphead { padding: calc(env(safe-area-inset-top, 0px) + calc(var(--u)*7)) max(calc(var(--u)*5), env(safe-area-inset-right, 0px)) calc(var(--u)*3) max(calc(var(--u)*5), env(safe-area-inset-left, 0px)); }
	.pp .pphead h1 { font: 800 max(22px, calc(var(--u)*4.6))/1.02 var(--font-head); letter-spacing: -.025em; }
	.pp .ppwrap { max-width: 1180px; margin: 0 auto; padding: 0 max(calc(var(--u)*5), env(safe-area-inset-right, 0px)) 0 max(calc(var(--u)*5), env(safe-area-inset-left, 0px)); box-sizing: content-box; }
	.pp .pprow { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr); gap: calc(var(--u)*2) calc(var(--u)*4); padding: calc(var(--u)*2.6) 0; border-top: 1px solid var(--color-card-line); }
	.pp .pprow:last-child { border-bottom: 1px solid var(--color-card-line); margin-bottom: calc(var(--u)*7); }
	.pp .pprow h2 { font: 700 max(18px, calc(var(--u)*1.7))/1.3 var(--font-head); letter-spacing: -.012em; }
	.pp .pptext { display: grid; gap: calc(var(--u)*1.2); }
	.pp .pptext p { font: 400 max(16px, calc(var(--u)*1.15))/1.65 var(--font-body); color: var(--color-ink); max-width: 72ch; }
	.pp .pptext a { color: var(--color-link); text-decoration: underline; text-underline-offset: 3px; }
	.pp .pptext a:hover { color: var(--color-brand); }
	@media (max-width: 720px) {
		.pp .pphead { padding: calc(env(safe-area-inset-top, 0px) + 24cqw) 5cqw 7cqw; } .pp .pphead h1 { font-size: 11cqw; }
		.pp .ppwrap { padding: 0 5cqw; }
		.pp .pprow { grid-template-columns: 1fr; gap: 3cqw; padding: 7cqw 0; } .pp .pprow h2 { font-size: 5.6cqw; }
		.pp .pptext { gap: 4cqw; } .pp .pptext p { font-size: 4.2cqw; }
	}
</style>
