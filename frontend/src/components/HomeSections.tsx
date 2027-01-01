import { Link } from 'react-router-dom';
import { getLanguage, t } from '@shared/i18n';
import { AI_INTRO } from '../data/about';
import { PROFILE } from '../data/profile';
import { MAIN_PROJECTS } from '../data/projects';
import { ProjectCard } from '../pages/Projects';
import { Reveal } from './Reveal';

const TECH = ['React', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright', 'GitHub Actions', 'Capacitor', 'C#', '.NET', 'Claude Code'];
const FEATURED = MAIN_PROJECTS.slice(0, 3);

/** Treść pierwszej strony poniżej ekranu powitalnego. */
export function HomeSections() {
	return (
		<div className="relative z-10 space-y-24 pb-16">
			<div className="marquee" aria-label={TECH.join(', ')}>
				<div aria-hidden="true" className="marquee-track font-cinzel text-2xl font-bold text-muted/60">
					{[...TECH, ...TECH].map((name, index) => <span key={index} className="px-4">{name} <span className="pl-6 text-sm text-gold">◆</span></span>)}
				</div>
			</div>

			<section>
				<div className="mb-6 flex flex-wrap items-end justify-between gap-2">
					<h2 className="font-cinzel text-3xl font-bold">{t('landing:featured')}</h2>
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
					<h2 className="mb-4 font-cinzel text-3xl font-bold">{t('landing:how')}</h2>
					<p className="text-lg text-muted">{AI_INTRO[getLanguage()]}</p>
					<Link to="/about" className="mt-3 inline-block underline">{t('landing:hint_about')} →</Link>
				</section>
			</Reveal>

			<Reveal>
				<section className="border-2 border-line bg-panel px-8 py-12 text-center">
					<h2 className="font-cinzel text-3xl font-bold">{t('landing:contact_title')}</h2>
					<p className="mt-2">{t('landing:contact_text')}</p>
					<div className="mt-6 flex flex-wrap justify-center gap-3 font-semibold">
						<a href={PROFILE.cv[getLanguage()]} target="_blank" rel="noopener" className="bg-gold px-6 py-3 text-bg">↓ {t('landing:btn_cv')}</a>
						<a href={PROFILE.github} target="_blank" rel="noopener" className="border border-line px-6 py-3 hover:border-gold">{t('landing:btn_github')} ↗</a>
					</div>
				</section>
			</Reveal>
		</div>
	);
}
