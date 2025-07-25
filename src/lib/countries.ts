
export interface Country {
    name: string;
    code: string;
    cities: string[];
    description: string;
    image: string;
    continent: string;
    language: string;
    currency: string;
}

export const countries: Country[] = [
    { 
        name: 'United States', 
        code: 'US', 
        cities: ['New York', 'Los Angeles', 'Chicago', 'Miami'],
        description: 'A vast country of 50 states, covering diverse landscapes from tropical beaches to alpine peaks. Known for its influential culture, iconic landmarks, and vibrant cities.',
        image: 'https://placehold.co/600x400.png',
        continent: 'North America',
        language: 'English',
        currency: 'USD'
    },
    { 
        name: 'France', 
        code: 'FR', 
        cities: ['Paris', 'Marseille', 'Lyon', 'Nice'],
        description: 'Home to medieval cities, alpine villages and Mediterranean beaches. Paris, its capital, is famed for its fashion houses, classical art museums and the Eiffel Tower.',
        image: 'https://placehold.co/600x400.png',
        continent: 'Europe',
        language: 'French',
        currency: 'EUR'
    },
    { 
        name: 'Spain', 
        code: 'ES', 
        cities: ['Madrid', 'Barcelona', 'Seville', 'Valencia'],
        description: 'A country on Europe’s Iberian Peninsula, includes 17 autonomous regions with diverse geography and cultures. The capital Madrid is home to the Royal Palace and Prado museum.',
        image: 'https://placehold.co/600x400.png',
        continent: 'Europe',
        language: 'Spanish',
        currency: 'EUR'
    },
    { 
        name: 'Japan', 
        code: 'JP', 
        cities: ['Tokyo', 'Kyoto', 'Osaka', 'Sapporo'],
        description: 'An island country in East Asia, it has dense cities, imperial palaces, mountainous national parks and thousands of shrines and temples. The Shinkansen bullet train connects the main islands.',
        image: 'https://placehold.co/600x400.png',
        continent: 'Asia',
        language: 'Japanese',
        currency: 'JPY'
    },
    { 
        name: 'Germany', 
        code: 'DE', 
        cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'],
        description: 'A Western European country with a landscape of forests, rivers, mountain ranges and North Sea beaches. It has over 2 millennia of history. Berlin is home to art and nightlife scenes.',
        image: 'https://placehold.co/600x400.png',
        continent: 'Europe',
        language: 'German',
        currency: 'EUR'
    },
    { 
        name: 'Mexico', 
        code: 'MX', 
        cities: ['Mexico City', 'Cancun', 'Guadalajara', 'Tijuana'],
        description: 'A country between the U.S. and Central America, known for its Pacific and Gulf of Mexico beaches and its diverse landscape of mountains, deserts and jungles. Ancient ruins dot the country.',
        image: 'https://placehold.co/600x400.png',
        continent: 'North America',
        language: 'Spanish',
        currency: 'MXN'
    },
];
