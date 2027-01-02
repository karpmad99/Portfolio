import React from 'react';
import { getLanguage } from '@shared/i18n';
import { Carousel } from '../components/Carousel';
import { JOURNAL, QUESTS } from '../data/quests';

const STATUSES = ['active', 'done'] as const;

/** Dziennik zadań: po lewej lista, po prawej wpis o wybranym projekcie. */
export function Modding() {
	const language = getLanguage();
	const [selectedId, setSelectedId] = React.useState(QUESTS[0]!.id);
	const quest = QUESTS.find((item) => item.id === selectedId)!;

	return (
		<main className="animate-fade-in py-8">
			<h2 className="font-cinzel text-4xl font-bold">{JOURNAL.title[language]}</h2>
			<p className="mt-2 text-muted">{JOURNAL.lead[language]}</p>

			<div className="mt-6 grid border-2 border-line bg-panel md:grid-cols-[17rem_minmax(0,1fr)]">
				<nav aria-label={JOURNAL.title[language]} className="border-b-2 border-line p-4 md:border-b-0 md:border-r-2">
					{STATUSES.map((status) => (
						<div key={status} className="mb-4 last:mb-0">
							<h3 className="mb-1 font-cinzel text-sm uppercase tracking-widest text-gold">{JOURNAL.groups[status][language]}</h3>
							<ul>
								{QUESTS.filter((item) => item.status === status).map((item) => {
									const current = item.id === selectedId;
									return (
										<li key={item.id}>
											<button
												type="button"
												aria-current={current || undefined}
												onClick={() => setSelectedId(item.id)}
												className={`flex w-full items-baseline gap-2 px-2 py-2 text-left font-cinzel hover:text-gold ${current ? 'bg-bg text-gold' : 'text-ink'}`}
											>
												<span aria-hidden="true" className="text-xs">{current ? '◆' : '◇'}</span>
												{item.title}
											</button>
										</li>
									);
								})}
							</ul>
						</div>
					))}
				</nav>

				{/* Klucz sprawia, że wpis pojawia się płynnie po zmianie zadania. */}
				<article key={quest.id} aria-live="polite" className="min-w-0 animate-fade-in p-4 sm:p-6 md:min-h-[26rem]">
					<h3 className="border-b border-line pb-3 font-cinzel text-2xl font-bold">{quest.title}</h3>
					{quest.images && <div className="mt-4"><Carousel slides={quest.images} /></div>}
					<p className="mt-4 text-lg">{quest.summary[language]}</p>
					<ul className="mt-4 space-y-3 text-muted">
						{quest.notes.map((note) => (
							<li key={note.en} className="flex gap-3">
								<span aria-hidden="true" className="text-gold">—</span>
								{note[language]}
							</li>
						))}
					</ul>
					<p className="mt-6 flex flex-wrap gap-4 font-medium">
						{quest.links.map((link) => (
							<a key={link.href} href={link.href} target="_blank" rel="noopener" className="underline decoration-gold underline-offset-4">{link.label[language]} ↗</a>
						))}
					</p>
				</article>
			</div>
		</main>
	);
}
