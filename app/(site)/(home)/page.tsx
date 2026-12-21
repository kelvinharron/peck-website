// Imports
// ------------
import Footer from '@parts/Footer';
import Home from '@parts/Home';
import PageTransition from '@parts/PageTransition';
import { ogImageSize } from '@utils/ogImage';
import type { Metadata } from 'next';
import { appStoreUrl, siteUrl } from '@/config';

const homeUrl = `${siteUrl}/`;
const title = 'Peck: calorie counting, minus the counting';
const description =
	'Describe a meal in your own words and Peck estimates calories, protein, carbs and fat on your iPhone.';

export const metadata: Metadata = {
	alternates: { canonical: homeUrl },
	openGraph: {
		type: 'website',
		siteName: 'Peck',
		url: homeUrl,
		title,
		description,
		images: [{ url: `${siteUrl}/share.png`, ...ogImageSize, type: 'image/png', alt: title }],
	},
};

const mobileApplication = {
	'@context': 'https://schema.org',
	'@type': 'MobileApplication',
	name: 'Peck',
	url: homeUrl,
	description,
	operatingSystem: 'iOS',
	applicationCategory: 'HealthApplication',
	downloadUrl: appStoreUrl,
	image: `${siteUrl}/peck-icon.png`,
	offers: { '@type': 'Offer', price: 0 },
};

// Component
// ------------
const Page = () => (
	<PageTransition>
		<script type='application/ld+json'>{JSON.stringify(mobileApplication).replace(/</g, '\\u003c')}</script>
		<Home />
		<Footer />
	</PageTransition>
);

// Exports
// ------------
export default Page;
