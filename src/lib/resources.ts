// The articles shown on the Resources page and in the home page lobby. They are posts on stellar.team (in English).
// `gem` is the symbol on the tile in the home page lobby (see SvgDefs: g-pair, g-dice, g-tennis, g-stack, g-slot), `month` is 1-12, `day` the day of the month.
// Every post has its own page on this site (/post/<slug>, text in src/lib/articles.ts), so the tiles link there; `url` is the post on stellar.team.
export type Post = { url: string; slug?: string; title: string; gem: string; month: number; day: number };

const base = 'https://www.stellar.team/post/';

// newest first
export const POSTS: Post[] = [
	{ url: base + 'third-party-integrations-what-operators-own-and-what-they-still-depend-on', slug: 'third-party-integrations-what-operators-own-and-what-they-still-depend-on', title: 'Third-Party Integrations: What Operators Own and What They Still Depend On', gem: 'g-slot', month: 10, day: 18 },
	{ url: base + 'knowledge-transfer-in-igaming-why-great-software-alone-isn-t-enough', slug: 'knowledge-transfer-in-igaming-why-great-software-alone-isn-t-enough', title: 'Knowledge Transfer in iGaming: Why Great Software Alone Isn’t Enough', gem: 'g-pair', month: 10, day: 3 },
	{ url: base + 'choosing-the-right-payment-strategy-for-your-igaming-platform', slug: 'choosing-the-right-payment-strategy-for-your-igaming-platform', title: 'Choosing the Right Payment Strategy for Your iGaming Platform', gem: 'g-stack', month: 9, day: 24 },
	{ url: base + 'how-to-evaluate-an-igaming-platform-before-you-buy', slug: 'how-to-evaluate-an-igaming-platform-before-you-buy', title: 'How to Evaluate an iGaming Platform Before You Buy', gem: 'g-dice', month: 9, day: 24 },
	{ url: base + 'migrating-an-igaming-platform-without-losing-players-balances-or-history', slug: 'migrating-an-igaming-platform-without-losing-players-balances-or-history', title: 'Migrating an iGaming Platform Without Losing Players, Balances or History', gem: 'g-tennis', month: 9, day: 16 },
	{ url: base + 'microservices-in-igaming-what-modularity-means-for-operators', slug: 'microservices-in-igaming-what-modularity-means-for-operators', title: 'Microservices in iGaming: What Modularity Means for Operators', gem: 'g-slot', month: 8, day: 29 },
	{ url: base + 'building-an-in-house-igaming-technology-team', slug: 'building-an-in-house-igaming-technology-team', title: 'Building an In-House iGaming Technology Team', gem: 'g-pair', month: 8, day: 14 },
	{ url: base + 'what-full-source-code-ownership-really-requires', slug: 'what-full-source-code-ownership-really-requires', title: 'What Full Source Code Ownership Really Requires', gem: 'g-dice', month: 8, day: 7 },
	{ url: base + 'the-anatomy-of-an-online-casino-platform-breaking-down-the-core-components', slug: 'the-anatomy-of-an-online-casino-platform-breaking-down-the-core-components', title: 'The Anatomy of an Online Casino Platform: Breaking Down the Core Components', gem: 'g-slot', month: 7, day: 17 },
	{ url: base + 'what-happens-behind-the-scenes-when-a-player-places-a-bet', slug: 'what-happens-behind-the-scenes-when-a-player-places-a-bet', title: 'What Happens Behind the Scenes When a Player Places a Bet?', gem: 'g-stack', month: 7, day: 9 },
	{ url: base + 'architecture-explained-how-an-igaming-platform-works-behind-the-scenes', slug: 'architecture-explained-how-an-igaming-platform-works-behind-the-scenes', title: 'Architecture Explained: How an iGaming Platform Works Behind the Scenes', gem: 'g-tennis', month: 6, day: 17 },
	{ url: base + 'source-code-ownership-vs-provider-dependency-choosing-the-right-operating-model', slug: 'source-code-ownership-vs-provider-dependency-choosing-the-right-operating-model', title: 'Source Code Ownership vs. Provider Dependency: Choosing the Right Operating Model', gem: 'g-pair', month: 6, day: 3 },
	{ url: base + 'igaming-operating-models-explained-who-runs-what-after-launch', slug: 'igaming-operating-models-explained-who-runs-what-after-launch', title: 'iGaming Operating Models Explained: Who Runs What After Launch?', gem: 'g-tennis', month: 5, day: 30 },
	{ url: base + 'how-igaming-platforms-actually-work', slug: 'how-igaming-platforms-actually-work', title: 'How iGaming Platforms Actually Work', gem: 'g-dice', month: 5, day: 24 }
];

// The five tiles on the home page (the source picks these, with their own symbols)
export const LOBBY: { url: string; slug?: string; title: string; gem: string }[] = [
	{ url: base + 'building-an-in-house-igaming-technology-team', slug: 'building-an-in-house-igaming-technology-team', title: 'Building an In-House iGaming Technology Team', gem: 'g-pair' },
	{ url: base + 'what-full-source-code-ownership-really-requires', slug: 'what-full-source-code-ownership-really-requires', title: 'What Full Source Code Ownership Really Requires', gem: 'g-dice' },
	{ url: base + 'igaming-operating-models-explained-who-runs-what-after-launch', slug: 'igaming-operating-models-explained-who-runs-what-after-launch', title: 'iGaming Operating Models Explained: Who Runs What After Launch?', gem: 'g-tennis' },
	{ url: base + 'what-happens-behind-the-scenes-when-a-player-places-a-bet', slug: 'what-happens-behind-the-scenes-when-a-player-places-a-bet', title: 'What Happens Behind the Scenes When a Player Places a Bet?', gem: 'g-stack' },
	{ url: base + 'the-anatomy-of-an-online-casino-platform-breaking-down-the-core-components', slug: 'the-anatomy-of-an-online-casino-platform-breaking-down-the-core-components', title: 'The Anatomy of an Online Casino Platform: Breaking Down the Core Components', gem: 'g-slot' }
];

/** "Oct 18" in English, "18 Eki" in Turkish (the year is irrelevant, so a fixed one is used) */
export function formatDay(lang: string, month: number, day: number, style: 'short' | 'long' = 'short') {
	const d = new Date(Date.UTC(2025, month - 1, day));
	return new Intl.DateTimeFormat(lang, { month: style, day: style === 'short' ? 'numeric' : undefined, timeZone: 'UTC' }).format(d);
}
