// Imports
// ------------
import Day from './Day';
import Faq from './Faq';
import Features from './Features';
import Hero from './Hero';
// Styles + Interfaces
// ------------
import type * as I from './interface';
import Outro from './Outro';
import Plans from './Plans';
import s from './styles.module.scss';

// Component
// ------------
// NOTE • The hero is sticky; everything after it is one sheet that slides up
// over it, with a grabber, like a sheet in the app
const Home = (_props: I.HomeProps) => (
	<div id='top' className={s.jacket}>
		<Hero />

		<div className={s.sheet}>
			<span className={s.grabber} aria-hidden='true' />
			<Day />
			<Features />
			<Plans />
			<Faq />
			<Outro />
		</div>
	</div>
);

// Exports
// ------------
Home.displayName = 'Home';
export default Home;
