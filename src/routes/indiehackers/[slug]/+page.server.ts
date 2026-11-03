import type { EntryGenerator, PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { renderArticleMarkdown } from "$lib/server/markdown";
import { findMidArticleAdOffset } from "$lib/server/article-ad-placement";
import { baseLocale } from "$lib/site-locales";
import {
	getAdjacentIndiehackersPosts,
	getIndiehackersPostEntries,
	getIndiehackersPostForLocale,
	getIndiehackersPostTagLabels,
	indiehackersPostDetails,
	indiehackersPosts,
} from "$lib/server/indiehackers-posts";
import { getPathLocale } from "$lib/site-locales";
import {
	getStoryCollectionForSlug,
	getStoryCollectionPosts,
	getStoryPosts,
	getStoryPostTagLabels,
} from "$lib/story-collections";

export const prerender = true;

export const entries: EntryGenerator = () => getIndiehackersPostEntries(indiehackersPostDetails);

export const load = (({ params, url }) => {
	const locale = getPathLocale(url.pathname) ?? baseLocale;
	const postDetail = getIndiehackersPostForLocale(indiehackersPostDetails, params.slug, locale);

	if (!postDetail) {
		error(404, "Not Found");
	}
	const { body, ...post } = postDetail;

	const collection = getStoryCollectionForSlug(params.slug);
	const story = collection ? getStoryPosts(collection, [post])[0] : null;
	const bodyHtml = renderArticleMarkdown(body);
	return {
		post,
		tagLabels: story
			? getStoryPostTagLabels(story, post.locale)
			: getIndiehackersPostTagLabels(post),
		bodyHtml,
		midArticleAdOffset: findMidArticleAdOffset(bodyHtml),
		collection,
		adjacentPosts: getAdjacentIndiehackersPosts(
			getStoryCollectionPosts(indiehackersPosts, collection),
			params.slug,
			locale,
		),
	};
}) satisfies PageServerLoad;
