import type { Article } from './lib/articles';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** set by the post route (/post/<slug>); the root layout reads it for the <title> */
			post?: Article;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
