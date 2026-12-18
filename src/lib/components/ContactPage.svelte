<script lang="ts">
	import { tick, untrack } from 'svelte';
	import { COUNTRIES, type Country } from '../countries';
	import { useI18n } from '../i18n';

	const i18n = useI18n();
	const t = $derived(i18n.t.contact);
	const f = $derived(i18n.t.footer);

	// ---- phone country code picker (searchable list) ----
	// Country names are shown in the page language where the browser knows them (Intl.DisplayNames), else in English.
	function flag(iso: string) {
		return String.fromCodePoint(127397 + iso.charCodeAt(0), 127397 + iso.charCodeAt(1));
	}
	const countries = $derived.by(() => {
		let names: Intl.DisplayNames | null = null;
		try {
			names = new Intl.DisplayNames([i18n.lang], { type: 'region' });
		} catch {}
		return COUNTRIES.map((c): Country => {
			let name = c.name;
			try {
				name = names?.of(c.iso) ?? c.name;
			} catch {}
			return { ...c, name };
		});
	});

	// Start on the country that fits the language of the page
	let iso = $state(untrack(() => (i18n.lang === 'tr' ? 'TR' : 'US')));
	const selected = $derived(countries.find((c) => c.iso === iso) ?? countries[0]);
	let open = $state(false);
	let query = $state('');
	let box = $state<HTMLElement>();
	let toggle = $state<HTMLButtonElement>();
	let search = $state<HTMLInputElement>();
	let list = $state<HTMLUListElement>();

	const shown = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return countries;
		return countries.filter(
			(c) => c.name.toLowerCase().includes(q) || c.code.includes(q) || c.code.slice(1).startsWith(q) || c.iso.toLowerCase() === q
		);
	});

	async function openList() {
		open = true;
		query = '';
		await tick();
		search?.focus();
		// scroll the list itself (not the page) so the chosen country is in the middle
		const chosen = list?.querySelector<HTMLElement>('[aria-selected="true"]');
		if (list && chosen) list.scrollTop = chosen.offsetTop - list.clientHeight / 2 + chosen.clientHeight / 2;
	}
	function closeList(focusButton: boolean) {
		if (!open) return;
		open = false;
		if (focusButton) toggle?.focus();
	}
	function pick(c: Country) {
		iso = c.iso;
		closeList(true);
	}
	function onItemKey(e: KeyboardEvent, c: Country) {
		const li = e.currentTarget as HTMLElement;
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			pick(c);
		} else if (e.key === 'ArrowDown' && li.nextElementSibling) {
			e.preventDefault();
			(li.nextElementSibling as HTMLElement).focus();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			((li.previousElementSibling as HTMLElement | null) ?? search)?.focus();
		}
	}
	function onSearchKey(e: KeyboardEvent) {
		const first = list?.firstElementChild as HTMLElement | null | undefined;
		if (e.key === 'ArrowDown' && first) {
			e.preventDefault();
			first.focus();
		} else if (e.key === 'Enter' && shown[0]) {
			e.preventDefault();
			pick(shown[0]);
		}
	}
	function onDocClick(e: MouseEvent) {
		if (open && box && !box.contains(e.target as Node)) closeList(false);
	}

	// ---- form: the browser's own validation, then a "sent" state ----
	let form: HTMLFormElement;
	let sent = $state(false);
	function onSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!form.checkValidity()) {
			form.reportValidity();
			return;
		}
		// TODO: send new FormData(form) to the real endpoint here (nothing is sent anywhere yet)
		sent = true;
	}

	const label =
		'grid gap-[calc(var(--u)*0.5)] font-head text-[length:max(12px,calc(var(--u)*0.85))] font-extrabold tracking-[0.14em] text-ink-muted uppercase max-[720px]:gap-[1.6cqw] max-[720px]:text-[length:max(12px,2.8cqw)]';
	const field =
		'min-h-12 w-full rounded-[calc(var(--u)*0.9)] border border-card-line bg-surface px-[calc(var(--u)*1.1)] font-body text-base font-medium tracking-normal text-ink normal-case transition duration-150 focus:border-brand focus:shadow-[0_0_0_3px_var(--color-brand-tint)] focus:outline-none user-invalid:border-brand max-[720px]:rounded-[2.6cqw] max-[720px]:px-[3.6cqw]';
</script>

<svelte:document onclick={onDocClick} />

