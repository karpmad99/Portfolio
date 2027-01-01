import React from 'react';
import { resetPointer, trackPointer } from '../effects/tilt';

/** Ciemna karta z poświatą pod kursorem, bez przechylania (wygodna dla elementów klikalnych). */
export function Panel({ children, color, className = '' }: { children: React.ReactNode; color: string; className?: string }) {
	return (
		<div
			onPointerMove={trackPointer}
			onPointerLeave={resetPointer}
			style={{ '--accent': color } as React.CSSProperties}
			className={`tilt tilt-flat rounded-2xl border border-white/10 bg-neutral-900 p-6 text-neutral-100 ${className}`}
		>
			<div className="relative">{children}</div>
		</div>
	);
}
