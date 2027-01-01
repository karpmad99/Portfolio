import React from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface Ember { x: number; y: number; radius: number; speed: number; phase: number }

const spawn = (width: number, height: number, y = Math.random() * height): Ember => ({
	x: Math.random() * width,
	y,
	radius: 0.6 + Math.random() * 1.8,
	speed: 0.2 + Math.random() * 0.7,
	phase: Math.random() * Math.PI * 2,
});

/** Iskry z ogniska unoszące się w tle; kolor zależy od wskazanej zakładki. */
export function Embers({ color }: { color: string }) {
	const canvasRef = React.useRef<HTMLCanvasElement>(null);
	const colorRef = React.useRef(color);
	const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
	colorRef.current = color;

	React.useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx || reducedMotion) return;
		let embers: Ember[] = [];
		const resize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
			const count = Math.min(90, Math.round(canvas.width / 16));
			embers = Array.from({ length: count }, () => spawn(canvas.width, canvas.height));
		};
		resize();
		window.addEventListener('resize', resize);

		let frame = requestAnimationFrame(function loop(time) {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			ctx.fillStyle = ctx.shadowColor = colorRef.current;
			ctx.shadowBlur = 8;
			embers.forEach((ember, index) => {
				ember.y -= ember.speed;
				ember.x += Math.sin(time / 900 + ember.phase) * 0.3;
				if (ember.y < -10) embers[index] = spawn(canvas.width, canvas.height, canvas.height + 10);
				// Im wyżej, tym iskra bledsza.
				ctx.globalAlpha = Math.max(0, Math.min(0.8, ember.y / canvas.height));
				ctx.beginPath();
				ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
				ctx.fill();
			});
			frame = requestAnimationFrame(loop);
		});

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('resize', resize);
		};
	}, [reducedMotion]);

	return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" />;
}
