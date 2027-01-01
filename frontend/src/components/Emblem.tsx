/** Własne emblematy rysowane kreską, w kręgu jak na mapie lub pieczęci z gry RPG. */
const EMBLEMS = {
	sword: ['M100 42 L110 56 L106 128 H94 L90 56 Z', 'M100 58 V122', 'M72 128 Q100 140 128 128', 'M100 136 V156', 'M100 156 a7 7 0 1 0 0.1 0'],
	book: ['M100 72 C82 58 62 58 46 66 V138 C62 130 82 130 100 144 C118 130 138 130 154 138 V66 C138 58 118 58 100 72 Z', 'M100 72 V144', 'M58 82 Q74 78 88 86', 'M58 98 Q74 94 88 102', 'M112 86 Q126 78 142 82', 'M112 102 Q126 94 142 98'],
	map: ['M48 66 L82 54 L118 68 L152 56 V134 L118 146 L82 132 L48 144 Z', 'M82 54 V132', 'M118 68 V146', 'M60 124 Q74 96 96 108 T130 92', 'M124 80 L140 96', 'M140 80 L124 96'],
	anvil: ['M52 100 H132 Q150 100 160 88 V100 Q150 116 122 118 L116 134 H134 V148 H68 V134 H86 L82 118 Q62 114 52 100 Z', 'M92 52 L116 44 L124 66 L100 74 Z', 'M108 70 L122 94'],
	raven: ['M62 136 Q66 88 108 72 Q128 62 140 74 L162 82 L138 88 Q138 120 108 134 Q92 142 62 136 Z', 'M124 76 a3 3 0 1 0 0.1 0', 'M82 126 Q102 118 116 98', 'M96 140 V156', 'M114 132 L120 156', 'M62 136 L46 148'],
	scroll: ['M66 56 H140 Q152 56 152 68 Q152 78 140 78 H132 V132 Q132 146 118 146 H60 Q50 146 50 134 Q50 126 60 126 H66 V68 Q66 56 78 56', 'M80 82 H118', 'M80 96 H118', 'M80 110 H104'],
} as const;

export type EmblemName = keyof typeof EMBLEMS;

const TICKS = Array.from({ length: 48 }, (_, index) => index * 7.5);

export function Emblem({ name, color }: { name: EmblemName; color: string }) {
	return (
		<svg viewBox="0 0 200 200" className="h-full w-full transition-colors duration-500" style={{ color }} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
			<g className="emblem-ring" strokeWidth="1">
				<circle cx="100" cy="100" r="92" opacity="0.5" />
				{TICKS.map((angle, index) => <path key={angle} d={index % 6 === 0 ? 'M100 2 L104 8 L100 14 L96 8 Z' : 'M100 8 V13'} transform={`rotate(${angle} 100 100)`} opacity="0.7" />)}
			</g>
			<circle cx="100" cy="100" r="78" strokeWidth="1" opacity="0.35" />
			{/* Klucz wymusza ponowne narysowanie po zmianie emblematu. */}
			<g key={name} strokeWidth="2.5">
				{EMBLEMS[name].map((d) => <path key={d} d={d} pathLength={1} className="thread-draw" />)}
			</g>
		</svg>
	);
}
