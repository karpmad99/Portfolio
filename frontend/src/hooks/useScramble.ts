import React from 'react';

const GLYPHS = '<>/{}[]=+*#01';

/** Po uruchomieniu tekst „dekoduje się” litera po literze. */
export function useScramble(text: string, active: boolean): string {
	const [output, setOutput] = React.useState(text);

	React.useEffect(() => {
		setOutput(text);
		if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let revealed = 0;
		const timer = window.setInterval(() => {
			revealed += 0.5;
			const scrambled = [...text].map((char, index) =>
				index < revealed || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
			);
			setOutput(scrambled.join(''));
			if (revealed >= text.length) window.clearInterval(timer);
		}, 30);
		return () => window.clearInterval(timer);
	}, [text, active]);

	return output;
}
