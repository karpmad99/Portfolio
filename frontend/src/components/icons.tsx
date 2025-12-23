import React from 'react';

type IconProps = { className?: string };

export function IconFolder({ className }: IconProps) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
			<path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7z" />
		</svg>
	);
}

export function IconUser({ className }: IconProps) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
			<circle cx="12" cy="8" r="3" />
			<path strokeLinecap="round" d="M6 18a6 6 0 0 1 12 0" />
		</svg>
	);
}

export function IconEnvelope({ className }: IconProps) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
			<rect x="3" y="7" width="18" height="10" rx="2" />
			<path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6" />
		</svg>
	);
}

export function IconChevronRight({ className }: IconProps) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
			<path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
		</svg>
	);
}

export function IconArrowDownTray({ className }: IconProps) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
			<path strokeLinecap="round" strokeLinejoin="round" d="M3 16v2a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-2" />
			<path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12" />
			<path strokeLinecap="round" strokeLinejoin="round" d="M7 10l5 5 5-5" />
		</svg>
	);
}


