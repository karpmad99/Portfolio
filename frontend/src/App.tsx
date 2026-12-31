import React from 'react';
import { WindowLayout } from './layout/WindowLayout.styled';
import { getLanguage, setLanguage, t } from '@shared/i18n';
import { Routes, Route, Link } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { LoreMaster } from './pages/LoreMaster';
import { Projects } from './pages/Projects';
import { About } from './pages/About';

export function App() {
	// Stan w React wymusza ponowne renderowanie po zmianie języka.
	const [language, setLanguageState] = React.useState(getLanguage());

	const changeLanguage = (next: 'pl' | 'en') => {
		setLanguage(next);
		setLanguageState(next);
	};

	return (
		<WindowLayout>
			<header className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-white/10">
				<h1 className="text-2xl font-bold tracking-tight">
					<Link
						to="/"
						className="bg-gradient-to-r from-brand-600 to-fuchsia-600 bg-clip-text text-transparent focus:outline-none"
						aria-label={t('common:title')}
					>
						{t('common:title')}
					</Link>
				</h1>
				<div className="flex items-center gap-2">
					<label className="text-sm text-gray-600">{t('common:language')}</label>
					<select
						className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm dark:bg-neutral-800 dark:border-white/10"
						value={language}
						onChange={(e) => changeLanguage(e.target.value as 'pl' | 'en')}
						aria-label={t('common:language')}
					>
						<option value="pl">PL</option>
						<option value="en">EN</option>
					</select>
					<button
						type="button"
						aria-label="Toggle dark mode"
						className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-50 dark:bg-neutral-800 dark:text-neutral-200 dark:border-white/10"
						onClick={() => {
							const el = document.documentElement;
							el.classList.toggle('dark');
						}}
					>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
							<path d="M21.752 15.002A9.718 9.718 0 0 1 12 21.75c-5.385 0-9.75-4.365-9.75-9.75 0-4.136 2.652-7.654 6.36-9.03a.75.75 0 0 1 .967.967A8.25 8.25 0 0 0 20.25 12a8.22 8.22 0 0 0 1.502 4.425z" />
						</svg>
					</button>
				</div>
			</header>

			<Routes>
				<Route path="/" element={<Landing />} />
				<Route path="/lore-master" element={<LoreMaster />} />
				<Route path="/projects" element={<Projects />} />
				<Route path="/about" element={<About />} />
			</Routes>
		</WindowLayout>
	);
}

