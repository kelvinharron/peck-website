import type { MetadataRoute } from 'next';
import { privacyPolicies, siteUrl } from '@/config';
import { guides } from '@/guides';

export const dynamic = 'force-static';

const sitemap = (): MetadataRoute.Sitemap => {
	const languages = Object.fromEntries(privacyPolicies.map(({ lang, href }) => [lang, siteUrl + href]));

	return [
		{ url: `${siteUrl}/` },
		...guides.map(({ slug }) => ({ url: `${siteUrl}/${slug}/` })),
		...Object.values(languages).map(url => ({ url, alternates: { languages } })),
	];
};

export default sitemap;
