import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { setLanguage } from '@shared/i18n';
import { App } from '../src/App';

const open = (path: string) =>
	render(
		<MemoryRouter initialEntries={[path]}>
			<App />
		</MemoryRouter>,
	);

beforeEach(() => {
	setLanguage('pl');
	window.scrollTo = vi.fn();
});
afterEach(cleanup);

describe('portfolio', () => {
	it('otwiera podstronę od samej góry', () => {
		open('/about');
		vi.mocked(window.scrollTo).mockClear();

		fireEvent.click(screen.getByRole('link', { name: /Zobacz wszystkie projekty/ }));

		expect(screen.getByRole('heading', { name: 'Główne projekty' })).toBeTruthy();
		expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
	});

	it('pokazuje w dzienniku wpis wybranego zadania', () => {
		open('/bannerlord');

		fireEvent.click(screen.getByRole('button', { name: /Historia Kolonii 3/ }));

		expect(screen.getByRole('heading', { name: 'Historia Kolonii 3' })).toBeTruthy();
		expect(screen.getByText(/255 miejsc/)).toBeTruthy();
	});

	it('przewija karuzelę do następnego zdjęcia i zawija na końcu', () => {
		open('/bannerlord');
		fireEvent.click(screen.getByRole('button', { name: /Historia Kolonii 3/ }));
		const current = () => screen.getByRole('button', { current: true, name: /\/5/ }).getAttribute('aria-label');

		fireEvent.click(screen.getByRole('button', { name: 'Poprzednie zdjęcie' }));
		expect(current()).toBe('5/5');

		fireEvent.click(screen.getByRole('button', { name: 'Następne zdjęcie' }));
		expect(current()).toBe('1/5');
	});

	it('przełącza teksty na angielski', () => {
		open('/bannerlord');

		fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } });

		expect(screen.getByRole('heading', { name: 'Journal' })).toBeTruthy();
	});
});
