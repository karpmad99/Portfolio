import React from 'react';

/** Własne ikony rysowane kreską, które portal „przywołuje”. */
const SUMMONS = {
	avatar: ['M50 14 a17 17 0 1 0 0.1 0', 'M18 86 Q18 54 50 54 Q82 54 82 86 Z', 'M30 34 Q30 4 50 6 Q70 4 70 34 Q62 20 50 20 Q38 20 30 34'],
	book: ['M50 24 C40 16 26 16 12 22 V78 C26 72 40 72 50 82 C60 72 74 72 88 78 V22 C74 16 60 16 50 24 Z', 'M50 24 V82', 'M20 36 Q30 32 42 38', 'M20 50 Q30 46 42 52', 'M58 38 Q70 32 80 36', 'M58 52 Q70 46 80 50'],
	anvil: ['M10 50 H62 Q80 50 90 38 V50 Q80 64 58 66 L54 76 H68 V88 H24 V76 H38 L36 66 Q18 62 10 50 Z', 'M44 14 L64 8 L70 26 L50 32 Z', 'M55 24 L66 46'],
	raven: ['M18 72 Q20 34 50 22 Q68 12 78 24 L94 30 L74 36 Q76 62 52 74 Q36 82 18 72 Z', 'M64 27 a2.5 2.5 0 1 0 0.1 0', 'M34 62 Q52 56 64 40', 'M46 78 V92', 'M60 72 L66 92', 'M18 72 L6 84'],
	scroll: ['M26 14 H76 Q88 14 88 24 Q88 32 78 32 H72 V74 Q72 86 60 86 H20 Q12 86 12 76 Q12 68 20 68 H28 V24 Q28 14 38 14', 'M40 36 H60', 'M40 50 H60', 'M40 64 H52'],
} as const;

export type SummonName = keyof typeof SUMMONS;

const TICKS = Array.from({ length: 36 }, (_, index) => index * 10);
const SPARKS = Array.from({ length: 22 }, (_, index) => ({
	left: `${14 + ((index * 37) % 72)}%`,
	animationDelay: `${-((index * 0.53) % 3.4)}s`,
	animationDuration: `${2.6 + (index % 5) * 0.45}s`,
	width: `${3 + (index % 3) * 2}px`,
	height: `${3 + (index % 3) * 2}px`,
}));
const SQUARE = 'M100 24 L176 100 L100 176 L24 100 Z';

/** Krąg przywołań w stylu punktu zapisu z gier RPG: słup światła, iskry i to, co się z niego wyłania. */
export function Portal({ summon, color }: { summon: SummonName | null; color: string }) {
	return (
		<div className={`portal-stage relative h-full w-full ${summon ? 'portal-active' : ''}`} style={{ color }}>
			<div className="portal-pillar" />

			<svg viewBox="0 0 200 200" preserveAspectRatio="none" className="portal-circle" fill="none" stroke="currentColor">
				<circle cx="100" cy="100" r="96" strokeWidth="5" />
				<circle cx="100" cy="100" r="86" strokeWidth="1.5" opacity="0.7" />
				<g className="portal-spin">
					{TICKS.map((angle) => <path key={angle} d="M100 16 V24" strokeWidth="2" transform={`rotate(${angle} 100 100)`} />)}
					<path d={SQUARE} strokeWidth="1.5" />
					<path d={SQUARE} strokeWidth="1.5" transform="rotate(45 100 100)" />
				</g>
				<g className="portal-spin-back">
					<circle cx="100" cy="100" r="52" strokeWidth="2" strokeDasharray="18 8" />
					<path d={SQUARE} strokeWidth="2" transform="translate(50 50) scale(0.5)" />
				</g>
				<circle cx="100" cy="100" r="16" fill="currentColor" stroke="none" className="portal-core" />
			</svg>

			{SPARKS.map((style, index) => <span key={index} className="portal-spark" style={style} />)}

			{summon && (
				// Klucz uruchamia przywołanie od nowa przy każdej zmianie.
				<div key={summon} className="portal-summon">
					<svg viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
						{SUMMONS[summon].map((d) => <path key={d} d={d} />)}
					</svg>
				</div>
			)}
		</div>
	);
}
