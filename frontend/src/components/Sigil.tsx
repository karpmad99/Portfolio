export type SigilName = 'crest' | 'scroll' | 'swords' | 'book' | 'raven' | 'letter';

/** Własne, proste rysunki; każda linia „wypala się” przy zmianie. */
const PATHS: Record<SigilName, string[]> = {
	crest: ['M60 52h80v40c0 30-18 47-40 58-22-11-40-28-40-58z', 'M82 74v46M82 98l22-24M88 92l18 28', 'M114 120V76l8 20 8-20v44'],
	scroll: ['M68 56h68a10 10 0 0 1 10 10v68a12 12 0 0 1-12 12H72', 'M68 56a10 10 0 0 0-10 10v68a12 12 0 0 0 24 0H60', 'M78 78h48M78 96h48M78 114h32'],
	swords: ['M60 60l70 70M60 60l4 18M60 60l18 4', 'M140 60l-70 70M140 60l-4 18M140 60l-18 4', 'M118 142l24-24M82 142l-24-24M134 134l12 12M66 134l-12 12'],
	book: ['M100 70c-12-10-28-12-46-8v70c18-4 34-2 46 8 12-10 28-12 46-8V62c-18-4-34-2-46 8z', 'M100 70v70', 'M66 82l22 4M66 100l22 4M134 82l-22 4M134 100l-22 4'],
	raven: ['M52 118c22 4 38-4 46-20 8-18 22-34 42-30l18 8-18 6c-2 30-22 48-52 46l-36 10z', 'M134 78h.5', 'M90 128l-6 22M108 124l4 24'],
	letter: ['M56 66h88v68H56z', 'M56 66l44 38 44-38', 'M100 104a14 14 0 1 0 .1 0M94 118l6-8 6 8'],
};

export function Sigil({ name, color }: { name: SigilName; color: string }) {
	return (
		<svg viewBox="0 0 200 200" aria-hidden="true" className="h-full w-full" style={{ color, filter: 'drop-shadow(0 0 10px currentColor)' }} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
			<circle cx="100" cy="100" r="92" strokeWidth="1" opacity="0.5" />
			<circle cx="100" cy="100" r="82" strokeWidth="7" strokeDasharray="2 11" opacity="0.6" className="rune-ring" />
			<g key={name} strokeWidth="3.5">
				{PATHS[name].map((path) => <path key={path} d={path} pathLength="1" className="sigil-draw" />)}
			</g>
		</svg>
	);
}
