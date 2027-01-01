import { getLanguage, t } from '@shared/i18n';
import { AI_INTRO, AI_RULES } from '../data/about';

export function About() {
	const language = getLanguage();
	return (
		<main className="max-w-3xl animate-slide-in-up py-6">
			<h2 className="mb-2 text-3xl font-bold">{t('landing:btn_about')}</h2>
			<p className="mb-6 text-gray-600 dark:text-neutral-400">{t('landing:subheadline')}</p>
			<h3 className="mb-2 text-xl font-semibold">{t('landing:ai_title')}</h3>
			<p className="mb-4">{AI_INTRO[language]}</p>
			<ul className="list-disc space-y-1 pl-5">
				{AI_RULES.map((rule) => (
					<li key={rule.en}>{rule[language]}</li>
				))}
			</ul>
		</main>
	);
}
