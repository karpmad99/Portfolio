import { getLanguage } from '@shared/i18n';
import { Dictation } from '../components/bannerlord/Dictation';
import { Passage } from '../components/bannerlord/Passage';
import { Wiki } from '../components/bannerlord/Wiki';
import { Reveal } from '../components/Reveal';
import { INTRO } from '../data/bannerlord';

export function Bannerlord() {
	const lang = getLanguage();

	return (
		<main className="py-8">
			<header className="max-w-3xl animate-slide-in-up">
				<h2 className="headline text-4xl font-extrabold sm:text-5xl">{INTRO.title}</h2>
				<p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">{INTRO.lead[lang]}</p>
				<p className="mt-2 text-sm text-neutral-500">{INTRO.disclaimer[lang]}</p>
			</header>

			<div className="mt-8 grid gap-5 lg:grid-cols-2">
				<Reveal className="lg:col-span-2"><Dictation /></Reveal>
				<Reveal><Wiki /></Reveal>
				<Reveal delay={120}><Passage /></Reveal>
			</div>
		</main>
	);
}
