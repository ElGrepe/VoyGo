
/**
 * @fileoverview Mock API service for fetching travel-related data.
 * In a real application, these functions would make API calls to external services.
 */

import { format } from 'date-fns';

export interface HotelSuggestion {
    name: string;
    price: string;
    type: string;
}

// Mock function to get flight suggestions
export async function getFlightSuggestions(origin: string, destination: string, travelDate: string): Promise<any[]> {
    console.log(`Fetching flights from ${origin} to ${destination} on ${travelDate}`);
    
    const rapidApiKey = process.env.SKY_SCRAPPER_RAPIDAPI_KEY;
    const rapidApiHost = 'sky-scrapper.p.rapidapi.com';

    if (!rapidApiKey || !rapidApiHost) {
        console.warn('Sky Scrapper API key or host not found. Returning mock flight data.');
        return getMockFlightSuggestions();
    }
    
    const destinationCode = getAirportCode(destination.split(',')[0].trim());
    const originCode = getAirportCode(origin.split(',')[0].trim());
    
    if (!originCode || !destinationCode) {
        console.warn('Could not find airport code for origin or destination. Returning mock data.');
        return getMockFlightSuggestions();
    }

    const formattedDate = format(new Date(travelDate), 'yyyy-MM-dd');

    const url = `https://${rapidApiHost}/api/v1/flights/searchFlight?origin=${originCode}&destination=${destinationCode}&date=${formattedDate}&currency=USD`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': rapidApiKey,
            'x-rapidapi-host': rapidApiHost
        }
    };

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Failed to fetch flight suggestions:', response.status, errorText);
            throw new Error(`API Error: ${errorText}`);
        }
        const result = await response.json();
        
        // The API returns an object with a 'data' property which is an array of flights
        if (result && result.data && Array.isArray(result.data)) {
             // Limit to 5 results for clarity
            return result.data.slice(0, 5).map((flight: any) => {
                const price = flight.price ? `$${flight.price}` : 'N/A';
                // Find the itinerary details, assuming there's at least one leg.
                const firstLeg = flight.itineraries?.[0]?.legs?.[0];
                const airline = firstLeg?.carriers?.marketing?.[0]?.name || 'Unknown Airline';
                const stops = firstLeg?.stop_count > 0 ? `${firstLeg.stop_count} stop(s)` : 'Direct flight';

                return {
                    airline: airline,
                    price: price,
                    details: stops
                };
            });
        }
        // If the structure is not as expected, return an empty array.
        console.warn('Flight API response format is not as expected.');
        return [];

    } catch (error) {
        console.error('An error occurred while fetching flight suggestions:', error);
        // In case of any error during the fetch, re-throw it so the action can handle it.
        throw error;
    }
}

function getMockFlightSuggestions() {
  return [
    { airline: 'VoyAI Air', price: '$500', details: 'Direct flight, 8h 30m' },
    { airline: 'Genkit Airlines', price: '$450', details: '1 stop, 10h 15m' },
    { airline: 'Firebase Flights', price: '$550', details: 'Direct flight, 8h 15m (Premium)' },
  ];
}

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
    return codes[city] || city; // Default to the city name itself if not found (for codes like 'LAX')
}


// Function to get hotel suggestions. It currently returns mock data.
export async function getHotelSuggestions(destination: string, currency: string): Promise<{ hotels?: HotelSuggestion[], error?: string }> {
  try {
    const hotels = getMockHotelSuggestions(destination, currency);
    return { hotels };
  } catch (error: any) {
    console.error('An error occurred while fetching hotel suggestions:', error);
    return { error: `An unexpected error occurred while fetching hotel suggestions. Details: ${error.message}` };
  }
}

// Mock function for hotel suggestions as a fallback, now with dynamic names and currency
function getMockHotelSuggestions(destination: string, currency: string): HotelSuggestion[] {
  const city = destination.split(',')[0].trim();
  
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
    { name: `The ${city} Grand Hotel`, price: `${getPrice(150)}/night`, type: 'Hotel' },
    { name: `${city} Central B&B`, price: `${getPrice(90)}/night`, type: 'Airbnb' },
    { name: `The ${city} Wanderer Hostel`, price: `${getPrice(40)}/night`, type: 'Hostel' },
  ];
}


// Mock function to get car rental suggestions
export async function getCarRentalSuggestions(destination: string, budget: string) {
  console.log(`Fetching car rentals for ${destination} with budget ${budget}`);
  // In a real app, you would call an API like Expedia here.
  // For now, return mock data.
  return [
    { company: 'AutoBots Car Rentals', price: '$50/day', type: 'Sedan' },
    { company: 'Matrix Motors', price: '$75/day', type: 'SUV' },
  ];
}
