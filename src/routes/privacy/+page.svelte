<script lang="ts">
	import SiteSurface from "$lib/site-surface.svelte";
	import { getI18n } from "$lib/i18n";
	import { siteProfile } from "$lib/site-profile";
 const i18n = getI18n();
</script>

<svelte:head>
	<title>{$i18n.t("site:privacy_page_title")} · {siteProfile.name}</title>
</svelte:head>

<SiteSurface>
	<article class="privacy-document" aria-labelledby="privacy-title">
		<header>
			<h1 id="privacy-title">{$i18n.t("site:privacy_page_title")}</h1>
			<p>{$i18n.t("site:privacy_page_intro")}</p>
		</header>

		<section aria-labelledby="privacy-analytics-title">
			<h2 id="privacy-analytics-title">
				{$i18n.t("site:privacy_analytics_title")}
			</h2>
			<p>{$i18n.t("site:privacy_analytics_body")}</p>
		</section>

		<section aria-labelledby="privacy-ads-title">
			<h2 id="privacy-ads-title">
				{$i18n.t("site:privacy_ads_title")}
			</h2>
			<p>{$i18n.t("site:privacy_ads_body")}</p>
			<p>
				<a href="https://policies.google.com/technologies/partner-sites">
					{$i18n.t("site:privacy_google_data_link")}
				</a>
			</p>
		</section>

		<section aria-labelledby="privacy-cookies-title">
			<h2 id="privacy-cookies-title">
				{$i18n.t("site:privacy_cookies_title")}
			</h2>
			<p>{$i18n.t("site:privacy_cookies_body")}</p>
		</section>

		<section aria-labelledby="privacy-choices-title">
			<h2 id="privacy-choices-title">
				{$i18n.t("site:privacy_choices_title")}
			</h2>
			<p>{$i18n.t("site:privacy_choices_body")}</p>
			<ul>
				<li><a href="https://myadcenter.google.com/personalizationoff">{$i18n.t("site:privacy_google_ad_settings_link")}</a></li>
				<li><a href="https://optout.aboutads.info/">{$i18n.t("site:privacy_ad_choices_link")}</a></li>
			</ul>
		</section>
	</article>
</SiteSurface>

<style>
	.privacy-document {
		display: grid;
		max-width: min(100%, 48rem);
		gap: 1.45rem;
		color: var(--foreground);
	}

	.privacy-document header {
		display: grid;
		gap: 0.65rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid color-mix(in oklch, var(--border) 72%, transparent);
	}

	.privacy-document h1,
	.privacy-document h2,
	.privacy-document p {
		margin: 0;
	}

	.privacy-document h1 {
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 720;
		letter-spacing: 0;
		line-height: 1.05;
	}

	.privacy-document h2 {
		font-size: 1.08rem;
		font-weight: 650;
		letter-spacing: 0;
	}

	.privacy-document p {
		max-width: 62ch;
		color: color-mix(in oklch, var(--foreground) 82%, transparent);
		font-size: 1.02rem;
		line-height: 1.75;
	}

	.privacy-document section {
		display: grid;
		gap: 0.45rem;
		padding-top: 0.9rem;
		border-top: 1px solid color-mix(in oklch, var(--border) 56%, transparent);
	}
</style>
