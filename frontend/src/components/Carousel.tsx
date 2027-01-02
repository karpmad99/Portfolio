import React from 'react';
import { getLanguage } from '@shared/i18n';
import type { Localized } from '../data/projects';

export interface Slide {
	src: string;
	alt: Localized;
}

const LABELS = {
	previous: { pl: 'Poprzednie zdjęcie', en: 'Previous image' },
	next: { pl: 'Następne zdjęcie', en: 'Next image' },
	enlarge: { pl: 'Powiększ', en: 'Enlarge' },
	close: { pl: 'Zamknij', en: 'Close' },
};
const SWIPE = 40;

/** Karuzela dla panoramicznych zdjęć (1972×731). */
export function Carousel({ slides }: { slides: Slide[] }) {
	const language = getLanguage();
	const [index, setIndex] = React.useState(0);
	const startX = React.useRef<number | null>(null);
	const swiped = React.useRef(false);
	const dialog = React.useRef<HTMLDialogElement>(null);
	const current = slides[index]!;

	const move = (step: number) => setIndex((value) => (value + step + slides.length) % slides.length);

	const onPointerUp = (event: React.PointerEvent) => {
		const distance = startX.current === null ? 0 : event.clientX - startX.current;
		startX.current = null;
		swiped.current = Math.abs(distance) > SWIPE;
		if (swiped.current) move(distance < 0 ? 1 : -1);
	};

	const onKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === 'ArrowLeft') move(-1);
		if (event.key === 'ArrowRight') move(1);
	};

	const arrow = 'absolute top-1/2 grid h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 place-items-center border border-gold/60 bg-black/60 text-xl text-[#f4ecd8] hover:bg-black/90';

	return (
		<div role="group" aria-roledescription="carousel" onKeyDown={onKeyDown}>
			<div
				className="relative aspect-[1972/731] touch-pan-y select-none overflow-hidden border border-line bg-black"
				onPointerDown={(event) => { startX.current = event.clientX; }}
				onPointerUp={onPointerUp}
			>
				<div className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
					{slides.map((slide, position) => (
						<button
							key={slide.src}
							type="button"
							aria-label={`${LABELS.enlarge[language]}: ${slide.alt[language]}`}
							aria-hidden={position !== index}
							tabIndex={position === index ? 0 : -1}
							onClick={() => { if (!swiped.current) dialog.current?.showModal(); }}
							className="h-full w-full shrink-0 cursor-zoom-in"
						>
							<img src={slide.src} alt={slide.alt[language]} draggable={false} className="h-full w-full object-cover" />
						</button>
					))}
				</div>
				<button type="button" aria-label={LABELS.previous[language]} onClick={() => move(-1)} onPointerDown={(event) => event.stopPropagation()} className={`${arrow} left-2`}>‹</button>
				<button type="button" aria-label={LABELS.next[language]} onClick={() => move(1)} onPointerDown={(event) => event.stopPropagation()} className={`${arrow} right-2`}>›</button>
			</div>

			<div className="mt-2 grid grid-cols-5 gap-2">
				{slides.map((slide, position) => (
					<button
						key={slide.src}
						type="button"
						aria-label={`${position + 1}/${slides.length}`}
						aria-current={position === index || undefined}
						onClick={() => setIndex(position)}
						className={`aspect-[4/3] sm:aspect-[1972/731] overflow-hidden border-2 transition-opacity ${position === index ? 'border-gold' : 'border-transparent opacity-50 hover:opacity-100'}`}
					>
						<img src={slide.src} alt="" className="h-full w-full object-cover" />
					</button>
				))}
			</div>

			<dialog ref={dialog} className="w-[96vw] max-w-[1600px] border border-gold/50 bg-black p-0 backdrop:bg-black/85">
				{/* Na telefonie szerokie zdjęcie zachowuje wysokość i przesuwa się na boki. */}
				<div className="overflow-x-auto">
					<img src={current.src} alt={current.alt[language]} className="h-[60vh] w-auto max-w-none sm:h-auto sm:w-full" />
				</div>
				<form method="dialog" className="p-2 text-center">
					<button className="border border-gold/60 px-4 py-1 text-sm text-[#f4ecd8]">{LABELS.close[language]}</button>
				</form>
			</dialog>
		</div>
	);
}
