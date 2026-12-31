import { getLanguage, t } from '@shared/i18n';
import { PROJECTS, type Project } from '../data/projects';

function ProjectCard({ project }: { project: Project }) {
	const language = getLanguage();
	return (
		<article className="flex flex-col gap-3 rounded-xl border border-gray-200/60 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
			<div>
				<h3 className="text-lg font-semibold">{project.name[language]}</h3>
				<p className="text-xs uppercase tracking-wide text-gray-500">{project.status[language]}</p>
			</div>
			<p className="text-gray-600 dark:text-neutral-400">{project.description[language]}</p>
			<ul className="flex flex-wrap gap-2 text-xs">
				{project.tech.map((name) => (
					<li key={name} className="rounded-md border border-gray-300 px-2 py-0.5 dark:border-white/10">{name}</li>
				))}
			</ul>
			{project.links.length > 0 && (
				<p className="mt-auto flex gap-4 font-medium">
					{project.links.map((link) => (
						<a key={link.href} href={link.href} target="_blank" rel="noopener" className="underline">{link.label}</a>
					))}
				</p>
			)}
		</article>
	);
}

export function Projects() {
	return (
		<main className="py-6">
			<h2 className="mb-4 text-3xl font-bold">{t('landing:btn_projects')}</h2>
			<div className="grid gap-4 md:grid-cols-2">
				{PROJECTS.map((project) => (
					<ProjectCard key={project.name.en} project={project} />
				))}
			</div>
		</main>
	);
}
