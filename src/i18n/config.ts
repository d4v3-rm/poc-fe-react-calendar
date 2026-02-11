import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources, type AppLanguage } from './resources';

export const LANGUAGE_STORAGE_KEY = 'poc_fe_react_calendar_i18n_language';

const fallbackLanguage: AppLanguage = 'it';

export const normalizeLanguage = (language: string | undefined): AppLanguage => {
  if (language?.toLowerCase().startsWith('en')) {
    return 'en';
  }

  return 'it';
};

const detectLanguage = (): AppLanguage => {
  if (typeof window === 'undefined') {
    return fallbackLanguage;
  }

  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (stored) {
    return normalizeLanguage(stored);
  }

  return normalizeLanguage(window.navigator.language);
};

void i18n.use(initReactI18next).init({
  resources,
  lng: detectLanguage(),
  fallbackLng: fallbackLanguage,
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (language) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, normalizeLanguage(language));
  }
});

export default i18n;
