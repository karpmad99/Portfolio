import React from 'react';
import { t } from '@shared/i18n';


type StepKey = 1 | 2 | 3 | 4 | 5 | 6;

const SKILL_KEYS = ['React', 'Node.js', 'TypeScript', 'Service/Help Desk', 'Excel', 'AI'] as const;
type SkillKey = typeof SKILL_KEYS[number];

const CLASS_KEYS = ['Fullstack Developer', 'LORE master', 'Help/Service Desk', 'Prace biurowe', 'Moderator treści'] as const;
type ClassKey = typeof CLASS_KEYS[number];

// Harder retro dark fantasy sfx (low saws + noise thud/clang)
let sharedAudioCtx: AudioContext | null = null;
function getAudioCtx(): AudioContext {
	if (!sharedAudioCtx) {
		sharedAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
	}
	return sharedAudioCtx;
}
function playDarkSfx(kind: 'nav' | 'select' | 'toggle' | 'confirm' = 'select') {
	try {
		const ctx = getAudioCtx();
		const now = ctx.currentTime;

		// Main gain with quick envelope
		const master = ctx.createGain();
		master.gain.setValueAtTime(0.0001, now);
		master.gain.exponentialRampToValueAtTime(0.18, now + 0.01);
		master.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'confirm' ? 0.35 : 0.22));

		// Gentle lowpass to remove harshness
		const lp = ctx.createBiquadFilter();
		lp.type = 'lowpass';
		lp.frequency.value = kind === 'confirm' ? 1600 : 1200;
		lp.Q.value = 0.7;

		master.connect(lp);
		lp.connect(ctx.destination);

		// Layer 1: detuned low saws (thud/clang)
		const freqs =
			kind === 'confirm' ? [170, 163] :
			kind === 'nav' ? [150, 145] :
			kind === 'toggle' ? [190, 184] : [210, 202];
		freqs.forEach((f, i) => {
			const osc = ctx.createOscillator();
			osc.type = 'sawtooth';
			const g = ctx.createGain();
			g.gain.setValueAtTime(0.0001, now);
			g.gain.exponentialRampToValueAtTime(0.12 / (i + 1), now + 0.01);
			g.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'confirm' ? 0.34 : 0.18));

			osc.frequency.setValueAtTime(f, now);
			if (kind === 'confirm') {
				osc.frequency.exponentialRampToValueAtTime(f * 0.8, now + 0.15);
			}

			osc.connect(g);
			g.connect(master);
			osc.start(now);
			osc.stop(now + 0.36);
		});

		// Layer 2: short noise burst for percussive hardness
		const bufferSize = 0.12 * ctx.sampleRate;
		const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
		const data = noiseBuffer.getChannelData(0);
		for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize); // quick decay
		const noise = ctx.createBufferSource();
		noise.buffer = noiseBuffer;

		const bp = ctx.createBiquadFilter();
		bp.type = 'bandpass';
		bp.frequency.value = kind === 'select' ? 1200 : 900;
		bp.Q.value = 1.2;

		const ng = ctx.createGain();
		ng.gain.setValueAtTime(0.14, now);
		ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

		noise.connect(bp);
		bp.connect(ng);
		ng.connect(master);
		noise.start(now);
		noise.stop(now + 0.18);
	} catch {
		// ignore
	}
}

const AVATAR_FILES = [
	'/images/avatars/avatar1.png',
	'/images/avatars/avatar2.png',
	'/images/avatars/avatar3.png',
	'/images/avatars/avatar4.png',
	'/images/avatars/avatar5.png'
] as const;

function AvatarImage({ src }: { src: string }) {
	const [current, setCurrent] = React.useState<string>(src);
	return (
		<img
			src={current}
			alt=""
			className="h-full w-full object-cover"
			loading="lazy"
			onError={() => {
				// Fallback to /public prefix if direct /images path is not found
				if (!current.startsWith('/public')) {
					setCurrent(`/public${src}`);
				}
			}}
		/>
	);
}

function PortraitCell({ src, selected, onSelect }: { src: string; selected: boolean; onSelect: () => void }) {
	return (
		<button
			type="button"
			onClick={() => {
				playDarkSfx('select');
				onSelect();
			}}
			className={`relative aspect-square w-full  border-2 ${selected ? 'border-amber-600 shadow-[0_0_0_4px_rgba(217,119,6,0.25)]' : 'border-amber-900/30'} overflow-hidden transition`}
			aria-pressed={selected}
		>
			<AvatarImage src={src} />
			{selected && <div className="absolute inset-0 ring-4 ring-amber-400/40 pointer-events-none" />}
		</button>
	);
}

