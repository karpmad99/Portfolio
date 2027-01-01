import React from 'react';
import { Link } from 'react-router-dom';
import { resetPointer, trackPointer } from '../effects/tilt';
import { useScramble } from '../hooks/useScramble';

interface Props {
	to: string;
	number: string;
	label: string;
	hint: string;
	color: string;
	active: boolean;
	onActivate: (element: HTMLElement) => void;
	onDeactivate: () => void;
}

/** Zakładka na stronie głównej: przechyla się za kursorem i dekoduje nazwę. */
export function NavCard({ to, number, label, hint, color, active, onActivate, onDeactivate }: Props) {
	const title = useScramble(label, active);
	const props = {
		className: 'tilt group flex items-center gap-5 rounded-2xl border border-white/10 bg-neutral-900 px-6 py-5 dark:bg-neutral-900/70 dark:backdrop-blur',
		style: { '--accent': color } as React.CSSProperties,
		'aria-label': `${label}: ${hint}`,
		onPointerEnter: (event: React.PointerEvent<HTMLElement>) => onActivate(event.currentTarget),
		onPointerMove: trackPointer,
		onPointerLeave: (event: React.PointerEvent<HTMLElement>) => {
			resetPointer(event);
			onDeactivate();
		},
		onFocus: (event: React.FocusEvent<HTMLElement>) => onActivate(event.currentTarget),
		onBlur: onDeactivate,
	};
	const content = (
		<>
			<span className="font-mono text-sm" style={{ color }}>{number}</span>
			<span className="min-w-0 flex-1">
				<span className="block font-mono text-2xl font-bold text-white">{title}</span>
				<span className="block text-sm text-neutral-400">{hint}</span>
			</span>
			<span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-2" style={{ color }}>→</span>
		</>
	);

	return to.startsWith('http') ? (
		<a href={to} target="_blank" rel="noopener" {...props}>{content}</a>
	) : (
		<Link to={to} {...props}>{content}</Link>
	);
}
