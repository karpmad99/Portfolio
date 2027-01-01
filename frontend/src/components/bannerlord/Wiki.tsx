import React from 'react';
import { getLanguage } from '@shared/i18n';
import { WIKI } from '../../data/bannerlord';
import { useKey } from '../../hooks/useKey';
import { Panel } from '../Panel';

export function Wiki() {
	const lang = getLanguage();
	const [open, setOpen] = React.useState(false);
	const [selected, setSelected] = React.useState(0);
	const dialog = React.useRef<HTMLDialogElement>(null);

	useKey('b', React.useCallback(() => setOpen((value) => !value), []));

	// Natywny <dialog> daje obsługę Escape i pułapkę fokusu za darmo.
	React.useEffect(() => {
		if (open) dialog.current?.showModal();
		else dialog.current?.close();
	}, [open]);

	const entry = WIKI.entries[selected]!;

	return (
		<Panel color="#e0662f">
			<h3 className="font-cinzel text-xl font-bold">{WIKI.title[lang]}</h3>
			<p className="mt-1 text-muted">{WIKI.text[lang]}</p>
			<button type="button" onClick={() => setOpen(true)} className="mt-5 flex items-center gap-3 font-semibold text-gold">
				<kbd className="keycap">B</kbd> {WIKI.open[lang]}
			</button>

			<dialog ref={dialog} onClose={() => setOpen(false)} className="codex w-[min(720px,92vw)] rounded-2xl border border-gold/40 bg-bg p-0 text-ink">
				<div className="grid sm:grid-cols-[220px_1fr]">
					<ul className="border-b border-line p-3 sm:border-b-0 sm:border-r">
						{WIKI.entries.map((item, index) => (
							<li key={item.name.en}>
								<button type="button" onClick={() => setSelected(index)} aria-current={index === selected} className={`w-full rounded-lg px-3 py-2 text-left text-sm ${index === selected ? 'bg-gold/15 text-gold' : 'text-muted'}`}>
									{item.name[lang]}
								</button>
							</li>
						))}
					</ul>
					<article key={selected} className="animate-slide-in-right p-6">
						<h4 className="mb-2 font-cinzel text-2xl text-gold">{entry.name[lang]}</h4>
						<p className="text-ink">{entry.body[lang]}</p>
						<button type="button" onClick={() => setOpen(false)} className="mt-6 text-sm text-muted underline">{WIKI.close[lang]}</button>
					</article>
				</div>
			</dialog>
		</Panel>
	);
}
