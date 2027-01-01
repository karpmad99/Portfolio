import React from 'react';
import { getLanguage } from '@shared/i18n';
import { ANIMS } from '../../data/gothic';
import { Panel } from '../Panel';

export function AnimList() {
	const language = getLanguage();
	const [query, setQuery] = React.useState('');
	const [favorites, setFavorites] = React.useState<string[]>([]);

	const toggle = (id: string) =>
		setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

	const visible = ANIMS.items
		.filter((item) => item[language].toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
		// Ulubione na górze, reszta w stałej kolejności.
		.sort((a, b) => Number(favorites.includes(b.en)) - Number(favorites.includes(a.en)));

	return (
		<Panel color="#8fb573" className="h-full">
			<h3 className="font-cinzel text-xl font-semibold">{ANIMS.title[language]}</h3>
			<p className="mb-4 mt-2 text-muted">{ANIMS.text[language]}</p>
			<input
				type="search"
				value={query}
				onChange={(event) => setQuery(event.target.value)}
				placeholder={ANIMS.search[language]}
				aria-label={ANIMS.search[language]}
				className="mb-3 w-full border border-line bg-transparent px-3 py-2"
			/>
			<ul className="border-t border-line">
				{visible.map((item) => {
					const active = favorites.includes(item.en);
					return (
						<li key={item.en} className="flex items-center justify-between gap-3 border-b border-line py-2">
							<span>{item[language]}</span>
							<button type="button" aria-pressed={active} aria-label={`${ANIMS.favorite[language]}: ${item[language]}`} onClick={() => toggle(item.en)} className="px-2 text-xl text-gold">
								{active ? '★' : '☆'}
							</button>
						</li>
					);
				})}
			</ul>
			{visible.length === 0 && <p className="py-2 text-muted">{ANIMS.empty[language]}</p>}
		</Panel>
	);
}
