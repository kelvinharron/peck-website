// Imports
// ------------

import Analytics from '@parts/Analytics';
import Header from '@parts/Header';
import SmoothScroll from '@parts/SmoothScroll';
import { fontClassNames } from '@theme/fonts';
import type { Metadata, Viewport } from 'next';
import { isProduction, siteUrl } from '@/config';
import Providers from './Providers';

// Styles
// ------------
import '@css/tokens.css';
import '@css/global.scss';

// SEO
// ------------
// NOTE • Site-wide defaults — override per route with `metadata` or `generateMetadata`
export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: 'Peck: calorie counting, minus the counting',
		template: '%s · Peck',
	},
	description:
		'Tell Peck what you ate, in your own words. It works out the calories and macros, notices the patterns and talks you through your day. No account needed. For iPhone.',
	appleWebApp: { title: 'Peck' },
	other: { 'apple-itunes-app': 'app-id=6760778069' },
	robots: {
		index: isProduction,
		follow: isProduction,
	},
	twitter: {
		card: 'summary_large_image',
	},
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: '#FFF7F0' },
		{ media: '(prefers-color-scheme: dark)', color: '#211915' },
	],
};

// Component
// ------------
const RootLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<html lang='en' className={fontClassNames} suppressHydrationWarning>
			<body>
				<Providers>
					<Header />

					<main id='page'>
						<SmoothScroll>{children}</SmoothScroll>
					</main>

					<Analytics />

					{/* NOTE • The Footer is rendered by the page, inside SmoothScroll, so it scrolls with the content */}
				</Providers>
			</body>
		</html>
	);
};

// DisplayName added for better debugging in React DevTools
RootLayout.displayName = 'RootLayout';
export default RootLayout;
