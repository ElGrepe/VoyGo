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

// Mock function to get hotel suggestions
export async function getHotelSuggestions(destination: string, travelDates: string, budget: string) {
  console.log(`Fetching hotels for ${destination} on ${travelDates} with budget ${budget}`);
  // In a real app, you would call an API like Booking.com or Expedia here.
  return [
    { name: 'The AI Palace', price: '$150/night', type: 'Hotel' },
    { name: 'Cloud-Nest B&B', price: '$90/night', type: 'Airbnb' },
    { name: 'The Coder\'s Hostel', price: '$40/night', type: 'Hostel' },
  ];
}

// Mock function to get car rental suggestions
export async function getCarRentalSuggestions(destination: string, budget: string) {
  console.log(`Fetching car rentals for ${destination} with budget ${budget}`);
  // In a real app, you would call an API like Hertz or Enterprise here.
  return [
    { company: 'AutoBots Car Rentals', price: '$50/day', type: 'Sedan' },
    { company: 'Matrix Motors', price: '$75/day', type: 'SUV' },
    { company: 'Speedy Devs', price: '$45/day', type: 'Compact' },
  ];
}
