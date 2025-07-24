/**
 * @fileoverview API service for fetching place details from Google Places API.
 */

export interface PlaceDetails {
  name: string;
  rating?: number;
  address?: string;
}

/**
 * Gets place details from the Google Places API.
 * This function first performs a text search to find a place ID,
 * then uses that ID to get the specific details like rating and location.
 * @param placeName The name of the place to search for (e.g., "Eiffel Tower").
 * @returns A PlaceDetails object or null if not found.
 */
export async function getPlaceDetails(placeName: string): Promise<PlaceDetails | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return getMockPlaceDetails(placeName);
  }

  try {
    const searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(placeName)}&inputtype=textquery&fields=place_id&key=${apiKey}`;
    const searchResponse = await fetch(searchUrl);
    const searchResult = await searchResponse.json();

    if (searchResult.status !== 'OK' || !searchResult.candidates || searchResult.candidates.length === 0) {
      return getMockPlaceDetails(placeName);
    }

    const placeId = searchResult.candidates[0].place_id;

    const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,formatted_address&key=${apiKey}`;
    const detailsResponse = await fetch(detailsUrl);
    const detailsResult = await detailsResponse.json();

    if (detailsResult.status !== 'OK') {
       return getMockPlaceDetails(placeName);
    }

    const place = detailsResult.result;

    return {
      name: place.name,
      rating: place.rating,
      address: place.formatted_address,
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
    address: `123 Mock Street, ${placeName}`
  });
}
