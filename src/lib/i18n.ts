const dictionaries = {
    en: () => import('@/dictionaries/en.json').then((m) => m.default),
    ru: () => import('@/dictionaries/ru.json').then((m) => m.default),
};

type Locale = keyof typeof dictionaries;

export const LOCALES = Object.keys(dictionaries) as Locale[];

export const hasLocale = (lang: string): lang is Locale => lang in dictionaries;

export const getDictionary = (locale: Locale) => dictionaries[locale]();
