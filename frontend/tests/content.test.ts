import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../src/data/projects';
import { QUESTS } from '../src/data/quests';
import en from '../../shared/locales/en/landing.json';
import pl from '../../shared/locales/pl/landing.json';

const complete = (text: { pl: string; en: string }) => text.pl.trim() !== '' && text.en.trim() !== '';

describe('treść w obu językach', () => {
	it('każdy projekt ma nazwę, opis i status po polsku i po angielsku', () => {
		for (const project of PROJECTS) {
			expect([project.name, project.description, project.status].every(complete), project.name.pl).toBe(true);
		}
	});

	it('każdy wpis w dzienniku ma komplet tekstów', () => {
		for (const quest of QUESTS) {
			expect([quest.summary, ...quest.notes].every(complete), quest.id).toBe(true);
		}
	});

	it('oba słowniki mają te same klucze', () => {
		expect(Object.keys(en).sort()).toEqual(Object.keys(pl).sort());
	});
});
