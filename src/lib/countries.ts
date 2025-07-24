export interface Country {
    name: string;
    code: string;
    cities: string[];
}

export const countries: Country[] = [
    { name: 'United States', code: 'US', cities: ['New York', 'Los Angeles', 'Chicago', 'Miami'] },
    { name: 'France', code: 'FR', cities: ['Paris', 'Marseille', 'Lyon', 'Nice'] },
    { name: 'Spain', code: 'ES', cities: ['Madrid', 'Barcelona', 'Seville', 'Valencia'] },
    { name: 'Japan', code: 'JP', cities: ['Tokyo', 'Kyoto', 'Osaka', 'Sapporo'] },
    { name: 'Germany', code: 'DE', cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'] },
    { name: 'Mexico', code: 'MX', cities: ['Mexico City', 'Cancun', 'Guadalajara', 'Tijuana'] },
];
