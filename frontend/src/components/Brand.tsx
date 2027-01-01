import { Link } from 'react-router-dom';

/** Tytuł strony: po najechaniu litery rozżarzają się po kolei, a spod nich wysuwa się miecz. */
export function Brand({ title }: { title: string }) {
	return (
		<Link to="/" className="brand relative inline-block whitespace-nowrap pb-2 text-gold" aria-label={title}>
			<span aria-hidden="true">
				{[...title].map((letter, index) => (
					<span key={index} className="brand-letter" style={{ animationDelay: `${index * 45}ms` }}>
						{letter === ' ' ? '\u00a0' : letter}
					</span>
				))}
			</span>

			<svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="brand-sword absolute inset-x-0 -bottom-1 h-3 w-full" fill="currentColor">
				{/* rękojeść, jelec i klinga */}
				<circle cx="4" cy="6" r="3" />
				<path d="M7 5h16v2H7zM23 0h4v12h-4zM27 3.5h158L200 6l-15 2.5H27z" />
			</svg>

			{Array.from({ length: 8 }, (_, index) => (
				<i key={index} aria-hidden="true" className="brand-spark" style={{ left: `${12 + index * 11}%`, animationDelay: `${index * 110}ms` }} />
			))}
		</Link>
	);
}
