import type { Localized } from './projects';

export const AI_INTRO: Localized = {
	pl: 'AI to stały element mojego warsztatu. GPT pomaga mi zamienić pomysł w szczegółową specyfikację i prompt, Claude Code realizuje zadanie w repozytorium, a o przyjęciu zmian decyduje weryfikacja.',
	en: 'AI is a regular part of my toolkit. GPT helps me turn an idea into a detailed spec and prompt, Claude Code carries out the task in the repository, and verification decides whether a change is accepted.',
};

export const AI_RULES: Localized[] = [
	{ pl: 'Kontekst w repozytorium: specyfikacja, roadmapa i zasady dla agenta w CLAUDE.md.', en: 'Context lives in the repository: spec, roadmap and agent rules in CLAUDE.md.' },
	{ pl: 'Małe etapy z jasnym kryterium ukończenia.', en: 'Small stages with a clear definition of done.' },
	{ pl: 'Weryfikacja: typy, lint, testy jednostkowe i end-to-end oraz sprawdzenie na urządzeniu.', en: 'Verification: types, lint, unit and end-to-end tests, plus checks on a real device.' },
	{ pl: 'Bezpieczeństwo: sekrety poza kodem i czatem, uprawnienia egzekwowane w bazie (RLS).', en: 'Security: secrets stay out of code and chats, permissions are enforced in the database (RLS).' },
];

export const COLONY = {
	title: { pl: 'Czego nauczył mnie serwer gry', en: 'What running a game server taught me' } as Localized,
	text: {
		pl: 'W czasie studiów dużo pracowałem nad serwerem Historia Kolonii 3 do Gothica. W czasach, gdy platforma praktycznie umierała i 40 graczy to było dużo, zapełniliśmy wszystkie 255 miejsc. Nauczyłem się tam wtedy mniej o samym kodzie, a więcej o tym, co dzieje się wokół niego:',
		en: 'During my studies I put a lot of work into Historia Kolonii 3, a Gothic server. At a time when the platform was all but dying and 40 players counted as a lot, we filled all 255 slots. Back then it taught me less about code itself and more about everything around it:',
	} as Localized,
	lessons: [
		{ pl: 'praca z bazą danych,', en: 'working with a database,' },
		{ pl: 'zarządzanie zespołem,', en: 'managing a team,' },
		{ pl: 'praca na liczbach i balansowanie ekonomii gry,', en: 'working with numbers and balancing the in-game economy,' },
		{ pl: 'reklama i przyciąganie graczy.', en: 'advertising and bringing players in.' },
	] as Localized[],
};
