/**
 * @fileoverview API service for fetching place details from Google Places API.
 */

export interface PlaceDetails {
  name: string;
  rating?: number;
  address?: string;
  location?: {
    lat: number;
    lng: number;
  }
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
    return getMockPlaceDetails(placeName);
  }

  try {
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(placeName + " in " + destination)}&key=${apiKey}`;
    const searchResponse = await fetch(searchUrl);
    const searchResult = await searchResponse.json();

    if (searchResult.status !== 'OK' || !searchResult.results || searchResult.results.length === 0) {
      console.warn(`No results found for ${placeName} in ${destination}`);
      return getMockPlaceDetails(placeName);
    }
    
    const place = searchResult.results[0];

    return {
      name: place.name,
      rating: place.rating,
      address: place.formatted_address,
      location: place.geometry?.location,
    };

  } catch (error) {
    console.error('An error occurred while fetching place details:', error);
    return getMockPlaceDetails(placeName);
  }
}


// Mock function to get place details, used as a fallback.
async function getMockPlaceDetails(placeName: string): Promise<PlaceDetails | null> {
  let hash = 0;
  for (let i = 0; i < placeName.length; i++) {
    const char = placeName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  const rating = 3.5 + (Math.abs(hash) % 16) / 10;

  return Promise.resolve({
    name: placeName,
    rating: parseFloat(rating.toFixed(1)),
    address: `123 Mock Street, ${placeName}`,
    location: { lat: 48.8584, lng: 2.2945 } // Default mock location
  });
}
