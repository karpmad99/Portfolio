import { Link } from 'react-router-dom';
import { getLanguage, t } from '@shared/i18n';
import { AI_INTRO } from '../data/about';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from '../pages/Projects';
import { Reveal } from './Reveal';

const TECH = ['React', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright', 'GitHub Actions', 'Capacitor', 'C#', '.NET', 'Claude Code'];
const FEATURED = PROJECTS.slice(0, 3);

/** Treść pierwszej strony poniżej ekranu powitalnego. */
export function HomeSections() {
	return (
		<div className="relative z-10 space-y-24 pb-16">
			<div className="marquee" aria-label={TECH.join(', ')}>
				<div aria-hidden="true" className="marquee-track font-mono text-2xl font-bold text-neutral-400 dark:text-neutral-600">
					{[...TECH, ...TECH].map((name, index) => <span key={index} className="px-6">{name}</span>)}
				</div>
			</div>

			<section>
				<div className="mb-6 flex flex-wrap items-end justify-between gap-2">
					<h2 className="text-3xl font-extrabold">{t('landing:featured')}</h2>
					<Link to="/projects" className="text-sm underline">{t('landing:all_projects')} →</Link>
				</div>
				<div className="grid gap-5 lg:grid-cols-3">
					{FEATURED.map((project, index) => (
						<Reveal key={project.name.en} delay={index * 120} className="grid">
							<ProjectCard project={project} index={0} />
						</Reveal>
					))}
				</div>
			</section>

			<Reveal>
				<section className="max-w-3xl">
					<h2 className="mb-4 text-3xl font-extrabold">{t('landing:how')}</h2>
					<p className="text-lg text-neutral-600 dark:text-neutral-300">{AI_INTRO[getLanguage()]}</p>
					<Link to="/about" className="mt-3 inline-block underline">{t('landing:hint_about')} →</Link>
				</section>
			</Reveal>

			<Reveal>
				<section className="rounded-3xl bg-gradient-to-br from-brand-700 to-fuchsia-700 px-8 py-12 text-center text-white">
					<h2 className="text-3xl font-extrabold">{t('landing:contact_title')}</h2>
					<p className="mt-2">{t('landing:contact_text')}</p>
					<div className="mt-6 flex flex-wrap justify-center gap-3 font-semibold">
						<a href={PROFILE.cv[getLanguage()]} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3 text-neutral-900">↓ {t('landing:btn_cv')}</a>
						<a href={PROFILE.github} target="_blank" rel="noopener" className="rounded-full border border-white/60 px-6 py-3">{t('landing:btn_github')} ↗</a>
					</div>
				</section>
			</Reveal>
		</div>
	);
}
