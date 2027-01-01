import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Nowa podstrona zaczyna się od góry. Przy „wstecz” zostaje pozycja przywrócona przez przeglądarkę. */
export function useScrollToTop() {
	const { pathname } = useLocation();
	const navigation = useNavigationType();

	useLayoutEffect(() => {
		if (navigation !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
	}, [pathname, navigation]);
}
