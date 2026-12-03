// Imports
// ------------

import { cx } from '@utils/cx';
import { appStoreUrl, asset, googlePlayUrl } from '@/config';

// Styles + Interfaces
// ------------
import type * as I from './interface';
import s from './styles.module.scss';

// Component
// ------------
const StoreBadges = ({ className, isCentered = false }: I.StoreBadgesProps) => (
	<div className={cx(s.jacket, className)} data-centered={isCentered}>
		<a className={s.badge} href={appStoreUrl} aria-label='Download Peck on the App Store'>
			<picture>
				<source srcSet={asset('/app-store-badge-white.svg')} media='(prefers-color-scheme: dark)' />
				<img src={asset('/app-store-badge.svg')} alt='' width={150} height={50} />
			</picture>
		</a>
		<div className={s.android}>
			<a className={s.badge} href={googlePlayUrl} aria-label='Get Peck on Google Play'>
				<img src={asset('/google-play-badge.png')} alt='' width={646} height={250} />
			</a>
			<small>2.0 coming soon to Android</small>
		</div>
	</div>
);

// Exports
// ------------
StoreBadges.displayName = 'StoreBadges';
export default StoreBadges;
