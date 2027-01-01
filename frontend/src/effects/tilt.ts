import type React from 'react';

/** Zapisuje pozycję kursora w zmiennych CSS; klasa .tilt robi resztę. */
export function trackPointer(event: React.PointerEvent<HTMLElement>): void {
	const element = event.currentTarget;
	const rect = element.getBoundingClientRect();
	const x = (event.clientX - rect.left) / rect.width;
	const y = (event.clientY - rect.top) / rect.height;
	element.style.setProperty('--x', `${x * 100}%`);
	element.style.setProperty('--y', `${y * 100}%`);
	element.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
	element.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
}

export function resetPointer(event: React.PointerEvent<HTMLElement>): void {
	event.currentTarget.style.setProperty('--rx', '0deg');
	event.currentTarget.style.setProperty('--ry', '0deg');
}
