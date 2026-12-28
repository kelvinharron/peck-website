import Footer from '@parts/Footer';
import Mascot from '@parts/Mascot';
import PageTransition from '@parts/PageTransition';
import Phone from '@parts/Phone';
import StoreBadges from '@parts/StoreBadges';
import { pageMetadata } from '@utils/pageMetadata';
import { notFound } from 'next/navigation';
import { asset } from '@/config';
import { guides } from '@/guides';
import s from './styles.module.scss';

type GuideProps = { params: Promise<{ guide: string }> };

export const generateStaticParams = () => guides.map(({ slug }) => ({ guide: slug }));

const getGuide = async ({ params }: GuideProps) => {
	const { guide } = await params;
	return guides.find(item => item.slug === guide) ?? notFound();
};

export async function generateMetadata(props: GuideProps) {
	const { slug, title, description } = await getGuide(props);
	return pageMetadata(`/${slug}/`, title, description);
}

export default async function Page(props: GuideProps) {
	const guide = await getGuide(props);
	return (
		<PageTransition>
			<article className={s.jacket}>
				<header className={s.hero}>
					<div className={s.copy}>
						<a className={s.eyebrow} href={asset('/')}>
							← Peck for iPhone
						</a>
						<h1 className={s.title}>
							{guide.heading} <em>{guide.accent}</em>
						</h1>
						<p className={s.intro}>{guide.intro}</p>
						<StoreBadges />
					</div>
					<div className={s.stage}>
						<div className={s.device}>
							<Phone shot={guide.shot} alt={guide.alt} isEager />
						</div>
					</div>
				</header>
				<section className={s.example}>
					<h2>{guide.example}</h2>
					<ol className={s.steps}>
						{guide.steps.map(([title, text], i) => (
							<li key={title}>
								<span aria-hidden='true'>{i + 1}</span>
								<div>
									<h3>{title}</h3>
									<p>{text}</p>
								</div>
							</li>
						))}
					</ol>
				</section>
				<aside className={s.answer}>
					<Mascot mood='curious' className={s.bird} />
					<div>
						<h2>{guide.question}</h2>
						<p>{guide.answer}</p>
					</div>
				</aside>
				<nav className={s.related} aria-label='More about Peck'>
					{guides
						.filter(g => g.slug !== guide.slug)
						.map(g => (
							<a key={g.slug} href={asset(`/${g.slug}/`)}>
								{g.label} <span aria-hidden='true'>→</span>
							</a>
						))}
				</nav>
			</article>
			<Footer />
		</PageTransition>
	);
}
