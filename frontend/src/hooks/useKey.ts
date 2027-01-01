import React from 'react';

/** Reaguje na przytrzymanie i puszczenie wybranego klawisza. */
export function useKey(key: string, onDown: () => void, onUp?: () => void): void {
	React.useEffect(() => {
		const matches = (event: KeyboardEvent) => event.key.toLowerCase() === key.toLowerCase() && !event.ctrlKey && !event.metaKey;
		const down = (event: KeyboardEvent) => {
			if (!matches(event) || event.repeat) return;
			event.preventDefault();
			onDown();
		};
		const up = (event: KeyboardEvent) => {
			if (matches(event)) onUp?.();
		};
		window.addEventListener('keydown', down);
		window.addEventListener('keyup', up);
		return () => {
			window.removeEventListener('keydown', down);
			window.removeEventListener('keyup', up);
		};
	}, [key, onDown, onUp]);
}
