'use client';

import { useReveal } from '@utils/useReveal';
import Grid, { Col } from '@waffl';
import { useRef } from 'react';
// Imports
// ------------
import { asset } from '@/config';

// Styles
// ------------
import s from './styles.module.scss';

// Constants
// ------------
const POINTS = [
	{
		title: 'Your diary stays on this iPhone.',
		text: 'Peck stores your meals and progress photos on this device. Before changing phones or deleting the app, export a readable copy from Settings.',
	},
	{
		title: 'AI estimates are optional.',
		text: 'With your permission, Peck sends meal descriptions, selected meal photos or food details to Google Gemini for an estimate. You can log meals manually and change your choice in Settings.',
	},
	{
		title: 'You choose what to share.',
		text: 'Connect Apple Health to share the measurements you choose. When you export your diary, you decide whether to include photos.',
	},
];

// Component
// ------------
const Privacy = () => {
	// Refs
	const jacketRef = useRef<HTMLElement>(null);

	// Animations
	useReveal(jacketRef);

	// Render
	return (
		<section ref={jacketRef} id='privacy' className={s.jacket} aria-labelledby='privacy-title'>
			<Grid $isFixed className={s.grid}>
				<Col $m='1/7' $l='1/6' className={s.head}>
					<p className={s.eyebrow} data-reveal>
						Privacy
					</p>
					<h2 id='privacy-title' className={s.title} data-reveal>
						Where does <em>my diary go?</em>
					</h2>
					<a className={s.link} href={asset('/privacy-policy.html')} data-reveal>
						Read the privacy policy
					</a>
				</Col>

				<Col as='ul' $m='1/7' $l='7/13' className={s.points}>
					{POINTS.map((point, index) => (
						<li key={point.title} data-reveal>
							<span className={s.number}>{index + 1}</span>
							<div>
								<h3>{point.title}</h3>
								<p>{point.text}</p>
							</div>
						</li>
					))}
				</Col>
			</Grid>
		</section>
	);
};

// Exports
// ------------
Privacy.displayName = 'Privacy';
export default Privacy;
