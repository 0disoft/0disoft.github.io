export const MID_ARTICLE_AD_MIN_CHARACTERS = 3000;
export const MID_ARTICLE_AD_MIN_PARAGRAPHS = 8;

const voidTags = new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr",
]);

function textLength(text: string): number {
	return text.replace(/&(?:#x[\da-f]+|#\d+|[a-z][\da-z]*);/gi, "x").replace(/\s+/g, " ").length;
}

// Only accepts HTML produced by renderArticleMarkdown, which escapes raw HTML.
// Track nesting so list items, quotes and code blocks are never split by an ad.
export function findMidArticleAdOffset(html: string): number | null {
	const paragraphs: { offset: number; characters: number }[] = [];
	let depth = 0;
	let characters = 0;
	let previousEnd = 0;
	for (const tag of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/gi)) {
		characters += textLength(html.slice(previousEnd, tag.index));
		previousEnd = tag.index + tag[0].length;
		const name = tag[2].toLowerCase();
		if (voidTags.has(name)) continue;
		if (tag[1]) {
			depth--;
			if (depth === 0 && name === "p") paragraphs.push({ offset: previousEnd, characters });
		} else {
			depth++;
		}
	}
	characters += textLength(html.slice(previousEnd));
	if (
		characters < MID_ARTICLE_AD_MIN_CHARACTERS ||
		paragraphs.length < MID_ARTICLE_AD_MIN_PARAGRAPHS
	)
		return null;
	// Leave at least two full paragraphs on either side of the ad.
	const candidates = paragraphs.slice(1, -2);
	const midpoint = characters / 2;
	const best = candidates.reduce((closest, candidate) =>
		Math.abs(candidate.characters - midpoint) < Math.abs(closest.characters - midpoint)
			? candidate
			: closest,
	);
	// Avoid a split at the edge when most content is in one unusually large block.
	return best.characters >= characters * 0.3 && best.characters <= characters * 0.7
		? best.offset
		: null;
}
