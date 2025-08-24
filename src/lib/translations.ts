
const translations = {
  en: {
    welcome: 'Welcome',
  },
  es: {
    welcome: 'Bienvenido',
  },
  fr: {
    welcome: 'Bienvenue',
  },
  de: {
    welcome: 'Willkommen',
  },
};

export type TranslationKey = keyof typeof translations.en;

export default translations;
