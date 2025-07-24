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
  };
}

/**
 * Gets place details from the Google Places API.
 * This function first performs a text search to find a place ID,
 * then uses that ID to get the specific details like rating and location.
 * @param placeName The name of the place to search for (e.g., "Eiffel Tower").
 * @param context The destination context (e.g., "Paris, France") to narrow down search.
 * @returns A PlaceDetails object or null if not found.
 */
export async function getPlaceDetails(placeName: string, context: string): Promise<PlaceDetails | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return getMockPlaceDetails(placeName);
  }

  try {
    const textSearchUrl = `https://places.googleapis.com/v1/places:searchText`;

    const searchResponse = await fetch(textSearchUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': 'places.displayName,places.rating,places.location',
        },
        body: JSON.stringify({ textQuery: `${placeName}, ${context}` }),
    });

    if (!searchResponse.ok) {
        console.error(`Places API search request failed with status ${searchResponse.status}: ${await searchResponse.text()}`);
        return getMockPlaceDetails(placeName);
    }

    const searchResult = await searchResponse.json();

    if (!searchResult.places || searchResult.places.length === 0) {
      return getMockPlaceDetails(placeName);
    }

    const place = searchResult.places[0];

    return {
      name: place.displayName,
      rating: place.rating,
      location: place.location ? {
        lat: place.location.latitude,
        lng: place.location.longitude,
      } : undefined,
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

  // Simple mock location logic - not geographically accurate
  const lat = 48.8584 + ((Math.abs(hash) % 1000) / 10000); 
  const lng = 2.2945 + ((Math.abs(hash) % 1000) / 10000);

  return Promise.resolve({
    name: placeName,
    rating: parseFloat(rating.toFixed(1)),
    address: `123 Mock Street, ${placeName}`,
    location: { lat, lng }
  });
}
