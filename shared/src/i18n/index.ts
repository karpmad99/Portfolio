import plCommon from '../../locales/pl/common.json';
import enCommon from '../../locales/en/common.json';
import plLanding from '../../locales/pl/landing.json';
import enLanding from '../../locales/en/landing.json';
import plBuilder from '../../locales/pl/builder.json';
import enBuilder from '../../locales/en/builder.json';

type LanguageCode = 'pl' | 'en';

type TranslationNamespace = 'common' | 'landing' | 'builder';

type TranslationData = {
	common: Record<string, string>;
	landing: Record<string, string>;
	builder: Record<string, string>;
};

const translationsByLanguage: Record<LanguageCode, TranslationData> = {
	pl: { common: plCommon, landing: plLanding, builder: plBuilder },
	en: { common: enCommon, landing: enLanding, builder: enBuilder }
};

let currentLanguage: LanguageCode = 'pl';

export function setLanguage(language: LanguageCode): void {
	currentLanguage = language;
}

export function getLanguage(): LanguageCode {
	return currentLanguage;
}

function getFromNamespace(namespace: TranslationNamespace, key: string): string | undefined {
	const bundle = translationsByLanguage[currentLanguage][namespace];
	return bundle[key];
}

/**
 * Translates a key in the form "namespace:key" (e.g., "common:title").
 * If no namespace is provided, "common" is assumed.
 */
export function t(key: string): string {
	const [maybeNs, maybeKey] = key.includes(':') ? (key.split(':', 2) as [TranslationNamespace, string]) : ['common', key as string];
	const value = getFromNamespace(maybeNs as TranslationNamespace, maybeKey);
	return value ?? key;
}


