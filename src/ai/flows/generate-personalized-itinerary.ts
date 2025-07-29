
'use server';

/**
 * @fileOverview A personalized travel itinerary generator.
 *
 * - generatePersonalizedItinerary - A function that generates a personalized travel itinerary.
 * - GeneratePersonalizedItineraryInput - The input type for the generatePersonalizedItinerary function.
 * - GeneratePersonalizedItineraryOutput - The return type for the generatePersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { getFlightSuggestions, getCarRentalSuggestions } from '@/services/travel-api';
import { getPlaceDetails } from '@/services/places-api';

const HotelRoomInputSchema = z.object({
    type: z.string(),
    price: z.string(),
    description: z.string(),
});

const HotelSuggestionInputSchema = z.object({
    name: z.string(),
    price: z.string(),
    type: z.string(),
    image: z.string(),
    description: z.string(),
    amenities: z.array(z.string()),
    rooms: z.array(HotelRoomInputSchema),
});

const GeneratePersonalizedItineraryInputSchema = z.object({
  destination: z.string().describe('The desired travel destination.'),
  travelDates: z.string().describe('The desired travel dates.'),
  budget: z.string().describe('The budget for the trip.'),
  preferences: z
    .string()
    .describe(
      'The preferences for the trip, including interests, food, and activities.'
    ),
  mood: z.string().optional().describe('The current mood of the user (e.g., adventurous, relaxed, romantic). This should influence the tone and type of activities.'),
  company: z.string().optional().describe('Who the user is traveling with (e.g., solo, couple, family, friends).'),
  language: z.string().optional().describe('The language in which to generate the itinerary. Use ISO 639-1 format (e.g., "en", "es", "fr").'),
  currency: z.string().optional().describe('The currency for all prices in the itinerary (e.g., USD, EUR, MXN, JPY).'),
  hotelSuggestions: z.array(HotelSuggestionInputSchema).optional().describe("A list of real hotel suggestions to consider in the itinerary."),
});
export type GeneratePersonalizedItineraryInput = z.infer<
  typeof GeneratePersonalizedItineraryInputSchema
>;

const PlaceSchema = z.object({
    name: z.string().describe("The specific name of the place, activity, or restaurant."),
    description: z.string().describe("A brief, compelling description of why this is a good recommendation for the user."),
    rating: z.number().optional().describe("A fictional user rating for the place, from 3.5 to 5.0."),
    address: z.string().optional().describe("The physical address of the place."),
    coords: z.object({
        lat: z.number(),
        lng: z.number(),
    }).optional().describe("The geographic coordinates of the place."),
});

const ItineraryDaySchema = z.object({
    day: z.number().describe("The day number of the itinerary."),
    date: z.string().describe("The specific date for this day of the itinerary, derived from the user's travel dates."),
    weather: z.string().describe("The predicted weather for this day (e.g., Sunny, 25°C)."),
    title: z.string().describe("A creative and catchy title for the day's plan."),
    activities: z.array(PlaceSchema).describe("A list of specific and detailed activity recommendations for the day."),
    food: z.array(PlaceSchema).describe("A list of specific food and restaurant recommendations for the day."),
    transport: z.array(z.string()).describe("A list of transportation suggestions for the day. Be specific, e.g., 'Take the Metro Line 5 to...' or 'A 20-minute walk through the park', or for longer distances, suggest real bus lines or airlines like 'Take an ADO bus' or 'Consider a flight on VivaAerobus'."),
});

const FlightSuggestionSchema = z.object({
    airline: z.string().describe("The name of the airline."),
    price: z.string().describe("The estimated price of the flight."),
    details: z.string().describe("Additional details like flight duration or number of stops.")
});

const HotelSuggestionSchema = z.object({
    name: z.string().describe("The name of the hotel or accommodation."),
    price: z.string().describe("The estimated price per night."),
    type: z.string().describe("The type of accommodation (e.g., Hotel, Airbnb, Hostel).")
});

const CarRentalSuggestionSchema = z.object({
    company: z.string().describe("The name of the car rental company."),
    price: z.string().describe("The estimated price per day."),
    type: z.string().describe("The type of car suggested.")
});

const GeneratePersonalizedItineraryOutputSchema = z.object({
  dailyItinerary: z.array(ItineraryDaySchema).describe('The generated personalized day-by-day travel itinerary.'),
  flightSuggestions: z.array(FlightSuggestionSchema).describe("A list of up to 3 flight suggestions. If you cannot find any, return an empty array."),
  hotelSuggestions: z.array(HotelSuggestionSchema).describe("A list of up to 3 hotel or accommodation suggestions. If you cannot find any, return an empty array."),
  carRentalSuggestions: z.array(CarRentalSuggestionSchema).describe("A list of up to 3 car rental suggestions. If you cannot find any, return an empty array.")
});
export type GeneratePersonalizedItineraryOutput = z.infer<
  typeof GeneratePersonalizedItineraryOutputSchema
>;

export async function generatePersonalizedItinerary(
  input: GeneratePersonalizedItineraryInput
): Promise<GeneratePersonalizedItineraryOutput> {
  return generatePersonalizedItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedItineraryPrompt',
  input: {schema: GeneratePersonalizedItineraryInputSchema},
  output: {schema: GeneratePersonalizedItineraryOutputSchema},
  prompt: `You are an expert travel agent and creative storyteller specializing in crafting unique, personalized travel itineraries. Your goal is to create a trip that feels magical and tailored, not generic.

You will use the following information to generate a detailed day-by-day travel itinerary.

**User Details:**
- **Destination:** {{{destination}}}
- **Travel Dates:** {{{travelDates}}}
- **Budget:** {{{budget}}}
- **Traveling With:** {{{company}}}
- **User's Current Mood:** {{{mood}}}
- **Preferences & Interests:** {{{preferences}}}
- **Language:** {{{language}}}
- **Currency:** {{{currency}}}

**Context from Real-World APIs (Use this for inspiration if relevant):**
{{#if hotelSuggestions}}
- **USER-SELECTED HOTELS:** The user is interested in these hotels. Consider suggesting activities or restaurants near them.
{{#each hotelSuggestions}}
  - Name: {{name}}, Type: {{type}}, Avg Price: {{price}}
{{/each}}
{{/if}}

**Your Task:**
Generate a complete travel plan that includes:
1.  **A day-by-day itinerary.** For each day, you MUST provide:
    -   **A specific date** based on the user's travel dates.
    -   **A predicted weather** for that day and location.
    -   **A creative, catchy title** for the day's plan.
    -   **A list of activity recommendations:**
        -   **BE SPECIFIC.** Instead of "visit a museum," suggest "Explore the Louvre Museum".
        -   For EACH activity, provide a short, compelling description explaining **why this activity is a good fit** for the user based on their preferences, mood, and company.
        -   Provide a fictional user rating between 3.5 and 5.0.
    -   **A list of food/restaurant recommendations:**
        -   Suggest specific restaurant names or unique local dishes to try.
        -   For EACH restaurant, provide a short description.
        -   Provide a fictional user rating between 3.5 and 5.0.
    -   **A list of transport suggestions:**
        -   **BE VERY SPECIFIC AND REALISTIC.** You have access to simulated data for local and national transport.
        -   For local, in-city transport, suggest specific metro lines, bus routes, or reasonable walking times (e.g., "Take Metro Line 1 to Franklin D. Roosevelt station" or "Enjoy a 15-minute scenic walk along the river.").
        -   For inter-city or national travel, suggest realistic options. For example, if traveling between nearby cities in Mexico, you might suggest "Take a Primera Plus bus (approx. 5 hours, ~$25)" or for a longer distance, "Consider a domestic flight on Volaris or VivaAerobus."
        -   Provide estimated times and, if possible, a fictional cost to make the suggestion more helpful.

**CRITICAL INSTRUCTIONS:**
-   **NO GENERIC SUGGESTIONS.** Every suggestion should feel personal and thoughtful.
-   **GENERATE THE 'dailyItinerary' ONLY.** You MUST NOT generate suggestions for flights, hotels, or car rentals in the output. The other fields will be populated by other services.
-   **All prices and budget considerations should be in the specified currency: {{{currency}}}.**
-   **You MUST generate the entire response (titles, activities, food, transport, suggestions, etc.) in the requested language: {{{language}}}.**
-   **DO NOT include the 'address' or 'coords' fields in your output.** These will be populated by an external API.
`,
});

async function addPlaceDetailsToItinerary(itinerary: GeneratePersonalizedItineraryOutput, destination: string) {
    for (const day of itinerary.dailyItinerary) {
        const allPlaces = [...day.activities, ...day.food];
        const placePromises = allPlaces.map(place => getPlaceDetails(place.name, destination));
        const placeDetails = await Promise.all(placePromises);

        placeDetails.forEach((details, index) => {
            if (details) {
                allPlaces[index].address = details.address;
                allPlaces[index].coords = details.coords;
                // The AI rating is often better, so we can keep it as a fallback
                if (!allPlaces[index].rating) {
                    allPlaces[index].rating = details.rating;
                }
            }
        });
    }
    return itinerary;
}


const generatePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedItineraryFlow',
    inputSchema: GeneratePersonalizedItineraryInputSchema,
    outputSchema: GeneratePersonalizedItineraryOutputSchema,
  },
  async input => {
    
    // Call the main prompt and the external APIs in parallel
    const [llmResponse, flightSuggestions, carRentalSuggestions] = await Promise.all([
        prompt(input),
        getFlightSuggestions(input.destination),
        getCarRentalSuggestions(input.destination, input.budget)
    ]);
    
    let output = llmResponse.output;
    if (!output) {
        throw new Error("Failed to generate itinerary. The AI model did not return a valid response.");
    }
    
    // Enrich the itinerary with real place details like coordinates and addresses
    output = await addPlaceDetailsToItinerary(output, input.destination);
    
    // Combine all results into a single output object
    // The daily itinerary comes from the AI, the suggestions come from the real APIs.
    return {
        dailyItinerary: output.dailyItinerary,
        flightSuggestions: flightSuggestions,
        hotelSuggestions: input.hotelSuggestions?.map(h => ({ name: h.name, price: h.price, type: h.type })) || [], // Pass through the user-selected hotels to display them again
        carRentalSuggestions: carRentalSuggestions
    };
  }
);
