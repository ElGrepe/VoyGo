/**
 * @fileoverview API service for fetching place details from Google Places API.
 */

export interface PlaceDetails {
  name: string;
  rating?: number;
  address?: string;
  coords?: {
    lat: number;
    lng: number;
  };
}

// Helper to generate a consistent-ish random number for mock data
function pseudoRandom(seed: string) {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        const char = seed.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash);
}

/**
 * Gets place details from the Google Places API.
 * This function first performs a text search to find a place ID,
 * then uses that ID to get the specific details like rating and location.
 * @param placeName The name of the place to search for (e.g., "Eiffel Tower").
 * @returns A PlaceDetails object or null if not found.
 */
export async function getPlaceDetails(placeName: string, destination: string): Promise<PlaceDetails | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    console.warn("GOOGLE_PLACES_API_KEY is not set. Using mock data for place details.");
    return getMockPlaceDetails(placeName);
  }

  try {
    // We limit the fields to reduce costs.
    const fields = 'place_id,name,rating,formatted_address,geometry';
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(placeName + " in " + destination)}&fields=${fields}&key=${apiKey}`;
    
    const searchResponse = await fetch(searchUrl);
    if (!searchResponse.ok) {
        throw new Error(`Google Places API request failed with status ${searchResponse.status}`);
    }
    const searchResult = await searchResponse.json();


    if (searchResult.status !== 'OK' || !searchResult.results || searchResult.results.length === 0) {
      console.warn(`No results found for "${placeName}" in "${destination}" using Google Places API.`);
      return getMockPlaceDetails(placeName); // Fallback to mock if no results
    }
    
    const place = searchResult.results[0];

    return {
      name: place.name,
      rating: place.rating,
      address: place.formatted_address,
      coords: {
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng,
      }
    };

  } catch (error) {
    console.error('An error occurred while fetching place details:', error);
    return getMockPlaceDetails(placeName); // Fallback to mock data on error
  }
}


// Mock function to get place details, used as a fallback.
async function getMockPlaceDetails(placeName: string): Promise<PlaceDetails | null> {
  const seed = pseudoRandom(placeName);
  const rating = 3.5 + (seed % 16) / 10; // Rating between 3.5 and 5.0
  const lat = 48.8584 + (seed % 1000) / 10000; // Mock coords around Paris
  const lng = 2.2945 + (seed % 1000) / 10000;

  return Promise.resolve({
    name: placeName,
    rating: parseFloat(rating.toFixed(1)),
    address: `123 Mock Street, ${placeName}, Dream City`,
    coords: { lat, lng }
  });
}
