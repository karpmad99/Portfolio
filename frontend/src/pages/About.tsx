import { getLanguage, t } from '@shared/i18n';
import { Link } from 'react-router-dom';
import { AI_INTRO, AI_RULES, COLONY } from '../data/about';
import { PROFILE } from '../data/profile';
import { MAIN_PROJECTS } from '../data/projects';

const STACK = ['React', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright', 'GitHub Actions', 'Capacitor', 'C# / .NET', 'Claude Code'];

/** Spokojna, „biznesowa” strona: te same kolory i kroje, bez efektów i gry. */
export function About() {
	const language = getLanguage();
	const heading = 'mb-3 border-b border-line pb-2 font-cinzel text-xl font-semibold text-gold';

	return (
		<main className="grid animate-fade-in gap-10 py-8 md:grid-cols-[16rem_minmax(0,1fr)]">
			<aside className="mx-auto w-full max-w-[16rem] md:mx-0">
				<img src="/images/portrait.webp" alt="Karol Madejski" width="720" height="960" className="w-full border border-line bg-[#ded8cc] p-0" />
				<div className="mt-4 grid gap-2 text-center text-sm font-semibold">
					<a href={PROFILE.cv[language]} target="_blank" rel="noopener" className="border border-gold bg-gold px-4 py-2 text-bg">↓ {t('landing:btn_cv')}</a>
					<a href={PROFILE.github} target="_blank" rel="noopener" className="border border-line px-4 py-2 hover:border-gold">{t('landing:btn_github')} ↗</a>
				</div>
			</aside>

			<div className="max-w-2xl space-y-8">
				<header>
					<h2 className="font-cinzel text-4xl font-bold">Karol Madejski</h2>
					<p className="mt-1 text-muted">{t('landing:role')}</p>
					<p className="mt-4 text-lg">{t('landing:subheadline')}</p>
				</header>
				<section>
					<h3 className={heading}>{t('landing:ai_title')}</h3>
					<p className="mb-3">{AI_INTRO[language]}</p>
					<ul className="list-disc space-y-1 pl-5 marker:text-gold">
						{AI_RULES.map((rule) => <li key={rule.en}>{rule[language]}</li>)}
					</ul>
				</section>
				<section>
					<h3 className={heading}>{COLONY.title[language]}</h3>
					<p className="mb-3">{COLONY.text[language]}</p>
					<ul className="list-disc space-y-1 pl-5 marker:text-gold">
						{COLONY.lessons.map((lesson) => <li key={lesson.en}>{lesson[language]}</li>)}
					</ul>
				</section>
				<section>
					<h3 className={heading}>{t('landing:about_projects')}</h3>
					<p className="mb-3">{t('landing:about_projects_text')}</p>
					<ul className="mb-3 space-y-1">
						{MAIN_PROJECTS.map((project) => (
							<li key={project.name.en}>
								<span className="font-semibold">{project.name[language]}</span>
								<span className="text-muted"> · {project.status[language]}</span>
							</li>
						))}
					</ul>
					<Link to="/projects" className="font-semibold underline decoration-gold underline-offset-4">{t('landing:see_projects')} →</Link>
				</section>
				<section>
					<h3 className={heading}>{t('landing:stack')}</h3>
					<ul className="flex flex-wrap gap-2 text-sm">
						{STACK.map((name) => <li key={name} className="border border-line bg-panel px-3 py-1">{name}</li>)}
					</ul>
				</section>
				<section>
					<h3 className={heading}>{t('landing:interests')}</h3>
					<p>{t('landing:interests_text')}</p>
				</section>
			</div>
		</main>
	);
}
