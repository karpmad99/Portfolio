import React from 'react';
import type { Point } from '../effects/sampleShape';

interface Props {
	from: Point;
	to: Point;
	color: string;
}

/** Świetlna nić od czubka palca do wybranej zakładki. */
export function Thread({ from, to, color }: Props) {
	const bend = (to.x - from.x) * 0.5;
	const path = `M ${from.x} ${from.y} C ${from.x + bend} ${from.y}, ${to.x - bend} ${to.y}, ${to.x} ${to.y}`;

	return (
		<svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 h-full w-full">
			<g style={{ color, filter: 'drop-shadow(0 0 6px currentColor)' }} fill="none" stroke="currentColor">
				<path key={path} d={path} strokeWidth="2" pathLength="1" className="thread-draw" />
				<path d={path} strokeWidth="4" strokeLinecap="round" pathLength="1" className="thread-pulse" />
				<circle cx={from.x} cy={from.y} r="5" fill="currentColor" className="thread-spark" />
			</g>
		</svg>
	);
}
