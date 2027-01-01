import React from 'react';
import { getLanguage, t } from '@shared/i18n';
import { HomeSections } from '../components/HomeSections';
import { NavCard } from '../components/NavCard';
import { Embers } from '../components/Embers';
import { Portal, type SummonName } from '../components/Portal';
import { PointingPhoto, POSES, type Pose } from '../components/PointingPhoto';
import { Thread } from '../components/Thread';
import { PROFILE } from '../data/profile';
import type { Point } from '../components/Thread';
import { useMediaQuery } from '../hooks/useMediaQuery';

type Scene = 'idle' | 'projects' | 'bannerlord' | 'about' | 'github' | 'cv';

const SCENES: Record<Scene, { summon: SummonName | null; color: string; pose: Pose }> = {
	idle: { summon: null, color: '#d9a441', pose: 'idle' },
	about: { summon: 'avatar', color: '#8fb573', pose: 'up' },
	projects: { summon: 'book', color: '#e8bd62', pose: 'mid' },
	bannerlord: { summon: 'anvil', color: '#e0662f', pose: 'down' },
	github: { summon: 'raven', color: '#9db4c8', pose: 'idle' },
	cv: { summon: 'scroll', color: '#d9a441', pose: 'idle' },
};

const STACK = ['React', 'TypeScript', 'Supabase', 'Tailwind', 'AI'];
const TOUR: Scene[] = ['idle', 'about', 'projects', 'bannerlord'];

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
	const touch = useMediaQuery('(hover: none)');
	const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
	// Wskazywanie i nić mają sens tylko, gdy zdjęcie stoi obok zakładek.
	const sideBySide = useMediaQuery('(min-width: 768px)');
	const touring = useTour(touch && !reducedMotion);
	const scene = hovered?.scene ?? touring;
	const { summon, color, pose } = SCENES[scene];

	const thread = ((): { from: Point; to: Point } | null => {
		const tip = POSES[pose].tip;
		const photo = photoRef.current?.getBoundingClientRect();
		const card = hovered?.card?.getBoundingClientRect();
		if (!sideBySide || !tip || !photo || !card) return null;
		return {
			from: { x: photo.left + photo.width * tip.x, y: photo.top + photo.height * tip.y },
			to: { x: card.left, y: card.top + card.height / 2 },
		};
	})();

	const activate = (next: Scene) => (card: HTMLElement) => setHovered({ scene: next, card });
	const deactivate = () => setHovered(null);
	const card = (name: 'projects' | 'bannerlord' | 'about', number: string, to: string) => (
		<NavCard
			to={to}
			number={number}
			label={t(`landing:btn_${name}`)}
			hint={t(`landing:hint_${name}`)}
			color={SCENES[name].color}
			onActivate={activate(name)}
			onDeactivate={deactivate}
		/>
	);
	const extra = (name: 'cv' | 'github') => ({
		onPointerEnter: () => setHovered({ scene: name }),
		onPointerLeave: deactivate,
		onFocus: () => setHovered({ scene: name }),
		onBlur: deactivate,
		style: { '--accent': SCENES[name].color } as React.CSSProperties,
		className: 'chip border border-line bg-panel px-5 py-2 font-cinzel text-sm font-semibold text-ink',
	});

	return (
		<main className="relative">
			<Embers color={color} />
			{thread && <Thread {...thread} color={color} />}

			<div className="relative z-10 grid min-h-[calc(100vh-8rem)] content-start items-start gap-5 py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)]">
				<div className="relative animate-fade-in md:col-start-1 md:row-start-2">
					<div aria-hidden="true" className="photo-halo absolute inset-x-6 top-10 bottom-10 rounded-full" style={{ background: color }} />
					<PointingPhoto ref={photoRef} pose={sideBySide ? pose : 'idle'} />
				</div>

				<div className="text-center md:col-span-2 md:row-start-1 xl:col-span-3">
					<p className="mb-2 animate-slide-in-up font-cinzel text-sm tracking-widest text-gold">{t('landing:role')}</p>
					<h2 className="headline mb-3 animate-slide-in-up font-cinzel text-4xl font-bold leading-tight sm:text-5xl">{t('landing:headline')}</h2>
					<p className="mx-auto mb-3 max-w-2xl animate-slide-in-up text-muted">{t('landing:subheadline')}</p>
					<ul className="hidden flex-wrap justify-center gap-2 text-xs text-ink sm:flex">
						{STACK.map((name, index) => (
							<li key={name} className="animate-slide-in-up border border-line px-2 py-1" style={{ animationDelay: `${150 + index * 80}ms` }}>{name}</li>
						))}
					</ul>
				</div>

				<div className="md:col-start-2 md:row-start-2">
					<nav className="grid gap-4">
						{card('about', '01', '/about')}
						{card('projects', '02', '/projects')}
						{card('bannerlord', '03', '/bannerlord')}
					</nav>

					<div className="mt-6 flex flex-wrap justify-center gap-3">
						{PROFILE.hasCv && (
							<a href={PROFILE.cv[getLanguage()]} target="_blank" rel="noopener" {...extra('cv')}>↓ {t('landing:btn_cv')}</a>
						)}
						<a href={PROFILE.github} target="_blank" rel="noopener" {...extra('github')}>{t('landing:btn_github')} ↗</a>
					</div>
				</div>

				<div aria-hidden="true" className="hidden aspect-[4/5] xl:col-start-3 xl:row-start-2 xl:block">
					<Portal summon={summon} color={color} />
				</div>
			</div>

			<HomeSections />
		</main>
	);
}
