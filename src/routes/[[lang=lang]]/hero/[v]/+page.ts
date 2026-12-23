// TEST ONLY: the home page with one of ten alternative hero designs, /hero/1 … /hero/10 (and /tr/hero/n).
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const entries = () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((n) => [{ v: String(n) }, { lang: 'tr', v: String(n) }]);

export const load: PageLoad = ({ params }) => {
	const v = Number(params.v);
	if (!Number.isInteger(v) || v < 1 || v > 10) error(404);
	return { v };
};
