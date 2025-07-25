
/**
 * @fileoverview Mock API service for fetching travel-related data.
 * In a real application, these functions would make API calls to external services.
 */

export interface HotelSuggestion {
    name: string;
    price: string;
    type: string;
}

// Mock function to get flight suggestions
export async function getFlightSuggestions(destination: string, travelDates: string, budget: string) {
  console.log(`Fetching flights for ${destination} on ${travelDates} with budget ${budget}`);
  // In a real app, you would call an API like Skyscanner here.
  // For now, return mock data.
  return [
    { airline: 'VoyAI Air', price: '$500', details: 'Direct flight, 8h 30m' },
    { airline: 'Genkit Airlines', price: '$450', details: '1 stop, 10h 15m' },
    { airline: 'Firebase Flights', price: '$550', details: 'Direct flight, 8h 15m (Premium)' },
  ];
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
