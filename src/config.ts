// Site Configuration
// ------------
// NOTE • The canonical site URL — single source for metadataBase (SEO),
// sitemap.xml and robots.txt. Defaults to the production domain; set
// NEXT_PUBLIC_SITE_URL to move it (e.g. a custom domain).
const PRODUCTION_URL = 'https://peck.kelvinharron.com';

export const isProduction = !process.env.CONTEXT || process.env.CONTEXT === 'production';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/+$/, '');

// NOTE • The path the static export is served under (empty on the custom domain and locally). next.config.js applies it to routes and _next
// assets; files in public/ referenced by hand go through asset().
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const asset = (path: string) => `${basePath}${path}`;

// SECTION • Peck links
export const appStoreUrl = 'https://apps.apple.com/app/id6760778069';
export const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.kelvinharron.peck_app';

export const privacyPolicies = [
	{ href: '/privacy-policy.html', label: 'English', lang: 'en' },
	{ href: '/privacy-policy-es.html', label: 'Español', lang: 'es' },
	{ href: '/privacy-policy-ca.html', label: 'Català', lang: 'ca' },
	{ href: '/privacy-policy-fr.html', label: 'Français', lang: 'fr' },
	{ href: '/privacy-policy-pt.html', label: 'Português', lang: 'pt' },
];
