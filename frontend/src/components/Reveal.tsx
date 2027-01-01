import React from 'react';

/** Wsuwa zawartość, gdy pojawi się na ekranie. */
export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
	const ref = React.useRef<HTMLDivElement>(null);
	const [visible, setVisible] = React.useState(false);

	React.useEffect(() => {
		const element = ref.current;
		if (!element) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				setVisible(true);
				observer.disconnect();
			},
			{ threshold: 0.15 },
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={ref} className={`reveal ${visible ? 'reveal-on' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
			{children}
		</div>
	);
}
