import React from 'react';
import { resetPointer, trackPointer } from '../effects/tilt';

/** Ciemna karta z poświatą pod kursorem, bez przechylania (wygodna dla elementów klikalnych). */
export function Panel({ children, color, className = '' }: { children: React.ReactNode; color: string; className?: string }) {
	return (
		<div
			onPointerMove={trackPointer}
			onPointerLeave={resetPointer}
			style={{ '--accent': color } as React.CSSProperties}
			className={`tilt tilt-flat border border-line bg-panel p-6 text-ink ${className}`}
		>
			<div className="relative">{children}</div>
		</div>
	);
}
