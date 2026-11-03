import { describe, expect, it } from "vitest";
import { getIndiehackersCopy } from "./indiehackers";
import { load as loadLayout } from "../../routes/+layout.server";

describe("localized indiehackers delivery", () => {
	it("omits the catalog from article and privacy responses", async () => {
		for (const path of [
			"/indiehackers/carrd/",
			"/ko/indiehackers/carrd/",
			"/privacy/",
			"/ko/privacy/",
		]) {
			const layout = await loadLayout({ url: new URL(path, "https://example.test") } as Parameters<
				typeof loadLayout
			>[0]);
			expect(layout.indiehackersPosts).toEqual([]);
		}
	});
	it.each(["en", "ko", "zh", "es", "fr", "hi"])(
		"includes the localized catalog on the %s home page",
		async (locale) => {
			const path = locale === "en" ? "/" : `/${locale}/`;
			const layout = await loadLayout({ url: new URL(path, "https://example.test") } as Parameters<
				typeof loadLayout
			>[0]);
			expect(layout.indiehackersPosts.length).toBeGreaterThan(0);
			expect(layout.indiehackersPosts.every((post) => post.locale === locale)).toBe(true);
		},
	);
	it("returns localized indiehackers copy from the layout", async () => {
		for (const locale of ["en", "ko"] as const) {
			const layout = await loadLayout({
				url: new URL(`https://example.test/${locale}/indiehackers`),
			} as Parameters<typeof loadLayout>[0]);

			expect(layout.indiehackers).toEqual(getIndiehackersCopy(locale));
			expect(Object.keys(layout.indiehackers).sort()).toEqual(["paragraphs", "title"]);
		}
	});

	it("returns localized indiehackers posts from the layout", async () => {
		const layout = await loadLayout({
			url: new URL("https://example.test/ko/indiehackers"),
		} as Parameters<typeof loadLayout>[0]);

		expect(layout.indiehackersPosts.length).toBeGreaterThan(3);
		expect(layout.indiehackersPosts.every((post) => post.locale === "ko")).toBe(true);
		const dates = layout.indiehackersPosts.map((post) => post.publishedAt);
		expect(dates).toEqual([...dates].sort().reverse());
		expect(layout.indiehackersPosts.map((post) => post.slug)).toEqual(
			expect.arrayContaining(["key-values", "buttondown", "photopea", "carrd"]),
		);
	});
});
