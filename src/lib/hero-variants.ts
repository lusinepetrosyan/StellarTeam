// TEST ONLY: the ten hero variants shown at /hero/1 … /hero/10. `theme` is forced on those pages; `field` tells the nav to sit
// transparent on the colour field (see app.css, "hero test variants").
export const HERO_VARIANTS: { name: string; note: string; theme: 'light' | 'dark'; field: 'red' | 'dark' | 'none'; swatch: string }[] = [
	{ name: 'Red field', note: 'Brand red as the whole first screen, a glossy white star, light ribbons.', theme: 'light', field: 'red', swatch: 'radial-gradient(120% 90% at 85% 20%,#ff4a53,#e8202a 45%,#c6151e)' },
	{ name: 'Midnight neon', note: 'Near-black field, the star lit from inside with a halo.', theme: 'dark', field: 'dark', swatch: 'radial-gradient(70% 60% at 70% 55%,#2a0d12,#07080c 70%)' },
	{ name: 'Split panel', note: 'White text half, red half with the star across the edge.', theme: 'light', field: 'none', swatch: 'linear-gradient(90deg,#fff 50%,#e8202a 50%)' },
	{ name: 'Stage light', note: 'Dark red velvet, one spotlight, the star on a stage.', theme: 'dark', field: 'dark', swatch: 'radial-gradient(60% 50% at 50% 0%,#5a0b12,#220408 60%,#120305)' },
	{ name: 'Monolith', note: 'Warm ivory, the star as a thick extruded red solid.', theme: 'light', field: 'none', swatch: 'radial-gradient(80% 70% at 75% 60%,#fff,#f7f3ea 70%)' },
	{ name: 'Billboard', note: 'Red field, the star huge and bleeding off the right edge.', theme: 'light', field: 'red', swatch: 'linear-gradient(135deg,#ff3842,#e8202a 50%,#b9131c)' },
	{ name: 'Orbit', note: 'Dark field, the slogan as kicker, rings around the star.', theme: 'dark', field: 'dark', swatch: 'radial-gradient(60% 70% at 72% 50%,#1b0a10,#07080c 70%)' },
	{ name: 'The card', note: 'A white playing card tilted on red felt, the star as its suit.', theme: 'light', field: 'red', swatch: 'radial-gradient(80% 80% at 70% 50%,#9c1018,#4a080d 75%)' },
	{ name: 'Glass star', note: 'Red to crimson with light ribbons, the star as glass.', theme: 'light', field: 'red', swatch: 'linear-gradient(120deg,#ff3842,#c3151e 55%,#7d0b12)' },
	{ name: 'Ink and red', note: 'Dark ink, a red light band, the star standing in front of About.', theme: 'dark', field: 'dark', swatch: 'linear-gradient(180deg,#0f1114 55%,#e8202a)' }
];
