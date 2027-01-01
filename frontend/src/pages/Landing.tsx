import React from 'react';
import { Link } from 'react-router-dom';
import { getLanguage, t } from '@shared/i18n';
import { NavCard } from '../components/NavCard';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { PointingPhoto, POSES, type Pose } from '../components/PointingPhoto';
import { Thread } from '../components/Thread';
import { PROFILE } from '../data/profile';
import type { Point } from '../effects/sampleShape';
import { useMediaQuery } from '../hooks/useMediaQuery';

type Scene = 'idle' | 'projects' | 'about' | 'contact' | 'cv' | 'lore';

const SCENES: Record<Scene, { shape: string; color: string; pose: Pose }> = {
	idle: { shape: 'KM', color: '#818cf8', pose: 'idle' },
	projects: { shape: '{ }', color: '#22d3ee', pose: 'projects' },
	about: { shape: 'AI', color: '#e879f9', pose: 'about' },
	contact: { shape: '@', color: '#34d399', pose: 'contact' },
	cv: { shape: 'CV', color: '#fbbf24', pose: 'idle' },
	lore: { shape: '⚔', color: '#fb923c', pose: 'idle' },
};

const STACK = ['React', 'TypeScript', 'Supabase', 'Tailwind', 'AI'];
const TOUR: Scene[] = ['idle', 'projects', 'about', 'contact'];

/** Na ekranach dotykowych nie ma najechania, więc sceny zmieniają się same. */
function useTour(enabled: boolean): Scene {
	const [index, setIndex] = React.useState(0);
	React.useEffect(() => {
		if (!enabled) return;
		const timer = window.setInterval(() => setIndex((current) => current + 1), 3500);
		return () => window.clearInterval(timer);
	}, [enabled]);
	return enabled ? TOUR[index % TOUR.length]! : 'idle';
}

export function Landing() {
	const [hovered, setHovered] = React.useState<{ scene: Scene; card?: HTMLElement } | null>(null);
	const photoRef = React.useRef<HTMLDivElement>(null);
	const stageRef = React.useRef<HTMLDivElement>(null);
	const touch = useMediaQuery('(hover: none)');
	const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
	const wide = useMediaQuery('(min-width: 1024px)');
	const touring = useTour(touch && !reducedMotion);
	const scene = hovered?.scene ?? touring;
	const { shape, color, pose } = SCENES[scene];

	const thread = ((): { from: Point; to: Point } | null => {
		const tip = POSES[pose].tip;
		const photo = photoRef.current?.getBoundingClientRect();
		const card = hovered?.card?.getBoundingClientRect();
		if (!wide || !tip || !photo || !card) return null;
		return {
			from: { x: photo.left + photo.width * tip.x, y: photo.top + photo.height * tip.y },
			to: { x: card.left, y: card.top + card.height / 2 },
		};
	})();

	const activate = (next: Scene) => (card: HTMLElement) => setHovered({ scene: next, card });
	const deactivate = () => setHovered(null);
	const card = (name: 'projects' | 'about' | 'contact', number: string, to: string) => (
		<NavCard
			to={to}
			number={number}
			label={t(`landing:btn_${name}`)}
			hint={t(`landing:hint_${name}`)}
			color={SCENES[name].color}
			active={scene === name}
			onActivate={activate(name)}
			onDeactivate={deactivate}
		/>
	);
	const extra = (name: 'cv' | 'lore') => ({
		onPointerEnter: () => setHovered({ scene: name }),
		onPointerLeave: deactivate,
		onFocus: () => setHovered({ scene: name }),
		onBlur: deactivate,
		style: { '--accent': SCENES[name].color } as React.CSSProperties,
		className: 'chip rounded-full border border-black/15 dark:border-white/15 px-5 py-2 text-sm font-semibold text-neutral-700 dark:text-neutral-200',
	});

	return (
		<main className="relative py-8">
			<ParticleCanvas text={shape} color={color} stageRef={stageRef} />
			{thread && <Thread {...thread} color={color} />}

			<div className="relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.9fr)]">
				<div className="relative animate-fade-in">
					<div aria-hidden="true" className="photo-halo absolute inset-x-6 top-10 bottom-10 rounded-full" style={{ background: color }} />
					<PointingPhoto ref={photoRef} pose={pose} />
				</div>

				<section>
					<h2 className="headline mb-3 animate-slide-in-up text-5xl font-extrabold leading-tight">{t('landing:headline')}</h2>
					<p className="mb-4 animate-slide-in-up text-neutral-600 dark:text-neutral-400">{t('landing:subheadline')}</p>
					<ul className="mb-8 flex flex-wrap gap-2 font-mono text-xs text-neutral-700 dark:text-neutral-300">
						{STACK.map((name, index) => (
							<li key={name} className="animate-slide-in-up rounded-md border border-black/10 dark:border-white/10 px-2 py-1" style={{ animationDelay: `${150 + index * 80}ms` }}>{name}</li>
						))}
					</ul>

					<nav className="grid gap-4">
						{card('projects', '01', '/projects')}
						{card('about', '02', '/about')}
						{card('contact', '03', PROFILE.github)}
					</nav>

					<div className="mt-6 flex flex-wrap gap-3">
						{PROFILE.hasCv && (
							<a href={PROFILE.cv[getLanguage()]} target="_blank" rel="noopener" {...extra('cv')}>↓ {t('landing:btn_cv')}</a>
						)}
						<Link to="/lore-master" {...extra('lore')}>⚔ {t('landing:btn_builder')}</Link>
					</div>
				</section>

				<div ref={stageRef} aria-hidden="true" className="order-first h-40 lg:order-none lg:aspect-square lg:h-auto" />
			</div>
		</main>
	);
}
