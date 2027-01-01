import React from 'react';

export const POSES = {
	idle: { src: '/images/no-finger.webp', tip: null },
	projects: { src: '/images/top-finger.webp', tip: { x: 0.731, y: 0.484 } },
	about: { src: '/images/mid-finger.webp', tip: { x: 0.556, y: 0.576 } },
	contact: { src: '/images/bot-finger.webp', tip: { x: 0.591, y: 0.661 } },
};

export type Pose = keyof typeof POSES;

/** Wszystkie pozy leżą jedna na drugiej, więc zmiana jest natychmiastowa i bez mrugania. */
export const PointingPhoto = React.forwardRef<HTMLDivElement, { pose: Pose }>(function PointingPhoto({ pose }, ref) {
	return (
		<div ref={ref} className="relative mx-auto aspect-[3/4] w-[min(100%,24rem,max(11rem,30vh))] md:w-[min(100%,24rem,max(11rem,60vh))]">
			{(Object.keys(POSES) as Pose[]).map((name) => (
				<img
					key={name}
					src={POSES[name].src}
					alt={name === 'idle' ? 'Karol' : ''}
					width="900"
					height="1200"
					className={`photo-fade absolute inset-0 h-full w-full transition-opacity duration-200 ${name === pose ? 'opacity-100' : 'opacity-0'}`}
				/>
			))}
		</div>
	);
});
