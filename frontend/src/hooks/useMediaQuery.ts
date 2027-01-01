import React from 'react';

export function useMediaQuery(query: string): boolean {
	return React.useSyncExternalStore(
		(onChange) => {
			const media = window.matchMedia(query);
			media.addEventListener('change', onChange);
			return () => media.removeEventListener('change', onChange);
		},
		() => window.matchMedia(query).matches,
	);
}
