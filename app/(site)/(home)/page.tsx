// Imports
// ------------
import Footer from '@parts/Footer';
import Home from '@parts/Home';
import PageTransition from '@parts/PageTransition';
import { pageMetadata } from '@utils/pageMetadata';
import { appStoreUrl, siteUrl } from '@/config';

const homeUrl = `${siteUrl}/`;
const title = 'Peck | Simple Food Diary & Calorie Tracker for iPhone';
const description =
	'Type a meal to estimate calories and macros, scan barcodes for free and see how your day adds up with Peck’s evening summary. No account needed.';

export const metadata = pageMetadata('/', title, description);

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
