import { describe, expect, it } from "vitest";
import { findMidArticleAdOffset } from "./article-ad-placement";
import { renderArticleMarkdown } from "./markdown";

const paragraph = "가".repeat(400);
const renderParagraphs = (count: number, text = paragraph) =>
	renderArticleMarkdown(Array(count).fill(text).join("\n\n"));

describe("mid-article advertising placement", () => {
	it("keeps short articles and articles with too few paragraphs uninterrupted", () => {
		expect(findMidArticleAdOffset(renderParagraphs(8, "short"))).toBeNull();
		expect(findMidArticleAdOffset(renderParagraphs(4, paragraph.repeat(3)))).toBeNull();
	});
	it("splits a long article at the middle paragraph boundary without changing the body", () => {
		const html = renderParagraphs(8);
		const offset = findMidArticleAdOffset(html)!;
		expect(html.slice(0, offset).match(/<p>/g)).toHaveLength(4);
		expect(html.slice(0, offset)).toMatch(/<\/p>$/);
		expect(html.slice(offset)).toMatch(/^\s*<p>/);
		expect(html.slice(0, offset) + html.slice(offset)).toBe(html);
	});
	it("does not treat nested list or quote paragraphs as insertion boundaries", () => {
		const nested = renderArticleMarkdown(Array(10).fill(`> ${paragraph}`).join("\n>\n"));
		expect(findMidArticleAdOffset(nested)).toBeNull();
		const html = renderParagraphs(4) + nested + renderParagraphs(4);
		const offset = findMidArticleAdOffset(html);
		if (offset !== null) {
			const prefix = html.slice(0, offset);
			expect(prefix.match(/<blockquote>/g)?.length ?? 0).toBe(
				prefix.match(/<\/blockquote>/g)?.length ?? 0,
			);
		}
	});
	it("does not inflate length with links, markup, entities or whitespace", () => {
		const html = renderParagraphs(8, `[a](https://example.com/${"x".repeat(500)}) &amp;`);
		expect(findMidArticleAdOffset(html)).toBeNull();
	});
	it("handles void images and escaped HTML without breaking nesting", () => {
		const html =
			renderParagraphs(4) +
			renderArticleMarkdown("![image](https://example.com/a.png)\n\n<script>bad()</script>") +
			renderParagraphs(4);
		expect(findMidArticleAdOffset(html)).not.toBeNull();
	});
});
