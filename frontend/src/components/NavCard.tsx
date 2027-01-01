import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
	to: string;
	number: string;
	label: string;
	hint: string;
	color: string;
	onActivate: (element: HTMLElement) => void;
	onDeactivate: () => void;
}

/** Zakładka na stronie głównej w formie pozycji z menu gry RPG. */
export function NavCard({ to, number, label, hint, color, onActivate, onDeactivate }: Props) {
	return (
		<Link
			to={to}
			className="quest group flex items-center gap-5 border border-line bg-panel px-6 py-5"
			style={{ '--accent': color } as React.CSSProperties}
			aria-label={`${label}: ${hint}`}
			onPointerEnter={(event) => onActivate(event.currentTarget)}
			onPointerLeave={onDeactivate}
			onFocus={(event) => onActivate(event.currentTarget)}
			onBlur={onDeactivate}
		>
			<span className="font-cinzel text-sm text-gold">{number}</span>
			<span className="min-w-0 flex-1">
				<span className="block font-cinzel text-2xl font-bold tracking-wide text-ink">{label}</span>
				<span className="block text-sm text-muted">{hint}</span>
			</span>
			<span aria-hidden="true" className="text-xl text-gold transition-transform duration-300 group-hover:rotate-45 group-hover:scale-150">◆</span>
		</Link>
	);
}
