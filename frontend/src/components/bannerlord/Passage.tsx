import React from 'react';
import { getLanguage } from '@shared/i18n';
import { PASSAGE, type Rank } from '../../data/bannerlord';
import { joinQueue, type Traveller } from '../../effects/passageQueue';
import { Panel } from '../Panel';

const WAITING: Traveller[] = [
	{ id: 1, rank: 'staff' },
	{ id: 2, rank: 'supporter' },
	{ id: 3, rank: 'player' },
	{ id: 4, rank: 'player' },
];
const RANKS: Rank[] = ['staff', 'supporter', 'player'];

export function Passage() {
	const lang = getLanguage();
	const [rank, setRank] = React.useState<Rank>('player');
	const [queue, setQueue] = React.useState(WAITING);
	const waiting = queue.some((traveller) => traveller.isYou);

	// Co chwilę zwalnia się miejsce i pierwsza osoba przechodzi dalej.
	React.useEffect(() => {
		if (!waiting) return;
		const timer = window.setInterval(() => setQueue((current) => current.slice(1)), 1400);
		return () => window.clearInterval(timer);
	}, [waiting]);

	const toggle = () => setQueue(waiting ? WAITING : joinQueue(WAITING, { id: 0, rank, isYou: true }));

	return (
		<Panel color="#22d3ee">
			<h3 className="text-xl font-bold">{PASSAGE.title[lang]}</h3>
			<p className="mt-1 text-neutral-400">{PASSAGE.text[lang]}</p>

			<fieldset className="mt-4 flex flex-wrap items-center gap-2 text-sm" disabled={waiting}>
				<legend className="mb-2 text-neutral-400">{PASSAGE.as[lang]}</legend>
				{RANKS.map((name) => (
					<button key={name} type="button" aria-pressed={rank === name} onClick={() => setRank(name)} className={`rounded-full border px-3 py-1 ${rank === name ? 'border-cyan-400 bg-cyan-400/15' : 'border-white/15 text-neutral-400'}`}>
						{PASSAGE.ranks[name][lang]}
					</button>
				))}
			</fieldset>

			<button type="button" onClick={toggle} className="mt-4 rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-neutral-950">
				{waiting ? PASSAGE.leave[lang] : PASSAGE.join[lang]}
			</button>

			<ol aria-label={PASSAGE.queue[lang]} className="mt-4 flex min-h-12 flex-wrap items-center gap-2 text-xs">
				{queue.map((traveller) => (
					<li key={traveller.id} className={`animate-slide-in-right rounded-md border px-2 py-2 ${traveller.isYou ? 'border-cyan-300 bg-cyan-400/20 font-bold' : 'border-white/10 text-neutral-400'}`}>
						{traveller.isYou ? PASSAGE.you[lang] : PASSAGE.ranks[traveller.rank][lang]}
					</li>
				))}
				<li aria-hidden="true" className="portal ml-auto" />
			</ol>
		</Panel>
	);
}
