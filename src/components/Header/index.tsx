'use client';

import Mascot from '@parts/Mascot';
import { type MouseEvent, useEffect, useState } from 'react';
// Imports
// ------------
import { appStoreUrl, asset } from '@/config';

// Styles + Interfaces
// ------------
import type * as I from './interface';
import s from './styles.module.scss';

// Constants
// ------------
const LINKS = [
	{ href: '#day', label: 'An illustrated day with Peck' },
	{ href: '#features', label: 'Why Peck' },
	{ href: '#plus', label: 'Plus' },
	{ href: '#faq', label: 'FAQ' },
];

const SCROLLED_PX = 24;

// Component
// ------------
const Header = (_props: I.HeaderProps) => {
	// State
	const [isScrolled, setIsScrolled] = useState(false);

	// Effects
	// NOTE • Lenis scrolls #page's wrapper, not the window — listen in the capture phase to catch it
	useEffect(() => {
		const handleScroll = (event: Event) => {
			const target = event.target instanceof HTMLElement ? event.target : document.documentElement;
			setIsScrolled(target.scrollTop > SCROLLED_PX);
		};

		document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
		return () => document.removeEventListener('scroll', handleScroll, { capture: true });
	}, []);

	const scrollToSection = (event: MouseEvent<HTMLAnchorElement>) => {
		const link = event.currentTarget;
		const target = document.getElementById(link.hash.slice(1));
		if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

		event.preventDefault();
		if (location.hash !== link.hash) history.pushState(null, '', link.hash);
		target.scrollIntoView({
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
			block: 'start',
		});
	};

	// Render
	return (
		<header className={s.jacket} data-scrolled={isScrolled}>
			<nav className={s.bar} aria-label='Main'>
				<a className={s.brand} href={asset('/#top')} onClick={scrollToSection} aria-label='Peck, back to top'>
					<span className={s.logo}>
						<Mascot mood='hello' />
					</span>
					<span>Peck</span>
				</a>

				<ul className={s.links}>
					{LINKS.map(link => (
						<li key={link.href}>
							<a href={asset(`/${link.href}`)} onClick={scrollToSection}>
								{link.label}
							</a>
						</li>
					))}
				</ul>

				<a className={s.cta} href={appStoreUrl}>
					Get Peck
				</a>
			</nav>
		</header>
	);
};

// Exports
// ------------
Header.displayName = 'Header';
export default Header;
