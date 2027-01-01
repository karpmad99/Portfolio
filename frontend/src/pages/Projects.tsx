import { getLanguage, t } from '@shared/i18n';
import { Link } from 'react-router-dom';
import { MAIN_PROJECTS, SIDE_PROJECTS, type Project } from '../data/projects';
import { resetPointer, trackPointer } from '../effects/tilt';

function Links({ project }: { project: Project }) {
	if (project.links.length === 0) return null;
	const style = 'relative underline decoration-gold underline-offset-4';
	return (
		<p className="mt-auto flex gap-4 font-medium">
			{project.links.map((link) => link.href.startsWith('/')
				? <Link key={link.href} to={link.href} className={style}>{link.label}</Link>
				: <a key={link.href} href={link.href} target="_blank" rel="noopener" className={style}>{link.label}</a>)}
		</p>
	);
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
	const language = getLanguage();
	return (
		<div className="animate-slide-in-up" style={{ animationDelay: `${index * 90}ms` }}>
			<article onPointerMove={trackPointer} onPointerLeave={resetPointer} className="tilt flex h-full flex-col gap-3 border border-line bg-panel p-5">
				<div>
					<h3 className="font-cinzel text-lg font-semibold">{project.name[language]}</h3>
					<p className="text-xs uppercase tracking-wide text-gold">◆ {project.status[language]}</p>
				</div>
				<p className="text-muted">{project.description[language]}</p>
				<ul className="flex flex-wrap gap-2 text-xs">
					{project.tech.map((name) => <li key={name} className="border border-line px-2 py-0.5">{name}</li>)}
				</ul>
				<Links project={project} />
			</article>
		</div>
	);
}

export function Projects() {
	const language = getLanguage();
	return (
		<main className="py-6">
			<h2 className="mb-4 font-cinzel text-3xl font-bold">{t('landing:main_projects')}</h2>
			<div className="grid gap-4 md:grid-cols-2">
				{MAIN_PROJECTS.map((project, index) => <ProjectCard key={project.name.en} project={project} index={index} />)}
			</div>

			<h2 className="mt-12 font-cinzel text-2xl font-bold text-muted">{t('landing:side_projects')}</h2>
			<p className="mb-4 text-sm text-muted">{t('landing:side_hint')}</p>
			<ul className="border-t border-line">
				{SIDE_PROJECTS.map((project) => (
					<li key={project.name.en} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-3">
						<h3 className="font-cinzel font-semibold">{project.name[language]}</h3>
						<span className="border border-line px-2 text-xs uppercase text-muted">{project.status[language]}</span>
						<p className="basis-full text-sm text-muted">{project.description[language]} <span className="opacity-70">({project.tech.join(', ')})</span></p>
					</li>
				))}
			</ul>
		</main>
	);
}
