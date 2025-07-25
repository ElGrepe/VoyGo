
/**
 * @fileoverview Mock API service for fetching travel-related data.
 * In a real application, these functions would make API calls to external services.
 */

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
export async function getHotelSuggestions(destination: string) {
  console.log(`Fetching real hotels for ${destination}`);
  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST_HOTELS;

  if (!apiKey || !apiHost) {
    console.warn('RapidAPI key or host is not set. Returning mock hotel data.');
    return getMockHotelSuggestions();
  }

  const city = destination.split(',')[0].trim();
  const url = `https://${apiHost}/v1/hotels/search?locale=en-gb&units=metric&room_number=1&adults_number=2&checkout_date=2024-09-15&checkin_date=2024-09-14&filter_by_currency=USD&dest_type=city&dest_id=-1456928&order_by=popularity&page_number=0&categories_filter_ids=class::2,class::4,free_cancellation::1&children_number=2&children_ages=5,0`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost
      }
    });

    if (!response.ok) {
        console.error(`API call failed with status: ${response.status}`);
        return getMockHotelSuggestions();
    }

    const result = await response.json();
    if (!result || !result.result || result.result.length === 0) {
        console.warn(`No hotels found for ${city}`);
        return getMockHotelSuggestions();
    }
    
    // Map the API response to our HotelSuggestionSchema
    return result.result.slice(0, 5).map((hotel: any) => ({
        name: hotel.hotel_name,
        price: hotel.price_breakdown?.gross_price ? `${hotel.price_breakdown.gross_price} ${hotel.price_breakdown.currency}/night` : 'Price not available',
        type: hotel.hotel_has_swimming_pool ? 'Hotel with Pool' : 'Hotel',
    }));

  } catch (error) {
    console.error('An error occurred while fetching hotel suggestions:', error);
    return getMockHotelSuggestions();
  }
}

// Mock function for hotel suggestions as a fallback
function getMockHotelSuggestions() {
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
