/**
 * @fileoverview Mock API service for fetching place details.
 * In a real application, this would call the Google Places API.
 */

export interface PlaceDetails {
  name: string;
  rating: number;
  address: string;
}

// Mock function to get place details.
export async function getPlaceDetails(placeName: string, destination: string): Promise<PlaceDetails | null> {
  console.log(`Fetching place details for ${placeName} in ${destination}`);
  // In a real app, you would use the Google Places API to find a place by name/query.
  // For now, return mock data. We'll generate a plausible rating.
  
  // A simple hash function to get a consistent "random" rating for a given place name
  let hash = 0;
  for (let i = 0; i < placeName.length; i++) {
    const char = placeName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Generate a rating between 3.5 and 5.0
  const rating = 3.5 + (Math.abs(hash) % 15) / 10;

  return {
    name: placeName,
    rating: parseFloat(rating.toFixed(1)),
    address: `${placeName}, ${destination}`,
  };
}
