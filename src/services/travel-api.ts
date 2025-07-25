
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
  console.log(`Fetching hotels for ${destination} from RapidAPI`);
  
  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST;

  if (!apiKey || !apiHost) {
    console.warn("RapidAPI key or host not found in .env file. Returning mock data.");
    return [
      { name: 'The AI Palace (Mock)', price: '$150/night', type: 'Hotel' },
      { name: 'Cloud-Nest B&B (Mock)', price: '$90/night', type: 'Airbnb' },
      { name: 'The Coder\'s Hostel (Mock)', price: '$40/night', type: 'Hostel' },
    ];
  }

  // Extract the city name from the "City, Country" string
  const cityName = destination.split(',')[0].trim();

  // A real implementation would need to convert the destination to a city ID first.
  // For now, we'll use a fixed location as an example.
  const url = `https://${apiHost}/api/v1/hotels/searchHotelsByCity?city_name=${encodeURIComponent(cityName)}&currency_code=USD`;
  
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': apiKey,
      'x-rapidapi-host': apiHost
    }
  };
  
  try {
    const response = await fetch(url, options);
    const result = await response.json();

    if (result && result.data && Array.isArray(result.data.hotels)) {
      if (result.data.hotels.length === 0) {
        console.warn(`No hotels found for city: ${cityName}`);
        // Return fallback data if no hotels are found
        return [
          { name: 'The AI Palace (No Results)', price: '$150/night', type: 'Hotel' },
          { name: 'Cloud-Nest B&B (No Results)', price: '$90/night', type: 'Airbnb' },
          { name: 'The Coder\'s Hostel (No Results)', price: '$40/night', type: 'Hostel' },
        ];
      }
      return result.data.hotels.slice(0, 3).map((hotel: any) => ({
        name: hotel.hotel_name || 'Unknown Hotel',
        price: hotel.price_per_night_formatted || 'N/A',
        type: hotel.accommodation_type || 'Hotel'
      }));
    } else {
      console.warn("Unexpected response structure from RapidAPI for hotels or no hotels found:", result);
    }

  } catch (error) {
     console.error('Error fetching hotels from RapidAPI:', error);
  }

  // Fallback to mock data
  return [
    { name: 'The AI Palace (Fallback)', price: '$150/night', type: 'Hotel' },
    { name: 'Cloud-Nest B&B (Fallback)', price: '$90/night', type: 'Airbnb' },
    { name: 'The Coder\'s Hostel (Fallback)', price: '$40/night', type: 'Hostel' },
  ];
}


// Function to get car rental suggestions from RapidAPI
export async function getCarRentalSuggestions(destination: string, budget: string) {
  console.log(`Fetching car rentals for ${destination} with budget ${budget} from RapidAPI`);

  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST_CARS;

  if (!apiKey || !apiHost) {
    console.warn("RapidAPI key or host not found in .env file. Returning mock data.");
    return [
      { company: 'AutoBots Car Rentals', price: '$50/day', type: 'Sedan' },
      { company: 'Matrix Motors', price: '$75/day', type: 'SUV' },
      { company: 'Speedy Devs', price: '$45/day', type: 'Compact' },
    ];
  }

  // A real implementation would need to convert the destination to lat/long first.
  // For now, we'll use a fixed location as an example.
  const url = `https://${apiHost}/api/v1/cars/searchCarRentals?pick_up_latitude=40.639&pick_up_longitude=-73.779&drop_off_latitude=40.639&drop_off_longitude=-73.779&pick_up_time=10%3A00&drop_off_time=10%3A00&driver_age=30&currency_code=USD`;
  
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': apiKey,
      'x-rapidapi-host': apiHost
    }
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();

    if (result && result.data && result.data.search_result) {
      // Map the response to the format our app expects
      return result.data.search_result.slice(0, 3).map((vehicle: any) => ({
        company: vehicle.car.brand || 'Unknown Company',
        price: `${vehicle.pricing.price_per_day_formatted}` || 'N/A',
        type: vehicle.car.type || 'Car'
      }));
    } else {
       console.warn("Unexpected response structure from RapidAPI:", result);
    }
  } catch (error) {
    console.error('Error fetching from RapidAPI:', error);
  }

  // Fallback to mock data in case of an error or empty response
  return [
      { company: 'AutoBots Car Rentals (Fallback)', price: '$50/day', type: 'Sedan' },
      { company: 'Matrix Motors (Fallback)', price: '$75/day', type: 'SUV' },
      { company: 'Speedy Devs (Fallback)', price: '$45/day', type: 'Compact' },
    ];
}
