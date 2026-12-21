// Imports
// ------------
import type { MetadataRoute } from 'next';
import { isProduction, siteUrl } from '@/config';

const robots = (): MetadataRoute.Robots => {
	if (!isProduction) {
		return {
			rules: { userAgent: '*', disallow: '/' },
		};
	}

	return {
		rules: { userAgent: '*', allow: '/' },
		sitemap: `${siteUrl}/sitemap.xml`,
	};
};

// Exports
// ------------
export default robots;

// NOTE • Written to a file by the static export
export const dynamic = 'force-static';