export function LoreMaster() {
	const [step, setStep] = React.useState<StepKey>(1);

	const defaultName = t('builder:default_name');
	const [name] = React.useState<string>(defaultName);
	const [gender] = React.useState<'male' | 'female'>('male');
	const [portraitIdx, setPortraitIdx] = React.useState<number>(0);
	const [skills, setSkills] = React.useState<Set<SkillKey>>(new Set());
	const [classes, setClasses] = React.useState<Set<ClassKey>>(new Set(['Fullstack Developer']));

	const [detail, setDetail] = React.useState<{ type: 'skill' | 'class'; key: string } | null>(null);
	const selectedAvatarSrc = AVATAR_FILES[portraitIdx] ?? AVATAR_FILES[0];

	const canGoNext =
		(step === 1 && !!name) ||
		(step === 2 && gender === 'male') ||
		(step === 3 && portraitIdx >= 0) ||
		(step === 4 && classes.size > 0) ||
		(step === 5 && skills.size > 0);

	function goNext() {
		if (step < 5) {
			playDarkSfx('nav');
			setStep((s: StepKey) => ((s + 1) as StepKey));
		} else {
			playDarkSfx('confirm');
			setStep(6);
		}
	}
	function goBack() {
		if (step > 1 && step <= 6) {
			playDarkSfx('nav');
			setStep((s: StepKey) => ((s - 1) as StepKey));
		}
	}

	function toggleSkill(sk: SkillKey) {
		setSkills((prev) => {
			const next = new Set(prev);
			if (next.has(sk)) next.delete(sk);
			else next.add(sk);
			return next;
		});
		setDetail({ type: 'skill', key: sk });
		playDarkSfx('toggle');
	}
	function toggleClass(cl: ClassKey) {
		setClasses((prev) => {
			const next = new Set(prev);
			if (next.has(cl)) next.delete(cl);
			else next.add(cl);
			return next;
		});
		setDetail({ type: 'class', key: cl });
		playDarkSfx('toggle');
	}



	const detailTitle =
		detail?.type === 'skill'
			? (detail.key as string)
			: detail?.type === 'class'
			? (detail.key as string)
			: t('builder:detail_empty_title');
	const detailText =
		detail?.type === 'skill'
			? t(`builder:skill_${(detail.key as string).replace(/[ ./]/g, '_')}`)
			: detail?.type === 'class'
			? t(`builder:class_${(detail.key as string).replace(/[ ()]/g, '_').replace(/\./g, '')}`)
			: t('builder:detail_empty_text');

	return (
		<main className="mt-8">
			<div className="df-window">
				<div className="border border-neutral-800 bg-neutral-950/60 shadow-soft">
					<div className="grid grid-cols-1 gap-0 lg:grid-cols-3">
				<section className="lg:col-span-2 p-6 lg:p-8 text-neutral-200">
					{/* Tabs */}
					<ol className="mb-6 flex flex-wrap items-center gap-2 font-cinzel text-sm">
						{[
							{ id: 1, label: t('builder:tab_name') },
							{ id: 2, label: t('builder:tab_gender') },
							{ id: 3, label: t('builder:tab_portrait') },
							{ id: 4, label: t('builder:tab_classes') },
							{ id: 5, label: t('builder:tab_skills') }
						].map((tab) => {
							const unlocked = tab.id <= step || step === 6;
							return (
								<li key={tab.id}>
									<button
										type="button"
										onClick={() => unlocked && setStep(tab.id as StepKey)}
										className={`mr-2 inline-flex items-center gap-2 border px-3 py-1 transition ${
											unlocked
												? 'border-amber-700/60 bg-amber-900/30 text-amber-100 hover:bg-amber-900/40'
												: 'border-neutral-700 bg-neutral-800/40 text-neutral-400 opacity-70 cursor-not-allowed'
										}`}
									>
										<span className="inline-flex h-5 w-5 items-center justify-center bg-amber-800 text-amber-100 text-[10px]">
											{tab.id}
										</span>
										<span>{tab.label}</span>
									</button>
								</li>
							);
						})}
					</ol>

					{/* Panels */}
					<div className="border border-neutral-800 bg-neutral-900/70 p-4 shadow-inner">
						{step === 1 && (
							<div className="space-y-4">
								<h3 className="font-cinzel text-xl text-amber-100">{t('builder:name')}</h3>
								<div className="relative max-w-md">
									<input
										disabled
										value={name}
										aria-label={t('builder:name')}
										className="w-full cursor-not-allowed border border-neutral-700 bg-neutral-900 p-3 font-cinzel text-neutral-200 shadow-inner outline-none"
									/>
									<div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-neutral-700/60 [clip-path:polygon(4%_0,96%_0,100%_20%,100%_80%,96%_100%,4%_100%,0_80%,0_20%)]" />
								</div>
							</div>
						)}

						{step === 2 && (
							<div className="space-y-4">
								<h3 className="font-cinzel text-xl text-amber-100">{t('builder:gender')}</h3>
								<div className="flex items-center gap-3">
									<button
										type="button"
										onClick={() => playDarkSfx('toggle')}
										className="border border-amber-700/60 bg-amber-800/80 px-3 py-2 font-medieval text-amber-100 hover:bg-amber-800"
										aria-pressed="true"
									>
										{t('builder:gender_male')}
									</button>
									<div className="relative group">
										<button
											type="button"
											className="cursor-not-allowed border border-neutral-700 bg-neutral-800/60 px-3 py-2 font-medieval text-neutral-400"
											aria-disabled="true"
										>
											{t('builder:gender_female')} 🔒
										</button>
										<div className="pointer-events-none absolute left-full top-1/2 z-10 ml-2 w-56 -translate-y-1/2 border border-neutral-700 bg-neutral-900 p-2 text-xs text-neutral-200 opacity-0 shadow-sm transition group-hover:opacity-100">
											{t('builder:gender_locked_tooltip')}
										</div>
									</div>
								</div>
							</div>
						)}

						{step === 3 && (
							<div className="space-y-4">
								<h3 className="font-cinzel text-xl text-amber-100">{t('builder:portrait')}</h3>
								<div className="grid grid-cols-2 gap-3 md:grid-cols-5">
									{AVATAR_FILES.map((src, i) => (
										<PortraitCell key={src} src={src} selected={portraitIdx === i} onSelect={() => setPortraitIdx(i)} />
									))}
								</div>
							</div>
						)}

						{step === 5 && (
							<div className="space-y-4">
								<h3 className="font-cinzel text-xl text-amber-100">{t('builder:skills')}</h3>
								<div className="grid grid-cols-1 gap-2 md:grid-cols-2">
									{SKILL_KEYS.map((sk) => {
										const active = skills.has(sk);
										return (
											<button
												key={sk}
												type="button"
												onClick={() => toggleSkill(sk)}
												className={`flex items-center justify-between border px-3 py-2 text-left transition ${
													active
														? 'border-amber-700 bg-amber-900/40 text-amber-100'
														: 'border-neutral-700 bg-neutral-900/60 text-neutral-200 hover:bg-neutral-800/60'
												}`}
											>
												<span className="font-medieval">{sk}</span>
												<span className={`ml-2 inline-block h-2 w-2 ${active ? 'bg-emerald-500' : 'bg-neutral-600'}`} />
											</button>
										);
									})}
								</div>
								<p className="text-xs text-neutral-300/80">{t('builder:skills_hint')}</p>
							</div>
						)}

						{step === 4 && (
							<div className="space-y-4">
								<h3 className="font-cinzel text-xl text-amber-100">{t('builder:classes')}</h3>
								<div className="grid grid-cols-1 gap-2 md:grid-cols-2">
									{CLASS_KEYS.map((cl) => {
										const active = classes.has(cl);
										return (
											<button
												key={cl}
												type="button"
												onClick={() => toggleClass(cl)}
												className={`flex items-center justify-between border px-3 py-2 text-left transition ${
													active
														? 'border-amber-700 bg-amber-900/40 text-amber-100'
														: 'border-neutral-700 bg-neutral-900/60 text-neutral-200 hover:bg-neutral-800/60'
												}`}
											>
												<span className="font-medieval">{cl}</span>
												<span className={`ml-2 inline-block h-2 w-2 ${active ? 'bg-emerald-500' : 'bg-neutral-600'}`} />
											</button>
										);
									})}
								</div>
								<p className="text-xs text-neutral-300/80">{t('builder:classes_hint')}</p>
							</div>
						)}

						{step === 6 && (
							<div className="space-y-4">
								<h3 className="font-cinzel text-xl text-amber-100">{t('builder:summary')}</h3>
								<div className="grid gap-2 text-neutral-200">
									<div className="relative h-16 w-16 overflow-hidden  border border-neutral-700 ring-2 ring-amber-700/40">
										<AvatarImage src={selectedAvatarSrc} />
									</div>
									<div>
										<strong className="font-cinzel">{t('builder:name')}:</strong> {name}
									</div>
									<div>
										<strong className="font-cinzel">{t('builder:gender')}:</strong> {t('builder:gender_male')}
									</div>
									<div>
										<strong className="font-cinzel">{t('builder:skills')}:</strong> {Array.from(skills).join(', ') || '-'}
									</div>
									<div>
										<strong className="font-cinzel">{t('builder:classes')}:</strong> {Array.from(classes).join(', ') || '-'}
									</div>
								</div>

							</div>
						)}
					</div>

					{/* Controls */}
					<div className="mt-4 flex items-center justify-between">
						<button
							type="button"
							onClick={goBack}
							disabled={step === 1}
							className=" border border-neutral-700 bg-neutral-800 px-4 py-2 font-medieval text-neutral-200 disabled:opacity-50"
						>
							{t('builder:back')}
						</button>
						<button
							type="button"
							onClick={goNext}
							disabled={!canGoNext}
							className=" border border-amber-700/70 bg-amber-800 px-6 py-2 font-medieval text-amber-50 disabled:opacity-50"
						>
							{step < 5 ? t('builder:next') : step === 5 ? t('builder:finish') : t('builder:done')}
						</button>
					</div>
				</section>

				<aside className="border-l border-neutral-800 bg-neutral-900/60 p-6 text-neutral-200">
					{(step === 4 || step === 5) ? (
						<>
							<h4 className="mb-2 font-cinzel text-lg text-amber-100">{detailTitle}</h4>
							<p className="text-sm text-neutral-300">{detailText}</p>
						</>
					) : null}
				</aside>
					</div>
				</div>
			</div>
		</main>
	);
}


