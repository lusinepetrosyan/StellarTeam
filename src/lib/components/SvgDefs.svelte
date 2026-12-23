<script lang="ts">
	import { STAR_PATH } from '../star-path';
</script>

<!-- Shared SVG definitions (mark, clips, gradients, icons). Render once in the root layout; use with <use href="#id" />. -->
<svg width="0" height="0" class="absolute" aria-hidden="true" focusable="false">
	<defs>
		<path id="stellar-mark" d={STAR_PATH} />
		<clipPath id="mark-clip"><use href="#stellar-mark" /></clipPath>
		<!-- The logo disc: the star inside a round field (colours come from the disc tokens in app.css) -->
		<symbol id="stellar-disc" viewBox="20 0 440 330">
			<circle cx="190" cy="165" r="150" style="fill:var(--color-disc-bg)" />
			<use href="#stellar-mark" style="fill:var(--color-disc-fg)" transform="translate(190 165) scale(.8) translate(-174 -165)" />
		</symbol>

		<!-- Five wedges used to cut the star into pieces for the hero animation -->
		<clipPath id="w1"><polygon points="170,165 -359,-563 170,-735 699,-563" /></clipPath>
		<clipPath id="w2"><polygon points="170,165 699,-563 1026,-113 1026,443" /></clipPath>
		<clipPath id="w3"><polygon points="170,165 1026,443 699,893 170,1065" /></clipPath>
		<clipPath id="w4"><polygon points="170,165 170,1065 -359,893 -686,443" /></clipPath>
		<clipPath id="w5"><polygon points="170,165 -686,443 -686,-113 -359,-563" /></clipPath>

		<radialGradient id="juice" gradientUnits="userSpaceOnUse" cx="140" cy="120" r="190">
			<stop offset="0" stop-color="#ff7a7e" />
			<stop offset=".45" stop-color="#E8202A" />
			<stop offset="1" stop-color="#7a0a12" />
		</radialGradient>
		<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stop-color="#fff" stop-opacity=".6" />
			<stop offset="1" stop-color="#fff" stop-opacity="0" />
		</linearGradient>
		<linearGradient id="reflect" gradientUnits="userSpaceOnUse" x1="0" y1="294" x2="0" y2="110">
			<stop offset="0" stop-color="#E8202A" stop-opacity=".45" />
			<stop offset="1" stop-color="#E8202A" stop-opacity="0" />
		</linearGradient>
		<radialGradient id="horizon" cx=".55" cy="1" r=".75">
			<stop offset="0" stop-color="#E8202A" stop-opacity="1" />
			<stop offset="1" stop-color="#E8202A" stop-opacity="0" />
		</radialGradient>
		<!-- Star fills for the hero test variants (/hero/1 … /hero/10) -->
		<radialGradient id="juice-white" gradientUnits="userSpaceOnUse" cx="140" cy="100" r="260">
			<stop offset="0" stop-color="#ffffff" />
			<stop offset=".7" stop-color="#f6f3ee" />
			<stop offset="1" stop-color="#e6e0d6" />
		</radialGradient>
		<linearGradient id="juice-neon" x1="0" y1="35" x2="0" y2="294" gradientUnits="userSpaceOnUse">
			<stop offset="0" stop-color="#ff7a81" />
			<stop offset=".5" stop-color="#ff2a35" />
			<stop offset="1" stop-color="#a00c14" />
		</linearGradient>
		<linearGradient id="juice-gloss" x1="0" y1="35" x2="0" y2="294" gradientUnits="userSpaceOnUse">
			<stop offset="0" stop-color="#ff9aa0" />
			<stop offset=".22" stop-color="#ff3a44" />
			<stop offset=".6" stop-color="#d31821" />
			<stop offset="1" stop-color="#7a0a10" />
		</linearGradient>
		<linearGradient id="juice-glass" x1="34" y1="35" x2="476" y2="294" gradientUnits="userSpaceOnUse">
			<stop offset="0" stop-color="#fff" stop-opacity=".55" />
			<stop offset=".5" stop-color="#fff" stop-opacity=".18" />
			<stop offset="1" stop-color="#fff" stop-opacity=".45" />
		</linearGradient>
		<filter id="soft-shadow" x="-30%" y="-400%" width="160%" height="900%"><feGaussianBlur stdDeviation="14" /></filter>
		<radialGradient id="flash-grad">
			<stop offset="0" stop-color="#fff" />
			<stop offset=".3" stop-color="#ffd3d5" />
			<stop offset="1" stop-color="#E8202A" stop-opacity="0" />
		</radialGradient>

		<!-- Icons (add the rest from the design here as sections need them) -->
		<symbol id="i-wallet" viewBox="0 0 24 24">
			<rect x="3" y="6" width="18" height="13" rx="2" />
			<path d="M3 10h18" />
			<circle cx="16.5" cy="14.5" r="1.2" />
		</symbol>
		<symbol id="i-chat" viewBox="0 0 24 24">
			<path d="M4 5h16v10H9l-5 4z" />
			<path d="M8 9h8M8 12h5" />
		</symbol>
		<symbol id="i-igame" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="9.5" />
			<circle cx="12" cy="12" r="6" />
			<path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
			<path d="M9.6 9.3h4.8l-2.6 5.6" />
		</symbol>
		<symbol id="i-shield" viewBox="0 0 24 24">
			<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
			<path d="M9 12l2 2 4-4" />
		</symbol>
		<symbol id="i-screen" viewBox="0 0 24 24">
			<rect x="3" y="4" width="18" height="12" rx="2" />
			<path d="M8 20h8M12 16v4" />
		</symbol>
		<symbol id="i-plug" viewBox="0 0 24 24">
			<path d="M9 3v5M15 3v5" />
			<path d="M6 8h12v4a6 6 0 0 1-12 0z" />
			<path d="M12 18v3" />
		</symbol>
		<symbol id="i-dice" viewBox="0 0 24 24">
			<rect x="4" y="4" width="16" height="16" rx="3" />
			<path d="M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01" />
		</symbol>
		<symbol id="i-cards" viewBox="0 0 24 24">
			<rect x="7" y="4" width="11" height="15" rx="2" transform="rotate(8 12.5 11.5)" />
			<rect x="5" y="6" width="11" height="15" rx="2" transform="rotate(-8 10.5 13.5)" />
		</symbol>
		<symbol id="i-chipc" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="8" />
			<circle cx="12" cy="12" r="3.5" />
			<path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
		</symbol>
		<!-- A casino chip: round edge, dashed ring of edge marks, round centre -->
		<symbol id="i-pokerchip" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="9.5" />
			<circle cx="12" cy="12" r="6.6" style="stroke-dasharray:2.6 2.6" />
			<circle cx="12" cy="12" r="3.2" />
		</symbol>
		<symbol id="i-people" viewBox="0 0 24 24">
			<circle cx="12" cy="8" r="3" />
			<circle cx="5.5" cy="10" r="2" />
			<circle cx="18.5" cy="10" r="2" />
			<path d="M7 19c0-2.8 2.2-5 5-5s5 2.2 5 5" />
			<path d="M2 18c0-2 1.5-3.5 3.5-3.5M22 18c0-2-1.5-3.5-3.5-3.5" />
		</symbol>
		<symbol id="i-gift" viewBox="0 0 24 24">
			<rect x="4" y="9" width="16" height="11" rx="2" />
			<path d="M4 13h16M12 9v11M12 9c-2-4-6-4-6-1s4 1 6 1zm0 0c2-4 6-4 6-1s-4 1-6 1z" />
		</symbol>
		<symbol id="i-bell" viewBox="0 0 24 24">
			<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" />
			<path d="M10 20a2 2 0 0 0 4 0" />
		</symbol>
		<symbol id="i-wave" viewBox="0 0 24 24">
			<path d="M2 14c3-6 6-6 9 0s6 6 9 0" />
			<path d="M2 18c3-6 6-6 9 0s6 6 9 0" opacity=".5" />
		</symbol>
		<symbol id="i-bars" viewBox="0 0 24 24"><path d="M5 20V12M10 20V6M15 20V10M20 20V4" /></symbol>
		<symbol id="i-chart" viewBox="0 0 24 24">
			<path d="M3 18l5-6 4 3 5-7 4 4" />
			<path d="M3 21h18" />
		</symbol>
		<symbol id="i-card" viewBox="0 0 24 24">
			<rect x="3" y="6" width="18" height="12" rx="2" />
			<path d="M3 10h18M7 15h4" />
		</symbol>
		<symbol id="i-globe" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="9" />
			<path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
		</symbol>
		<symbol id="i-help" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="9" />
			<path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01" />
		</symbol>
		<symbol id="i-mail" viewBox="0 0 24 24">
			<rect x="3" y="5" width="18" height="14" rx="2" />
			<path d="M3 7l9 6 9-6" />
		</symbol>
		<symbol id="i-phone" viewBox="0 0 24 24">
			<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
		</symbol>
		<symbol id="i-pin" viewBox="0 0 24 24">
			<path d="M12 21s7-6.5 7-11a7 7 0 1 0-14 0c0 4.5 7 11 7 11z" />
			<circle cx="12" cy="10" r="2.5" />
		</symbol>
		<symbol id="i-in" viewBox="0 0 24 24">
			<rect x="3" y="9" width="4" height="12" />
			<circle cx="5" cy="5" r="2" />
			<path d="M10 21v-7a3 3 0 0 1 6 0v7M10 9v12M16 21v-7" />
		</symbol>
		<symbol id="i-fb" viewBox="0 0 24 24">
			<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
		</symbol>
		<symbol id="i-wa" viewBox="0 0 24 24">
			<path d="M4 20l1.5-4A8 8 0 1 1 8.5 19z" />
			<path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z" />
		</symbol>
		<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></symbol>
		<symbol id="i-compass" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="9" />
			<path d="M15.5 8.5l-2 5-5 2 2-5z" />
		</symbol>
		<symbol id="i-chip" viewBox="0 0 24 24">
			<rect x="7" y="7" width="10" height="10" rx="2" />
			<path d="M10 2v5M14 2v5M10 17v5M14 17v5M2 10h5M2 14h5M17 10h5M17 14h5" />
		</symbol>
		<symbol id="i-core" viewBox="0 0 24 24">
			<circle cx="12" cy="12" r="3" />
			<path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
		</symbol>
		<symbol id="i-key" viewBox="0 0 24 24">
			<circle cx="8" cy="12" r="4" />
			<path d="M12 12h9M18 12v3M15 12v2" />
		</symbol>
		<symbol id="i-book" viewBox="0 0 24 24">
			<path d="M4 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z" />
			<path d="M20 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z" />
		</symbol>
		<symbol id="i-arrow" viewBox="0 0 24 24">
			<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
		</symbol>
		<!-- Why This Structure Matters: the four suits of the card hand -->
		<symbol id="s-spade" viewBox="0 0 24 24"><path d="M12 1.5C9.5 6 3 8.6 3 13.4a4.3 4.3 0 0 0 8 2.2c-.2 2.4-1.2 4.3-3.4 6.4h8.8c-2.2-2.1-3.2-4-3.4-6.4a4.3 4.3 0 0 0 8-2.2C21 8.6 14.5 6 12 1.5z" fill="currentColor" stroke="none" /></symbol>
		<symbol id="s-heart" viewBox="0 0 24 24"><path d="M12 21.5S2.5 15.5 2.5 8.8A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2.3c0 6.7-9.5 12.7-9.5 12.7z" fill="currentColor" stroke="none" /></symbol>
		<symbol id="s-club" viewBox="0 0 24 24"><path d="M12 1.8a4.2 4.2 0 0 0-3.4 6.7 4.2 4.2 0 1 0 2.4 7.3c-.2 2.4-1.2 4.2-3.4 6.2h8.8c-2.2-2-3.2-3.8-3.4-6.2a4.2 4.2 0 1 0 2.4-7.3A4.2 4.2 0 0 0 12 1.8z" fill="currentColor" stroke="none" /></symbol>
		<symbol id="s-diamond" viewBox="0 0 24 24"><path d="M12 1.5 20.5 12 12 22.5 3.5 12z" fill="currentColor" stroke="none" /></symbol>
		<!-- Resources: the symbols on the post tiles -->
		<symbol id="g-seven" viewBox="0 0 40 40"><path d="M8 8h24l-14 26" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></symbol>
		<symbol id="g-diamond" viewBox="0 0 40 40"><path d="M20 4l14 12-14 20L6 16z" fill="currentColor"/><path d="M6 16h28M13 16l7 20M27 16l-7 20M20 4l-7 12M20 4l7 12" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none"/></symbol>
		<symbol id="g-model" viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="20" r="4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 7v9M8.7 26.5l7.8-4.5M31.3 26.5l-7.8-4.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /></symbol>
		<symbol id="g-bet" viewBox="0 0 40 40"><circle cx="11" cy="20" r="6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 14v2M11 24v2M5 20h2M15 20h2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M19 20h8m-3-3l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><rect x="29" y="11" width="8" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 16h2M32 20h2M32 24h2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /></symbol>
		<symbol id="g-anatomy" viewBox="0 0 40 40"><path d="M20 7l12 6-12 6-12-6z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 20l12 6 12-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 27l12 6 12-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /></symbol>
		<symbol id="g-bell" viewBox="0 0 40 40"><path d="M20 5c7 0 11 5 11 12v7l4 6H5l4-6v-7c0-7 4-12 11-12z" fill="currentColor"/><circle cx="20" cy="34" r="3.5" fill="currentColor"/></symbol>
		<symbol id="g-bar" viewBox="0 0 40 40"><rect x="4" y="8" width="32" height="7" rx="2" fill="currentColor"/><rect x="4" y="17" width="32" height="7" rx="2" fill="currentColor"/><rect x="4" y="26" width="32" height="7" rx="2" fill="currentColor"/></symbol>
		<!-- A pair of fanned playing cards with a spade (the spade takes --gem-pip, brand red on a white symbol, white on a red one) -->
		<!-- The five lobby symbols below are scaled so each paints about the same area as the pair of cards (optical size, not box size) and is centred on 19.5/19.5; the outer <g> does the scaling -->
		<!-- Two dice, a five in front and a three tumbling behind (pips take --gem-pip like the spade above) -->
		<symbol id="g-dice" viewBox="0 0 40 40"><g transform="translate(3.1 3.67) scale(0.816)"><g transform="rotate(16 28 13)"><rect x="19" y="4" width="18" height="18" rx="4.5" fill="currentColor" opacity=".6"/><g fill="var(--gem-pip, #e8202a)" opacity=".9"><circle cx="23.5" cy="8.5" r="1.9"/><circle cx="28" cy="13" r="1.9"/><circle cx="32.5" cy="17.5" r="1.9"/></g></g><g transform="rotate(-10 15 23)"><rect x="3" y="11" width="24" height="24" rx="6" fill="currentColor"/><g fill="var(--gem-pip, #e8202a)"><circle cx="9" cy="17" r="2.4"/><circle cx="21" cy="17" r="2.4"/><circle cx="15" cy="23" r="2.4"/><circle cx="9" cy="29" r="2.4"/><circle cx="21" cy="29" r="2.4"/></g></g></g></symbol>
		<!-- A tennis ball, the two facing seam curves in --gem-pip -->
		<symbol id="g-tennis" viewBox="0 0 40 40"><g transform="translate(3.7 3.7) scale(0.79)"><circle cx="20" cy="20" r="16" fill="currentColor"/><path d="M9.3 9.3C18 14 18 26 9.3 30.7M30.7 9.3C22 14 22 26 30.7 30.7" fill="none" stroke="var(--gem-pip, #e8202a)" stroke-width="2.6" stroke-linecap="round"/></g></symbol>
		<!-- A stack of four casino chips seen from the side, the edge marks in --gem-pip -->
		<symbol id="g-stack" viewBox="0 0 40 40"><g transform="translate(3.1 1.46) scale(0.82)"><g fill="currentColor"><ellipse cx="20" cy="32" rx="15" ry="4.5"/><rect x="5" y="26" width="30" height="6"/><ellipse cx="20" cy="26" rx="15" ry="4.5"/><rect x="5" y="19" width="30" height="7"/><ellipse cx="20" cy="19" rx="15" ry="4.5"/><rect x="5" y="12" width="30" height="7"/><ellipse cx="20" cy="12" rx="15" ry="4.5"/></g><ellipse cx="20" cy="12" rx="9.5" ry="2.8" fill="none" stroke="var(--gem-pip, #e8202a)" stroke-width="2" stroke-dasharray="3.2 2.8"/><path d="M5 12a15 4.5 0 0 0 30 0M5 19a15 4.5 0 0 0 30 0M5 26a15 4.5 0 0 0 30 0" fill="none" stroke="var(--gem-pip, #e8202a)" stroke-width="1.7" stroke-linecap="round"/></g></symbol>
		<!-- A slot cabinet with three reels and a lever, the reels and the pay line in --gem-pip -->
		<symbol id="g-slot" viewBox="0 0 40 40"><g transform="translate(2.94 3.46) scale(0.8)"><rect x="4" y="7" width="27" height="28" rx="4.5" fill="currentColor"/><g fill="var(--gem-pip, #e8202a)"><rect x="8" y="12" width="5.8" height="10" rx="1.6"/><rect x="14.6" y="12" width="5.8" height="10" rx="1.6"/><rect x="21.2" y="12" width="5.8" height="10" rx="1.6"/><rect x="10" y="26.5" width="15" height="3.2" rx="1.6"/></g><path d="M34 21V11" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="34" cy="8.5" r="3.4" fill="currentColor"/></g></symbol>
		<symbol id="g-pair" viewBox="0 0 40 40"><rect x="13" y="6" width="17" height="24" rx="3" fill="currentColor" opacity=".55" transform="rotate(12 21.5 18)"/><rect x="8" y="9" width="17" height="24" rx="3" fill="currentColor" transform="rotate(-8 16.5 21)"/><path d="M16.5 15c-1.6 2.6-4.6 4-4.6 6.7a2.5 2.5 0 0 0 4.3 1.6c0 1.3-.5 2.2-1.6 3.1h3.8c-1.1-.9-1.6-1.8-1.6-3.1a2.5 2.5 0 0 0 4.3-1.6c0-2.7-3-4.1-4.6-6.7z" fill="var(--gem-pip, #e8202a)" stroke="none" transform="rotate(-8 16.5 21)"/></symbol>
		<symbol id="g-cherry" viewBox="0 0 40 40"><path d="M22 6c-6 4-10 10-10 18M22 6c4 3 8 8 10 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="27" r="7" fill="currentColor"/><circle cx="29" cy="24" r="6" fill="currentColor"/></symbol>
	</defs>
</svg>
