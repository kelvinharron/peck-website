import type { MetadataRoute } from 'next';
import { privacyPolicies, siteUrl } from '@/config';

export const dynamic = 'force-static';

const sitemap = (): MetadataRoute.Sitemap => {
	const languages = Object.fromEntries(privacyPolicies.map(({ lang, href }) => [lang, siteUrl + href]));

	return [{ url: `${siteUrl}/` }, ...Object.values(languages).map(url => ({ url, alternates: { languages } }))];
};

export default sitemap;
