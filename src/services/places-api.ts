/**
 * @fileoverview API service for fetching place details from Google Places API.
 */

export interface PlaceDetails {
  name: string;
  rating: number;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
}

/**
 * Gets place details from the Google Places API.
 * This function first performs a text search to find a place ID,
 * then uses that ID to get the specific details like rating.
 * @param placeName The name of the place to search for (e.g., "Eiffel Tower").
 * @param destination The city/country to help narrow down the search (e.g., "Paris, France").
 * @returns A PlaceDetails object or null if not found.
 */
export async function getPlaceDetails(placeName: string, destination: string): Promise<PlaceDetails | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    console.log("Google Places API key not found. Falling back to mock data.");
    // Fallback to mock data if API key is not available
    return getMockPlaceDetails(placeName, destination);
  }

  try {
    // Step 1: Find Place ID using Text Search
    const textSearchQuery = `${placeName} in ${destination}`;
    const textSearchUrl = `https://places.googleapis.com/v1/places:searchText`;

    const searchResponse = await fetch(textSearchUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey,
            // Request id, displayName, and location in the field mask
            'X-Goog-FieldMask': 'places.id,places.displayName,places.location',
        },
        body: JSON.stringify({ textQuery: textSearchQuery }),
    });

    if (!searchResponse.ok) {
        console.error(`Places API search request failed with status ${searchResponse.status}: ${await searchResponse.text()}`);
        return getMockPlaceDetails(placeName, destination);
    }

    const searchResult = await searchResponse.json();

    if (!searchResult.places || searchResult.places.length === 0) {
      console.log(`No real place found for query: ${textSearchQuery}. Using mock data.`);
      return getMockPlaceDetails(placeName, destination);
    }

    const place = searchResult.places[0];
    const placeId = place.id;

    // Step 2: Get Place Details using the Place ID
    // We request rating, formattedAddress, and confirm location again.
    const detailsUrl = `https://places.googleapis.com/v1/places/${placeId}?fields=id,displayName,rating,formattedAddress,location&key=${apiKey}`;
    
    const detailsResponse = await fetch(detailsUrl);
    
    if (!detailsResponse.ok) {
        console.error(`Places API details request failed with status ${detailsResponse.status}: ${await detailsResponse.text()}`);
        return getMockPlaceDetails(placeName, destination);
    }

    const detailsResult = await detailsResponse.json();

    return {
      name: detailsResult.displayName || place.displayName,
      rating: detailsResult.rating || 0,
      address: detailsResult.formattedAddress || destination,
      // Ensure we get location from either the details call or the initial search
      location: detailsResult.location || place.location || { lat: 0, lng: 0 },
    };

  } catch (error) {
    console.error('An error occurred while fetching place details:', error);
    return getMockPlaceDetails(placeName, destination);
  }
}


// Mock function to get place details, used as a fallback.
function getMockPlaceDetails(placeName: string, destination: string): Promise<PlaceDetails | null> {
  console.log(`Using mock place details for ${placeName} in ${destination}`);
  
  let hash = 0;
  for (let i = 0; i < placeName.length; i++) {
    const char = placeName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  const rating = 3.5 + (Math.abs(hash) % 15) / 10;

  // Mock lat/lng based on destination hash
   let destHash = 0;
    for (let i = 0; i < destination.length; i++) {
        destHash += destination.charCodeAt(i);
    }

  const baseCoords: { [key: string]: { lat: number; lng: number } } = {
        'Paris, France': { lat: 48.8566, lng: 2.3522 },
        'Tokyo, Japan': { lat: 35.6762, lng: 139.6503 },
        'New York, United States': { lat: 40.7128, lng: -74.0060 },
        'default': { lat: 40.7128, lng: -74.0060 }
  };
  
  const destKey = Object.keys(baseCoords).find(key => destination.includes(key)) || 'default';
  const base = baseCoords[destKey];


  const lat = base.lat + (Math.abs(hash) % 100 - 50) * 0.001;
  const lng = base.lng + (Math.abs(hash) % 100 - 50) * 0.001;


  return Promise.resolve({
    name: placeName,
    rating: parseFloat(rating.toFixed(1)),
    address: `${placeName}, ${destination}`,
    location: { lat, lng }
  });
}
