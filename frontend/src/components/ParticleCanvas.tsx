import React from 'react';
import { ParticleField } from '../effects/ParticleField';
import { sampleShape } from '../effects/sampleShape';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface Props {
	text: string;
	color: string;
	/** Element, na środku którego ma powstać kształt. */
	stageRef: React.RefObject<HTMLElement>;
}

export function ParticleCanvas({ text, color, stageRef }: Props) {
	const canvasRef = React.useRef<HTMLCanvasElement>(null);
	const fieldRef = React.useRef(new ParticleField());
	const [size, setSize] = React.useState({ width: window.innerWidth, height: window.innerHeight });
	const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

	// Cząsteczki gasną, gdy przewijamy do treści, żeby nie przeszkadzały w czytaniu.
	React.useEffect(() => {
		const onScroll = () => {
			const opacity = Math.max(0.12, 1 - window.scrollY / (window.innerHeight * 0.6));
			if (canvasRef.current) canvasRef.current.style.opacity = String(opacity);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	React.useEffect(() => {
		const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	}, []);

	React.useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx) return;
		const ratio = Math.min(window.devicePixelRatio, 2);
		canvas.width = size.width * ratio;
		canvas.height = size.height * ratio;
		ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
		fieldRef.current.resize(size.width, size.height);
	}, [size]);

	React.useEffect(() => {
		const field = fieldRef.current;
		const stage = stageRef.current?.getBoundingClientRect();
		const visible = stage && stage.width > 0;
		const center = visible
			? { x: stage.left + stage.width / 2, y: stage.top + stage.height / 2 }
			: { x: size.width / 2, y: size.height * 0.3 };
		const shapeSize = Math.round(Math.min(visible ? Math.min(stage.width, stage.height * 1.4) : size.width * 0.8, 380));
		field.setShape(sampleShape(text, shapeSize), center, color);

		const ctx = canvasRef.current?.getContext('2d');
		if (reducedMotion && ctx) {
			field.settle();
			field.draw(ctx);
		}
	}, [text, color, size, reducedMotion, stageRef]);

	React.useEffect(() => {
		const ctx = canvasRef.current?.getContext('2d');
		if (!ctx || reducedMotion) return;
		const field = fieldRef.current;
		let frame = requestAnimationFrame(function loop(time) {
			field.step(time);
			field.draw(ctx);
			frame = requestAnimationFrame(loop);
		});
		const onMove = (event: PointerEvent) => field.setPointer({ x: event.clientX, y: event.clientY });
		window.addEventListener('pointermove', onMove);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('pointermove', onMove);
		};
	}, [reducedMotion]);

	return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" />;
}
