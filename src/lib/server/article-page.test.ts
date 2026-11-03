import { describe, expect, it } from "vitest";

import { load } from "../../routes/indiehackers/[slug]/+page.server";

describe("article page data", () => {
	it.each(["en", "ko", "hi"])("returns HTML without raw Markdown in %s", async (locale) => {
		const data = await load({
			params: { slug: "carrd" },
			url: new URL(`https://example.test/${locale}/indiehackers/carrd/`),
		} as Parameters<typeof load>[0]);

		expect(data.post).not.toHaveProperty("body");
		expect(data.post.locale).toBe(locale);
		expect(data.bodyHtml).toContain("<p>");
		// The long Korean example must get a safe mid-article placement too.
		if (locale === "ko") {
			expect(data.midArticleAdOffset).not.toBeNull();
			expect(data.bodyHtml.slice(0, data.midArticleAdOffset!)).toMatch(/<\/p>$/);
		}
		expect(data.tagLabels.length).toBeGreaterThan(0);
	});
});
