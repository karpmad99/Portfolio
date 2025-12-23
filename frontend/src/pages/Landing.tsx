import React from 'react';
import { t } from '@shared/i18n';
import { PhotoSwap } from '../components/PhotoSwap';
import { IconArrowDownTray, IconChevronRight, IconEnvelope, IconFolder, IconUser } from '../components/icons';
import { Link } from 'react-router-dom';

export function Landing() {
	const [selectedVariant, setSelectedVariant] = React.useState<'none' | 'top' | 'mid' | 'bot'>('none');
	const [hoverVariant, setHoverVariant] = React.useState<null | 'top' | 'mid' | 'bot'>(null);

	const [decoded, setDecoded] = React.useState<Record<string, boolean>>({});
	const markDecoded = React.useCallback((src: string) => {
		setDecoded((m) => (m[src] ? m : { ...m, [src]: true }));
	}, []);

	const preloadAndDecode = React.useCallback(async (src: string) => {
		if (!src || decoded[src]) return;
		try {
			const img = new Image();
			(img as any).fetchPriority = 'low';
			img.decoding = 'async';
			img.src = src;
			if ('decode' in img && typeof (img as HTMLImageElement).decode === 'function') {
				await (img as HTMLImageElement).decode();
			} else {
				await new Promise<void>((resolve) => {
					img.onload = () => resolve();
					img.onerror = () => resolve();
				});
			}
		} finally {
			markDecoded(src);
		}
	}, [decoded, markDecoded]);

	React.useEffect(() => {
		const all = ['/images/no-finger.png', '/images/top-finger.png', '/images/mid-finger.png', '/images/bot-finger.png'];
		all.forEach((s) => {
			void preloadAndDecode(s);
		});
	}, [preloadAndDecode]);

	const activeVariant = hoverVariant ?? selectedVariant;
	const imageSrc =
		activeVariant === 'top'
			? '/images/top-finger.png'
			: activeVariant === 'mid'
			? '/images/mid-finger.png'
			: activeVariant === 'bot'
			? '/images/bot-finger.png'
			: '/images/no-finger.png';

	const [displayedSrc, setDisplayedSrc] = React.useState<string>('/images/no-finger.png');
	React.useEffect(() => {
		let isActive = true;
		if (decoded[imageSrc]) {
			setDisplayedSrc(imageSrc);
		} else {
			void preloadAndDecode(imageSrc).then(() => {
				if (isActive) setDisplayedSrc(imageSrc);
			});
		}
		return () => {
			isActive = false;
		};
	}, [imageSrc, decoded, preloadAndDecode]);

	return (
		<main className="relative min-h-screen flex items-center justify-center px-4 py-12">
			<div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 to-white dark:from-neutral-900 dark:to-neutral-950" />
			<div className="w-full max-w-7xl rounded-2xl border border-gray-200/60 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5 transform origin-center scale-90 -translate-y-2 md:-translate-y-4">
				<div className="grid items-stretch gap-0 lg:grid-cols-2 p-0">
					<section className="relative h-[32vh] md:h-[48vh] lg:h-[56vh] overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none">
						<PhotoSwap
							src={displayedSrc}
							alt=""
							className="h-full w-full"
							imgClassName="absolute inset-0 h-full w-full object-cover"
						/>
					</section>

					<section className="flex flex-col gap-6 p-6 md:p-8 pb-0">
						<div className="space-y-2">
							<h2 className="text-3xl font-bold tracking-tight">
								<span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent dark:from-white dark:to-neutral-400 animate-slide-in-right">
									{t('landing:headline')}
								</span>
							</h2>
							<p className="text-gray-600 dark:text-neutral-400 animate-slide-in-up" style={{ animationDelay: '120ms' }}>{t('landing:subheadline')}</p>
						</div>

						<nav className="grid gap-3">
							<div
								className="rounded-xl border border-gray-200/60 bg-white/70 p-1 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/5"
								onMouseEnter={() => setHoverVariant('top')}
								onMouseLeave={() => setHoverVariant(null)}
							>
								<button
									type="button"
									className="group inline-flex w-full items-center justify-between rounded-lg px-3 py-2"
									onClick={() => setSelectedVariant('top')}
									aria-label="Top finger"
								>
									<span className="inline-flex items-center gap-3">
										<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-white">
											<IconFolder className="h-4 w-4" />
										</span>
										<span className="font-medium">{t('landing:btn_projects')}</span>
									</span>
									<IconChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
								</button>
							</div>
							<div
								className="rounded-xl border border-gray-200/60 bg-white/70 p-1 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/5"
								onMouseEnter={() => setHoverVariant('mid')}
								onMouseLeave={() => setHoverVariant(null)}
							>
								<button
									type="button"
									className="group inline-flex w-full items-center justify-between rounded-lg px-3 py-2"
									onClick={() => setSelectedVariant('mid')}
									aria-label="Mid finger"
								>
									<span className="inline-flex items-center gap-3">
										<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-white">
											<IconUser className="h-4 w-4" />
										</span>
										<span className="font-medium">{t('landing:btn_about')}</span>
									</span>
									<IconChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
								</button>
							</div>
							<div
								className="rounded-xl border border-gray-200/60 bg-white/70 p-1 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/5"
								onMouseEnter={() => setHoverVariant('bot')}
								onMouseLeave={() => setHoverVariant(null)}
							>
								<button
									type="button"
									className="group inline-flex w-full items-center justify-between rounded-lg px-3 py-2"
									onClick={() => setSelectedVariant('bot')}
									aria-label="Bot finger"
								>
									<span className="inline-flex items-center gap-3">
										<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-white">
											<IconEnvelope className="h-4 w-4" />
										</span>
										<span className="font-medium">{t('landing:btn_contact')}</span>
									</span>
									<IconChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
								</button>
							</div>
							<a
								href="/cv.pdf"
								className="group inline-flex items-center justify-between rounded-lg border border-indigo-200 bg-indigo-600 px-4 py-3 font-medium text-white shadow-soft transition hover:shadow-lg hover:bg-indigo-700 dark:border-indigo-500/20"
								aria-label={t('landing:btn_cv')}
							>
								<span className="inline-flex items-center gap-3">
									<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/20">
										<IconArrowDownTray className="h-4 w-4" />
									</span>
									<span>{t('landing:btn_cv')}</span>
								</span>
								<IconChevronRight className="h-4 w-4 text-indigo-100 transition-transform group-hover:translate-x-0.5" />
							</a>
							<Link
								to="/lore-master"
								className="group inline-flex items-center justify-between rounded-lg border border-amber-300 bg-amber-700 px-4 py-3 font-medium text-amber-50 shadow-soft transition hover:shadow-lg hover:bg-amber-800"
								aria-label={t('landing:btn_builder')}
							>
								<span className="inline-flex items-center gap-3">
									<span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-amber-900/40">
										{/* simple rune icon */}
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
											<path d="M12 2 4 6v12l8 4 8-4V6l-8-4Zm0 2.2 5.8 2.9v9.8L12 19.8 6.2 16.9V7.1L12 4.2Z" />
										</svg>
									</span>
									<span>{t('landing:btn_builder')}</span>
								</span>
								<IconChevronRight className="h-4 w-4 text-amber-200 transition-transform group-hover:translate-x-0.5" />
							</Link>
						</nav>
					</section>
				</div>
			</div>
		</main>
	);
}


