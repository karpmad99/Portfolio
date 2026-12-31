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
