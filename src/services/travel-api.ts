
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

// Function to get hotel suggestions from RapidAPI
export async function getHotelSuggestions(destination: string): Promise<HotelSuggestion[]> {
  console.log(`Fetching real hotels for ${destination}`);
  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST_HOTELS;

  if (!apiKey || !apiHost) {
    console.warn('RapidAPI key or host is not set. Returning mock hotel data.');
    return getMockHotelSuggestions();
  }

  const city = destination.split(',')[0].trim();

  try {
    // Step 1: Get the destination ID for the given city
    const searchDestUrl = `https://${apiHost}/v1/hotels/search-locations?name=${encodeURIComponent(city)}&locale=en-gb`;
    const searchDestResponse = await fetch(searchDestUrl, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost
      }
    });

    if (!searchDestResponse.ok) {
        const errorBody = await searchDestResponse.json().catch(() => ({ message: 'Could not parse error response.' }));
        throw new Error(`API call to search-locations failed with status: ${searchDestResponse.status}. Message: ${errorBody.message || 'Unknown error'}`);
    }
    
    const destData = await searchDestResponse.json();
    if (!destData || !Array.isArray(destData) || destData.length === 0 || !destData[0].dest_id) {
        console.warn(`Could not find a destination ID for ${city}. API response:`, destData);
        return []; // Return empty array if no destination found, preventing crash.
    }
    const dest_id = destData[0].dest_id;
    const dest_type = destData[0].dest_type;

    // Step 2: Search for hotels using the destination ID
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(tomorrow);
    dayAfter.setDate(dayAfter.getDate() + 1);
    
    const checkin_date = tomorrow.toISOString().split('T')[0];
    const checkout_date = dayAfter.toISOString().split('T')[0];

    const searchUrl = `https://${apiHost}/v1/hotels/search?locale=en-gb&units=metric&room_number=1&adults_number=2&checkout_date=${checkout_date}&checkin_date=${checkin_date}&filter_by_currency=USD&dest_type=${dest_type}&dest_id=${dest_id}&order_by=popularity&page_number=0&categories_filter_ids=class::2,class::4,free_cancellation::1`;

    const response = await fetch(searchUrl, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost
      }
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({ message: 'Could not parse error response.' }));
        throw new Error(`API call to hotels/search failed with status: ${response.status}. Message: ${errorBody.message || 'Unknown error'}`);
    }

    const result = await response.json();
    if (!result || !result.result || result.result.length === 0) {
        console.warn(`No hotels found for ${city}`);
        return [];
    }
    
    // Map the API response to our HotelSuggestionSchema
    return result.result.slice(0, 5).map((hotel: any) => ({
        name: hotel.hotel_name,
        price: hotel.price_breakdown?.gross_price ? `${hotel.price_breakdown.gross_price} ${hotel.price_breakdown.currency}/night` : 'Price not available',
        type: hotel.hotel_has_swimming_pool ? 'Hotel with Pool' : 'Hotel',
    }));

  } catch (error: any) {
    console.error('An error occurred while fetching hotel suggestions:', error);
    // Re-throw the error so it can be caught by the server action and reported to the user.
    throw error;
  }
}

// Mock function for hotel suggestions as a fallback
function getMockHotelSuggestions(): HotelSuggestion[] {
  return [
    { name: 'The AI Palace', price: '$150/night', type: 'Hotel' },
    { name: 'Cloud-Nest B&B', price: '$90/night', type: 'Airbnb' },
    { name: 'The Coder\'s Hostel', price: '$40/night', type: 'Hostel' },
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
