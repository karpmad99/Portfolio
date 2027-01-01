import type { Point } from './sampleShape';

interface Particle {
	x: number;
	y: number;
	vx: number;
	vy: number;
	home: Point;
	target: Point | null;
}

const SPRING = 0.012;
const FRICTION = 0.9;
const REPEL_RADIUS = 90;

/** Chmura cząsteczek: swobodnie dryfuje albo układa się w zadany kształt. */
export class ParticleField {
	private particles: Particle[] = [];
	private pointer: Point | null = null;
	private color = '#818cf8';
	private width = 0;
	private height = 0;

	resize(width: number, height: number): void {
		this.width = width;
		this.height = height;
		const count = Math.min(1600, Math.round((width * height) / 700));
		this.particles = Array.from({ length: count }, () => {
			const home = { x: Math.random() * width, y: Math.random() * height };
			return { x: home.x, y: home.y, vx: 0, vy: 0, home, target: null };
		});
	}

	setShape(points: Point[], center: Point, color: string): void {
		this.color = color;
		// Co n-ta cząsteczka zostaje gwiazdą w tle, reszta buduje kształt.
		this.particles.forEach((particle, index) => {
			const point = index % 5 === 0 || points.length === 0 ? null : points[index % points.length];
			const spread = index < points.length ? 0 : 7;
			const jitter = () => (Math.random() - 0.5) * spread;
			particle.target = point ? { x: center.x + point.x + jitter(), y: center.y + point.y + jitter() } : null;
		});
	}

	setPointer(pointer: Point | null): void {
		this.pointer = pointer;
	}

	step(time: number): void {
		this.particles.forEach((p, i) => {
			const goal = p.target ?? {
				x: p.home.x + Math.sin(time / 2200 + i) * 14,
				y: p.home.y + Math.cos(time / 2600 + i) * 14,
			};
			p.vx = (p.vx + (goal.x - p.x) * SPRING) * FRICTION;
			p.vy = (p.vy + (goal.y - p.y) * SPRING) * FRICTION;
			this.repel(p);
			p.x += p.vx;
			p.y += p.vy;
		});
	}

	/** Ustawia cząsteczki od razu na miejscach (dla ograniczonego ruchu). */
	settle(): void {
		this.particles.forEach((p) => {
			const goal = p.target ?? p.home;
			p.x = goal.x;
			p.y = goal.y;
		});
	}

	draw(ctx: CanvasRenderingContext2D): void {
		ctx.clearRect(0, 0, this.width, this.height);
		ctx.fillStyle = this.color;
		for (const p of this.particles) {
			ctx.globalAlpha = p.target ? 0.95 : 0.35;
			ctx.fillRect(p.x, p.y, 2, 2);
		}
		ctx.globalAlpha = 1;
	}

	private repel(p: Particle): void {
		if (!this.pointer) return;
		const dx = p.x - this.pointer.x;
		const dy = p.y - this.pointer.y;
		const distance = Math.hypot(dx, dy);
		if (distance === 0 || distance > REPEL_RADIUS) return;
		const force = (1 - distance / REPEL_RADIUS) * 2.4;
		p.vx += (dx / distance) * force;
		p.vy += (dy / distance) * force;
	}
}
