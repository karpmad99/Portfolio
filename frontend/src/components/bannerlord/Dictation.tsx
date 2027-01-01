import React from 'react';
import { getLanguage } from '@shared/i18n';
import { DICTATION } from '../../data/bannerlord';
import { useKey } from '../../hooks/useKey';
import { Panel } from '../Panel';

type Phase = 'idle' | 'listening' | 'working' | 'ready' | 'sent';

export function Dictation() {
	const lang = getLanguage();
	const [phase, setPhase] = React.useState<Phase>('idle');
	const [typed, setTyped] = React.useState('');
	const sample = DICTATION.sample[lang];

	const start = React.useCallback(() => {
		setTyped('');
		setPhase('listening');
	}, []);
	const stop = React.useCallback(() => setPhase((current) => (current === 'listening' ? 'working' : current)), []);
	const send = React.useCallback(() => setPhase((current) => (current === 'ready' ? 'sent' : current)), []);
	useKey('F9', start, stop);
	useKey('Enter', send);

	React.useEffect(() => {
		if (phase !== 'working') return;
		const timer = window.setTimeout(() => setPhase('ready'), 900);
		return () => window.clearTimeout(timer);
	}, [phase]);

	React.useEffect(() => {
		if (phase !== 'ready' || typed.length >= sample.length) return;
		const timer = window.setTimeout(() => setTyped(sample.slice(0, typed.length + 2)), 25);
		return () => window.clearTimeout(timer);
	}, [phase, typed, sample]);

	const step = { idle: -1, listening: 0, working: 2, ready: 3, sent: 3 }[phase];
	const status = phase === 'listening' ? DICTATION.listening : phase === 'working' ? DICTATION.working : phase === 'ready' ? DICTATION.send : null;

	return (
		<Panel color="#d9a441" className="lg:col-span-2">
			<h3 className="font-cinzel text-xl font-bold">{DICTATION.title[lang]}</h3>
			<p className="mt-1 text-muted">{DICTATION.text[lang]}</p>

			<div className="mt-5 flex flex-wrap items-center gap-4">
				<button
					type="button"
					onPointerDown={start}
					onPointerUp={stop}
					onPointerLeave={stop}
					onKeyDown={(event) => event.key === ' ' && !event.repeat && start()}
					onKeyUp={(event) => event.key === ' ' && stop()}
					className="select-none touch-none rounded-full border border-gold/60 px-5 py-3 font-semibold text-gold active:bg-gold/20"
				>
					🎙 {DICTATION.hold[lang]}
				</button>
				<div aria-hidden="true" className={`wave ${phase === 'listening' ? 'wave-on' : ''}`}>
					{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ animationDelay: `${(i % 7) * 90}ms` }} />)}
				</div>
			</div>

			<div aria-live="polite" className="mt-4 rounded-lg border border-line bg-bg p-3 font-mono text-sm">
				{phase === 'sent' && <p className="mb-2 animate-slide-in-up text-gold">Karol: {sample}</p>}
				<p className="min-h-5 text-ink">&gt; {phase === 'ready' ? typed : ''}<span className="caret">▌</span></p>
				{status && <p className="mt-1 text-xs text-muted">{status[lang]}</p>}
			</div>

			<ol className="mt-5 grid gap-2 text-xs sm:grid-cols-4">
				{DICTATION.pipeline.map((item, index) => (
					<li key={item.en} className={`rounded-lg border p-3 transition-colors ${index <= step ? 'border-gold bg-gold/10' : 'border-line text-muted'}`}>
						{item[lang]}
					</li>
				))}
			</ol>
		</Panel>
	);
}
