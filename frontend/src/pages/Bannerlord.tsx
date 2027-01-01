import { getLanguage } from '@shared/i18n';
import { Dictation } from '../components/bannerlord/Dictation';
import { Passage } from '../components/bannerlord/Passage';
import { Wiki } from '../components/bannerlord/Wiki';
import { AnimList } from '../components/gothic/AnimList';
import { Panel } from '../components/Panel';
import { Reveal } from '../components/Reveal';
import { INTRO } from '../data/bannerlord';
import { GOTHIC, GOTHIC_FEATURES, HISTORY } from '../data/gothic';

export function Bannerlord() {
	const lang = getLanguage();

	return (
		<main className="py-8">
			<header className="max-w-3xl animate-slide-in-up">
				<h2 className="headline font-cinzel text-4xl font-bold sm:text-5xl">{INTRO.title}</h2>
				<p className="mt-4 text-lg text-muted">{INTRO.lead[lang]}</p>
				<p className="mt-2 text-sm text-muted">{INTRO.disclaimer[lang]}</p>
			</header>

			<div className="mt-8 grid gap-5 lg:grid-cols-2">
				<Reveal className="lg:col-span-2"><Dictation /></Reveal>
				<Reveal><Wiki /></Reveal>
				<Reveal delay={120}><Passage /></Reveal>
			</div>

			<header className="mt-16 max-w-3xl">
				<h2 className="font-cinzel text-3xl font-bold sm:text-4xl">{GOTHIC.title}</h2>
				<p className="mt-4 text-lg text-muted">{GOTHIC.lead[lang]}</p>
				<p className="mt-3 text-muted">{HISTORY.text[lang]}</p>
				<a href={HISTORY.href} target="_blank" rel="noopener" className="mt-2 inline-block underline decoration-gold underline-offset-4">{HISTORY.link[lang]} ↗</a>
			</header>

			<div className="mt-8 grid gap-5 lg:grid-cols-2">
				<Reveal className="grid"><AnimList /></Reveal>
				<div className="grid gap-5">
					{GOTHIC_FEATURES.map((feature) => (
						<Reveal key={feature.title.en} className="grid">
							<Panel color="#e0662f">
								<h3 className="font-cinzel text-xl font-semibold">{feature.title[lang]}</h3>
								<p className="mt-2 text-muted">{feature.text[lang]}</p>
							</Panel>
						</Reveal>
					))}
				</div>
			</div>
		</main>
	);
}
