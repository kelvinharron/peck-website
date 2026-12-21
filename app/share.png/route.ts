import { createOgImage } from '@utils/ogImage';

// GitHub Pages infers the MIME type from the file extension.
export const dynamic = 'force-static';
export const GET = () => createOgImage({ title: 'Calorie counting, minus the counting.' });
