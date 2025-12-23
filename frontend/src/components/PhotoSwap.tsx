import React from 'react';

type PhotoSwapProps = {
	src: string;
	alt: string;
	className?: string;
	durationMs?: number;
	fallbackSrc?: string;
	imgClassName?: string;
};

const SVG_PLACEHOLDER =
	"data:image/svg+xml;utf8," +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="288" height="384">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#E5E7EB" offset="0%"/>
      <stop stop-color="#F3F4F6" offset="100%"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g fill="#9CA3AF" font-family="Arial, Helvetica, sans-serif" font-size="16">
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle">Brak obrazu</text>
  </g>
</svg>`
	);

export function PhotoSwap({
	src,
	alt,
	className,
	durationMs = 250,
	fallbackSrc = '/images/no-finger.png',
	imgClassName
}: PhotoSwapProps) {
	const [displaySrc, setDisplaySrc] = React.useState(src);
	const [triedFallback, setTriedFallback] = React.useState(false);
	const [triedSvg, setTriedSvg] = React.useState(false);

	React.useEffect(() => {
		setDisplaySrc(src);
	}, [src]);

	const handleBaseError = () => {
		if (!triedFallback && displaySrc !== fallbackSrc) {
			setTriedFallback(true);
			setDisplaySrc(fallbackSrc);
			return;
		}
		if (!triedSvg && displaySrc !== SVG_PLACEHOLDER) {
			setTriedSvg(true);
			setDisplaySrc(SVG_PLACEHOLDER);
		}
	};

	return (
		<div className={`relative w-72 h-96 ${className ?? ''}`}>
			<img
				key={displaySrc}
				src={displaySrc}
				alt={alt}
				loading="eager"
				decoding="async"
				fetchPriority="high"
				className={imgClassName ?? 'absolute inset-0 z-10 h-full w-full rounded-2xl border border-gray-200 object-cover shadow-xl'}
				onError={handleBaseError}
			/>
		</div>
	);
}


