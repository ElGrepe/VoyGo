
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

export interface HotelRoom {
    type: string;
    price: string;
    description: string;
}

export interface HotelSuggestion {
    name: string;
    price: string;
    type: string;
    image: string;
    description: string;
    amenities: string[];
    rooms: HotelRoom[];
}

// Mock function to get flight suggestions
export async function getFlightSuggestions(destination: string): Promise<any[]> {
  // Try to use the API first
  const url = 'https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchPrices';
  const options = {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': process.env.SKY_SCRAPPER_API_KEY!,
      'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com'
    }
  };
  
  // This API is very unstable, so we'll just return mock data if it fails.
  try {
    const originCode = getAirportCode("Los Angeles");
    const destinationCode = getAirportCode(destination.split(',')[0].trim());
    const response = await fetch(`${url}?originCode=${originCode}&destinationCode=${destinationCode}&date=2024-12-25`, options);
    const result = await response.json();
    
    // Check if the API returned a valid, non-error response with data
    if (response.ok && result && !result.error && result.data && result.data.length > 0) {
        // The API response is complex, let's map it to our simple format
        return result.data.slice(0, 3).map((flight: any) => ({
            airline: flight.itineraries[0].legs[0].carriers.marketing[0].name,
            price: `$${flight.price.amount}`,
            details: `${flight.itineraries[0].legs.length - 1} stop(s), ${flight.itineraries[0].legs[0].durationInMinutes}m`
        }));
    } else {
       // If API fails or returns no data, return mock data
       console.log(`API for ${originCode} to ${destinationCode} failed, returning mock flights.`);
       return getMockFlightSuggestions();
    }
  } catch (error) {
    console.error('Flight API call failed, returning mock flights.', error);
    return getMockFlightSuggestions();
  }
}

function getMockFlightSuggestions() {
  return [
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
    { 
        name: `The ${city} Grand Hotel`, 
        price: `${getPrice(250)}/night`, 
        type: 'Hotel',
        image: 'https://placehold.co/600x400.png',
        description: `Experience unparalleled luxury at The ${city} Grand Hotel, located in the heart of the city. Enjoy world-class service, breathtaking views, and exquisite dining options. Perfect for both business and leisure travelers.`,
        amenities: ['Free WiFi', 'Swimming Pool', 'Fitness Center', 'Room Service', 'Spa'],
        rooms: [
            { type: 'Deluxe Queen Room', price: getPrice(250), description: 'A spacious room with a queen-sized bed, city view, and modern amenities.' },
            { type: 'Executive Suite', price: getPrice(450), description: 'Featuring a separate living area, panoramic views, and exclusive lounge access.' },
            { type: 'Family Room', price: getPrice(350), description: 'Two double beds and a play area, perfect for families.' },
        ]
    },
    { 
        name: `${city} Central B&B`, 
        price: `${getPrice(120)}/night`, 
        type: 'B&B',
        image: 'https://placehold.co/600x400.png',
        description: `A charming and cozy Bed & Breakfast offering a personal touch. Our homemade breakfast is famous among travelers. Located in a quiet neighborhood, yet close to all major attractions.`,
        amenities: ['Free WiFi', 'Free Breakfast', 'Garden', 'Pet-friendly'],
        rooms: [
            { type: 'Cozy Double Room', price: getPrice(120), description: 'A comfortable room with a double bed and garden view.' },
            { type: 'Single Room', price: getPrice(90), description: 'Perfect for the solo traveler, simple and comfortable.' },
        ]
    },
    { 
        name: `Riverwalk Hostel ${city}`, 
        price: `${getPrice(45)}/night`, 
        type: 'Hostel',
        image: 'https://placehold.co/600x400.png',
        description: `The perfect spot for backpackers and social travelers. Meet new people in our common areas and join our daily city tours. Clean, safe, and fun!`,
        amenities: ['Free WiFi', 'Shared Kitchen', 'Lockers', 'Bar', 'Laundry'],
        rooms: [
            { type: '8-Bed Mixed Dorm', price: getPrice(45), description: 'A bed in a shared dormitory with a personal locker.' },
            { type: '4-Bed Female-Only Dorm', price: getPrice(55), description: 'A comfortable and secure option for female travelers.' },
            { type: 'Private Twin Room', price: getPrice(100), description: 'Enjoy the social atmosphere of a hostel with the privacy of your own room.' },
        ]
    },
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
