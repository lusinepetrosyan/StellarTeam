import { error } from '@sveltejs/kit';
import { ARTICLES_BY_SLUG, ARTICLE_SLUGS } from '../../../../lib/articles';
import type { PageLoad } from './$types';

// Every post is built to plain HTML in both languages: "/post/<slug>" and "/tr/post/<slug>". The article text itself is English (as on stellar.team).
export const entries = () => ARTICLE_SLUGS.flatMap((slug) => [{ slug }, { lang: 'tr', slug }]);

export const load: PageLoad = ({ params }) => {
	const post = ARTICLES_BY_SLUG[params.slug];
	if (!post) error(404, 'Not found');
	return { post };
};
