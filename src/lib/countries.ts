
import { TranslationKey } from "./translations";

export interface Country {
    nameKey: TranslationKey;
    code: string;
    cities: TranslationKey[];
    descriptionKey: TranslationKey;
    image: string;
    continentKey: TranslationKey;
    languageKey: TranslationKey;
    currency: string;
}

export const countries: Country[] = [
    { 
        nameKey: 'country_us', 
        code: 'US', 
        cities: ['city_ny', 'city_la', 'city_chicago', 'city_miami'],
        descriptionKey: 'country_us_desc',
        image: 'https://placehold.co/600x400.png',
        continentKey: 'continent_na',
        languageKey: 'language_en',
        currency: 'USD'
    },
    { 
        nameKey: 'country_france', 
        code: 'FR', 
        cities: ['city_paris', 'city_marseille', 'city_lyon', 'city_nice'],
        descriptionKey: 'country_france_desc',
        image: 'https://placehold.co/600x400.png',
        continentKey: 'continent_eu',
        languageKey: 'language_fr',
        currency: 'EUR'
    },
    { 
        nameKey: 'country_spain', 
        code: 'ES', 
        cities: ['city_madrid', 'city_barcelona', 'city_seville', 'city_valencia'],
        descriptionKey: 'country_spain_desc',
        image: 'https://placehold.co/600x400.png',
        continentKey: 'continent_eu',
        languageKey: 'language_es',
        currency: 'EUR'
    },
    { 
        nameKey: 'country_japan', 
        code: 'JP', 
        cities: ['city_tokyo', 'city_kyoto', 'city_osaka', 'city_sapporo'],
        descriptionKey: 'country_japan_desc',
        image: 'https://placehold.co/600x400.png',
        continentKey: 'continent_as',
        languageKey: 'language_jp',
        currency: 'JPY'
    },
    { 
        nameKey: 'country_germany', 
        code: 'DE', 
        cities: ['city_berlin', 'city_munich', 'city_hamburg', 'city_frankfurt'],
        descriptionKey: 'country_germany_desc',
        image: 'https://placehold.co/600x400.png',
        continentKey: 'continent_eu',
        languageKey: 'language_de',
        currency: 'EUR'
    },
    { 
        nameKey: 'country_mexico', 
        code: 'MX', 
        cities: ['city_mexico_city', 'city_cancun', 'city_guadalajara', 'city_tijuana'],
        descriptionKey: 'country_mexico_desc',
        image: 'https://placehold.co/600x400.png',
        continentKey: 'continent_na',
        languageKey: 'language_es',
        currency: 'MXN'
    },
];
