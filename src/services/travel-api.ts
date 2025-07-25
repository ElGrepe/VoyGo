
/**
 * @fileoverview Mock API service for fetching travel-related data.
 * In a real application, these functions would make API calls to external services.
 */

// A simple helper to get IATA codes for demo purposes.
function getAirportCode(city: string): string {
    const codes: { [key: string]: string } = {
        'New York': 'JFK',
        'Los Angeles': 'LAX',
        'Chicago': 'ORD',
        'Miami': 'MIA',
        'Paris': 'CDG',
        'Marseille': 'MRS',
        'Lyon': 'LYS',
        'Nice': 'NCE',
        'Madrid': 'MAD',
        'Barcelona': 'BCN',
        'Seville': 'SVQ',
        'Valencia': 'VLC',
        'Tokyo': 'HND',
        'Kyoto': 'KIX', // Kansai International Airport for Kyoto
        'Osaka': 'KIX',
        'Sapporo': 'CTS',
        'Berlin': 'BER',
        'Munich': 'MUC',
        'Hamburg': 'HAM',
        'Frankfurt': 'FRA',
        'Mexico City': 'MEX',
        'Cancun': 'CUN',
        'Guadalajara': 'GDL',
        'Tijuana': 'TIJ',
    };
    return codes[city] || city; // Default to the city name itself if not found
}


export interface HotelSuggestion {
    name: string;
    price: string;
    type: string;
}

// Mock function to get flight suggestions
export async function getFlightSuggestions(destination: string): Promise<any[]> {
    console.log(`Returning mock flights for LAX to ${destination}`);
    return getMockFlightSuggestions();
}

function getMockFlightSuggestions() {
  return [
    { airline: 'VoyAI Air', price: '$500', details: 'Direct flight, 8h 30m' },
    { airline: 'Genkit Airlines', price: '$450', details: '1 stop, 10h 15m' },
    { airline: 'Firebase Flights', price: '$550', details: 'Direct flight, 8h 15m (Premium)' },
  ];
}


// Function to get hotel suggestions. It currently returns mock data.
export async function getHotelSuggestions(destination: string, currency: string): Promise<HotelSuggestion[]> {
  const city = destination.split(',')[0].trim();
  const hotels = getMockHotelSuggestions(city, currency);
  return hotels;
}

// Mock function for hotel suggestions as a fallback, now with dynamic names and currency
function getMockHotelSuggestions(city: string, currency: string): HotelSuggestion[] {
  const getPrice = (base: number) => {
    switch (currency) {
        case 'USD': return `$${base}`;
        case 'EUR': return `€${Math.round(base * 0.92)}`;
        case 'MXN': return `$${Math.round(base * 17)}`;
        case 'JPY': return `¥${Math.round(base * 155)}`;
        default: return `$${base}`;
    }
  }
  
  return [
    { name: `The ${city} Grand Hotel`, price: `${getPrice(250)}/night`, type: 'Hotel' },
    { name: `Eiffel View B&B`, price: `${getPrice(120)}/night`, type: 'B&B' },
    { name: `Riverwalk Hostel ${city}`, price: `${getPrice(45)}/night`, type: 'Hostel' },
  ];
}


// Mock function to get car rental suggestions
export async function getCarRentalSuggestions(destination: string, budget: string) {
  console.log(`Fetching car rentals for ${destination} with budget ${budget}`);
  return [
    { company: 'AutoBots Car Rentals', price: '$50/day', type: 'Sedan' },
    { company: 'Matrix Motors', price: '$75/day', type: 'SUV' },
  ];
}
