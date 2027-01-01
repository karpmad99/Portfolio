import React from 'react';

export const POSES = {
	idle: { src: '/images/hero-idle.webp', tip: null },
	up: { src: '/images/hero-up.webp', tip: { x: 0.94, y: 0.1 } },
	mid: { src: '/images/hero-mid.webp', tip: { x: 0.965, y: 0.228 } },
	down: { src: '/images/hero-down.webp', tip: { x: 0.917, y: 0.474 } },
};

export type Pose = keyof typeof POSES;

/** Wszystkie pozy leżą jedna na drugiej, więc zmiana jest natychmiastowa i bez mrugania. */
export const PointingPhoto = React.forwardRef<HTMLDivElement, { pose: Pose }>(function PointingPhoto({ pose }, ref) {
	return (
		<div ref={ref} className="relative mx-auto aspect-[3/4] w-[min(100%,26rem,max(12rem,36vh))] md:w-[min(100%,23.5rem,max(12rem,60vh))]">
			<div aria-hidden="true" className="ground-shadow absolute inset-x-[12%] bottom-0 h-[7%]" />
			{(Object.keys(POSES) as Pose[]).map((name) => (
				<img
					key={name}
					src={POSES[name].src}
					alt={name === 'idle' ? 'Karol w pancerzu najemnika' : ''}
					width="864"
					height="1152"
					className={`absolute inset-0 h-full w-full transition-opacity duration-200 ${name === pose ? 'opacity-100' : 'opacity-0'}`}
				/>
			))}
		</div>
	);
});
