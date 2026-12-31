import React from 'react';
import { Link } from 'react-router-dom';
import { IconChevronRight } from './icons';

interface Props {
	to: string;
	label: string;
	icon: React.ReactNode;
	onHover: (hovering: boolean) => void;
}

/** Przycisk menu na stronie głównej; najechanie zmienia zdjęcie. */
export function NavCard({ to, label, icon, onHover }: Props) {
	const className = 'group flex w-full items-center justify-between rounded-xl border border-gray-200/60 bg-white/70 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/5';
	const events = {
		onMouseEnter: () => onHover(true),
		onMouseLeave: () => onHover(false),
		onFocus: () => onHover(true),
		onBlur: () => onHover(false),
	};
	const content = (
		<>
			<span className="inline-flex items-center gap-3">
				<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-white">{icon}</span>
				<span className="font-medium">{label}</span>
			</span>
			<IconChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
		</>
	);

	return to.startsWith('http') ? (
		<a href={to} target="_blank" rel="noopener" className={className} {...events}>{content}</a>
	) : (
		<Link to={to} className={className} {...events}>{content}</Link>
	);
}
