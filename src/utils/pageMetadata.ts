import { ogImageSize } from '@utils/ogImage';
import type { Metadata } from 'next';
import { siteUrl } from '@/config';

export const pageMetadata = (path: string, title: string, description: string): Metadata => {
	const url = siteUrl + path;
	const images = [{ url: `${siteUrl}/share.png`, ...ogImageSize, type: 'image/png', alt: 'Peck for iPhone' }];

	return {
		title: { absolute: title },
		description,
		alternates: { canonical: url },
		openGraph: { type: 'website', siteName: 'Peck', url, title, description, images },
		twitter: { card: 'summary_large_image', title, description, images },
	};
};
