// Imports
// ------------
import { asset, privacyPolicies } from '@/config';

// Styles + Interfaces
// ------------
import type * as I from './interface';
import s from './styles.module.scss';

// Component
// ------------
const Footer = (_props: I.FooterProps) => (
	<footer className={s.jacket}>
		<div className={s.inner}>
			<nav aria-label='Privacy policy'>
				<p className={s.label}>Privacy policy</p>
				<ul className={s.links}>
					{privacyPolicies.map(policy => (
						<li key={policy.href}>
							<a href={asset(policy.href)} hrefLang={policy.lang}>
								{policy.label}
							</a>
						</li>
					))}
				</ul>
			</nav>

			<p className={s.legal}>
				&copy; 2026 Kelvin Harron. <a href='https://github.com/12-Studio/Tackl'>Built with Tackl</a>
			</p>
		</div>
	</footer>
);

// Exports
// ------------
Footer.displayName = 'Footer';
export default Footer;