<section
	id="contact"
	class="@container relative grid grid-cols-2 items-start gap-[calc(var(--u)*6)] overflow-hidden bg-surface pt-[calc(env(safe-area-inset-top)+var(--u)*9)] pr-[max(calc(var(--u)*5),env(safe-area-inset-right),var(--hg))] pb-[calc(var(--u)*7)] pl-[max(calc(var(--u)*5),env(safe-area-inset-left),var(--hg))] text-ink [--u:min(1cqw,16px)] max-[720px]:grid-cols-1 max-[720px]:gap-[10cqw] max-[720px]:pt-[calc(env(safe-area-inset-top)+24cqw)] max-[720px]:pr-[5cqw] max-[720px]:pb-[14cqw] max-[720px]:pl-[5cqw]"
>
	<!-- big faint star in the corner -->
	<svg viewBox="34 35 442 259" class="pointer-events-none absolute -bottom-[6cqw] -left-[8cqw] h-auto w-[60cqw] fill-brand opacity-[0.07] max-[720px]:-bottom-[10cqw] max-[720px]:-left-[30cqw] max-[720px]:w-[120cqw]" aria-hidden="true">
		<use href="#stellar-mark" />
	</svg>

	<!-- Left: heading and the other ways to reach us -->
	<div class="relative grid content-start gap-[calc(var(--u)*1.6)] pt-[var(--u)] max-[720px]:gap-[3cqw]">
		<span class="font-head text-[length:max(13px,calc(var(--u)*1.1))] font-extrabold tracking-[0.14em] text-brand uppercase max-[720px]:text-[length:max(13px,3.2cqw)]">{t.kicker}</span>
		<h1 class="m-0 max-w-[14ch] font-head text-[length:calc(var(--u)*4.6)] leading-[1.02] font-extrabold tracking-[-0.025em] text-balance max-[720px]:max-w-none max-[720px]:text-[length:max(34px,11cqw)]">{t.title}</h1>
		<p class="max-w-[36ch] text-[length:max(16px,calc(var(--u)*1.5))] leading-normal text-ink-muted max-[720px]:max-w-none max-[720px]:text-[length:max(16px,3.8cqw)]">{t.sub}</p>

		<div class="mt-[calc(var(--u)*1.6)] grid gap-[calc(var(--u)*0.9)] max-[720px]:mt-[4cqw] max-[720px]:gap-[3cqw]">
			{#each [{ icon: 'i-mail', href: 'mailto:info@stellar.team', text: 'info@stellar.team' }, { icon: 'i-phone', text: f.phone }, { icon: 'i-pin', text: f.address }] as way (way.icon)}
				{#if way.href}
					<a href={way.href} class="flex min-h-11 items-center gap-[var(--u)] font-head text-[length:max(16px,calc(var(--u)*1.25))] font-semibold text-inherit no-underline max-[720px]:gap-[3cqw] max-[720px]:text-[length:max(16px,4cqw)]">
						<span class="grid size-[max(36px,calc(var(--u)*2.8))] flex-none place-items-center rounded-[calc(var(--u)*0.8)] bg-brand-tint max-[720px]:size-[max(40px,10cqw)] max-[720px]:rounded-[2.4cqw]">
							<svg class="size-[50%] fill-none stroke-brand stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><use href="#{way.icon}" /></svg>
						</span>
						{way.text}
					</a>
				{:else}
					<span class="flex min-h-11 items-center gap-[var(--u)] font-head text-[length:max(16px,calc(var(--u)*1.25))] font-semibold max-[720px]:gap-[3cqw] max-[720px]:text-[length:max(16px,4cqw)]">
						<span class="grid size-[max(36px,calc(var(--u)*2.8))] flex-none place-items-center rounded-[calc(var(--u)*0.8)] bg-brand-tint max-[720px]:size-[max(40px,10cqw)] max-[720px]:rounded-[2.4cqw]">
							<svg class="size-[50%] fill-none stroke-brand stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><use href="#{way.icon}" /></svg>
						</span>
						<span class="rounded-md border border-dashed border-ink-muted px-2 py-0.5 font-body text-[length:max(13px,calc(var(--u)*1.05))] font-medium text-ink-muted opacity-80 max-[720px]:text-[length:max(13px,3.2cqw)]">{way.text}</span>
					</span>
				{/if}
			{/each}
		</div>

		<div class="mt-[calc(var(--u)*0.6)] flex gap-[calc(var(--u)*0.8)] max-[720px]:mt-[2cqw] max-[720px]:gap-[2.5cqw]" aria-label={t.social}>
			{#each [['Facebook', 'https://www.facebook.com/', 'i-fb'], ['WhatsApp', 'https://wa.me/', 'i-wa'], ['LinkedIn', 'https://www.linkedin.com/', 'i-in']] as [name, href, glyph] (name)}
				<a
					{href}
					target="_blank"
					rel="noopener"
					aria-label={name}
					class="grid size-11 place-items-center rounded-full border border-card-line text-inherit transition duration-200 hover:-translate-y-0.5 hover:border-brand motion-reduce:transition-none max-[720px]:size-[max(44px,11cqw)]"
				>
					<svg class="size-[18px] fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><use href="#{glyph}" /></svg>
				</a>
			{/each}
		</div>
	</div>

	<!-- Right: the form, like a letter with a red flap and the star seal -->
	<div class="relative pt-[calc(var(--u)*5.5)] max-[720px]:pt-[14cqw]">
		<div class="absolute inset-x-0 top-0 h-[calc(var(--u)*13)] rounded-t-[calc(var(--u)*2)] bg-brand-field [clip-path:polygon(0_0,100%_0,50%_100%)] max-[720px]:h-[34cqw] max-[720px]:rounded-t-[5cqw]" aria-hidden="true"></div>
		<div
			class="absolute top-[calc(var(--u)*2.4)] left-1/2 z-[2] grid size-[calc(var(--u)*6.4)] -translate-x-1/2 place-items-center rounded-full bg-disc-bg shadow-[0_0_0_calc(var(--u)*0.4)_var(--color-disc-ring),var(--shadow-sv-2)] max-[720px]:top-[6cqw] max-[720px]:size-[17cqw] max-[720px]:shadow-[0_0_0_1cqw_var(--color-disc-ring),var(--shadow-sv-2)]"
			aria-hidden="true"
		>
			<svg viewBox="40 15 300 300" class="size-[78%] overflow-visible fill-disc-fg"><use href="#stellar-mark" transform="translate(190 165) scale(.8) translate(-174 -165)" /></svg>
		</div>

		<form
			bind:this={form}
			novalidate
			onsubmit={onSubmit}
			class="relative z-[1] grid gap-[calc(var(--u)*1.4)] rounded-[calc(var(--u)*2)] border border-card-line bg-tile p-[calc(var(--u)*2.8)] shadow-sv-2 max-[720px]:gap-[4cqw] max-[720px]:rounded-[5cqw] max-[720px]:p-[6cqw]"
		>
			{#if !sent}
				<div class="mt-[calc(var(--u)*2.6)] grid grid-cols-2 gap-[calc(var(--u)*1.4)] max-[720px]:mt-[7cqw] max-[720px]:grid-cols-1 max-[720px]:gap-[4cqw]">
					<label class={label}><span>{t.firstName} <b class="font-extrabold text-brand">*</b></span><input class={field} type="text" name="firstName" autocomplete="given-name" required /></label>
					<label class={label}><span>{t.lastName} <b class="font-extrabold text-brand">*</b></span><input class={field} type="text" name="lastName" autocomplete="family-name" required /></label>
				</div>
				<div class="grid grid-cols-2 gap-[calc(var(--u)*1.4)] max-[720px]:grid-cols-1 max-[720px]:gap-[4cqw]">
					<label class={label}><span>{t.email} <b class="font-extrabold text-brand">*</b></span><input class={field} type="email" name="email" autocomplete="email" required /></label>
					<div class={label}>
						<span>{t.phone}</span>
						<div class="grid grid-cols-[calc(var(--u)*7.5)_1fr] gap-[calc(var(--u)*0.7)] max-[720px]:grid-cols-[30cqw_1fr] max-[720px]:gap-[2cqw]">
							<div bind:this={box} class="relative block min-w-[92px]">
								<button
									bind:this={toggle}
									type="button"
									aria-haspopup="listbox"
									aria-expanded={open}
									aria-label="{selected.name} {selected.code}"
									onclick={() => (open ? closeList(true) : openList())}
									class="flex min-h-12 w-full cursor-pointer items-center gap-[calc(var(--u)*0.45)] rounded-[calc(var(--u)*0.9)] border bg-surface px-[calc(var(--u)*0.8)] font-body text-base font-medium tracking-normal whitespace-nowrap text-ink normal-case transition duration-150 focus-visible:outline-none max-[720px]:gap-[1.6cqw] max-[720px]:rounded-[2.6cqw] max-[720px]:px-[3cqw] {open
										? 'border-brand shadow-[0_0_0_3px_var(--color-brand-tint)]'
										: 'border-card-line focus-visible:border-brand focus-visible:shadow-[0_0_0_3px_var(--color-brand-tint)]'}"
								>
									<span class="text-xl leading-none">{flag(selected.iso)}</span>
									<span class="flex-1 text-left">{selected.code}</span>
									<svg class="size-2.5 flex-none fill-none stroke-ink-muted stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" /></svg>
								</button>
								<input type="hidden" name="code" value={selected.code} />
								{#if open}
									<!-- svelte-ignore a11y_no_static_element_interactions -->
									<div
										onkeydown={(e) => {
											if (e.key === 'Escape') {
												e.stopPropagation();
												closeList(true);
											}
										}}
										class="absolute top-[calc(100%+6px)] left-0 z-[6] w-[max(300px,calc(var(--u)*24))] rounded-[calc(var(--u)*0.9)] border border-card-line bg-tile p-[calc(var(--u)*0.6)] tracking-normal normal-case shadow-sv-2 max-[720px]:w-[min(84vw,340px)] max-[720px]:rounded-[2.6cqw] max-[720px]:p-[2cqw]"
									>
										<span class="relative block">
											<svg class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 fill-none stroke-ink-muted stroke-2 [stroke-linecap:round]" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
											<input
												bind:this={search}
												bind:value={query}
												onkeydown={onSearchKey}
												type="search"
												aria-label={t.searchCountry}
												autocomplete="off"
												class="{field} !min-h-[42px] !pl-10"
											/>
										</span>
										<ul bind:this={list} role="listbox" aria-label={t.countryCode} class="m-0 mt-2 max-h-[252px] list-none overflow-auto p-0">
											{#each shown as c (c.iso)}
												<li
													role="option"
													tabindex="-1"
													aria-selected={c.iso === iso}
													onclick={() => pick(c)}
													onkeydown={(e) => onItemKey(e, c)}
													class="flex cursor-pointer items-center gap-[calc(var(--u)*0.6)] rounded-[calc(var(--u)*0.6)] px-[calc(var(--u)*0.7)] py-[calc(var(--u)*0.5)] font-body text-[15px] font-medium hover:bg-brand-tint focus:bg-brand-tint focus:outline-none max-[720px]:gap-[2.4cqw] max-[720px]:rounded-[1.8cqw] max-[720px]:px-[2.4cqw] max-[720px]:py-[2cqw] {c.iso === iso ? 'text-brand' : 'text-ink'}"
												>
													<span class="text-xl leading-none">{flag(c.iso)}</span>
													<span class="flex-1 truncate">{c.name}</span>
													<span class="tabular-nums {c.iso === iso ? 'text-brand' : 'text-ink-muted'}">{c.code}</span>
												</li>
											{/each}
										</ul>
									</div>
								{/if}
							</div>
							<input class={field} type="tel" name="phone" autocomplete="tel-national" />
						</div>
					</div>
				</div>
				<label class={label}><span>{t.company}</span><input class={field} type="text" name="company" autocomplete="organization" /></label>
				<label class={label}>
					<span>{t.message} <b class="font-extrabold text-brand">*</b></span>
					<textarea class="{field} min-h-[calc(var(--u)*9)] resize-y py-[calc(var(--u)*0.9)] max-[720px]:min-h-[34cqw] max-[720px]:py-[3cqw]" name="message" required></textarea>
				</label>
				<div class="mt-[calc(var(--u)*0.4)] flex flex-wrap items-center justify-between gap-[var(--u)] max-[720px]:flex-col-reverse max-[720px]:items-stretch max-[720px]:gap-[3cqw]">
					<span class="font-body text-[length:max(13px,calc(var(--u)*0.95))] font-medium text-ink-muted max-[720px]:text-center max-[720px]:text-[length:max(13px,3.2cqw)]">{t.required}</span>
					<button
						type="submit"
						class="inline-flex min-h-12 w-max cursor-pointer items-center justify-center gap-[calc(var(--u)*0.6)] rounded-full border-0 bg-brand-field px-[calc(var(--u)*2.2)] font-body text-[length:max(15px,calc(var(--u)*1.1))] font-semibold whitespace-nowrap text-white transition duration-150 ease-out [-webkit-tap-highlight-color:transparent] hover:brightness-110 active:scale-95 motion-reduce:transition-none max-[720px]:min-h-[52px] max-[720px]:w-full max-[720px]:text-[length:max(15px,3.8cqw)]"
					>
						{t.submit}
						<svg class="size-4 fill-none stroke-white stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><use href="#i-arrow" /></svg>
					</button>
				</div>
			{:else}
				<div
					role="status"
					aria-live="polite"
					class="mt-[calc(var(--u)*2.6)] rounded-[calc(var(--u)*0.9)] bg-brand-tint p-[calc(var(--u)*1.4)] font-head text-[length:max(15px,calc(var(--u)*1.05))] font-semibold max-[720px]:mt-[7cqw] max-[720px]:rounded-[2.6cqw] max-[720px]:p-[4cqw] max-[720px]:text-[length:max(15px,3.8cqw)]"
				>
					{t.sent}
				</div>
			{/if}
		</form>
	</div>
</section>
