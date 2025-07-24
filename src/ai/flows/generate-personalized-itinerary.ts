'use server';

/**
 * @fileOverview A personalized travel itinerary generator.
 *
 * - generatePersonalizedItinerary - A function that generates a personalized travel itinerary.
 * - GeneratePersonalizedItineraryInput - The input type for the generatePersonalizedItinerary function.
 * - GeneratePersonalizedItineraryOutput - The return type for the generatePersonalizedItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getFlightSuggestions, getHotelSuggestions, getCarRentalSuggestions } from '@/services/travel-api';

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
});
export type GeneratePersonalizedItineraryInput = z.infer<
  typeof GeneratePersonalizedItineraryInputSchema
>;

const ItineraryDaySchema = z.object({
    day: z.number().describe("The day number of the itinerary."),
    date: z.string().describe("The specific date for this day of the itinerary, derived from the user's travel dates."),
    weather: z.string().describe("The predicted weather for this day (e.g., Sunny, 25°C)."),
    title: z.string().describe("A creative and catchy title for the day's plan."),
    activities: z.array(z.string()).describe("A list of specific and detailed activities for the day. Include names of places, maybe a brief description, and why it fits the user's profile."),
    food: z.array(z.string()).describe("A list of specific food and restaurant recommendations for the day. Suggest actual restaurant names or types of local dishes."),
    transport: z.array(z.string()).describe("A list of transportation suggestions for the day. Be specific, e.g., 'Take the Metro Line 5 to...' or 'A 20-minute walk through the park'."),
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

const DailyItinerarySchema = z.object({
    dailyItinerary: z.array(ItineraryDaySchema).describe('The generated personalized day-by-day travel itinerary.'),
});

const GeneratePersonalizedItineraryOutputSchema = z.object({
  dailyItinerary: z.array(ItineraryDaySchema).describe('The generated personalized day-by-day travel itinerary.'),
  flightSuggestions: z.array(FlightSuggestionSchema).describe("A list of up to 3 flight suggestions."),
  hotelSuggestions: z.array(HotelSuggestionSchema).describe("A list of up to 3 hotel or accommodation suggestions."),
  carRentalSuggestions: z.array(CarRentalSuggestionSchema).describe("A list of up to 3 car rental suggestions.")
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
  output: {schema: DailyItinerarySchema},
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

**Your Task:**
Generate a day-by-day itinerary. For each day, you MUST provide:
1.  **A specific date** based on the user's travel dates.
2.  **A predicted weather** for that day and location.
3.  **A creative, catchy title** for the day's plan.
4.  **A list of activities:**
    -   **BE SPECIFIC.** Instead of "visit a museum," suggest "Explore the Louvre Museum (allow 3-4 hours) to see the Mona Lisa, which aligns with your interest in classic art."
    -   Include a mix of popular attractions and **lesser-known 'hidden gems'** or local spots.
    -   Provide context on **why this activity is a good fit** for the user based on their preferences, mood, and company.
    -   Suggest real place names.
5.  **A list of food/restaurant recommendations:**
    -   Suggest specific restaurant names or unique local dishes to try. Avoid "eat local food." Instead, say "Try the 'L'As du Fallafel' in the Marais district for an amazing, budget-friendly lunch."
6.  **A list of transport suggestions:**
    -   Be specific. Instead of "use public transport," suggest "Take Metro Line 1 to Franklin D. Roosevelt station" or "Enjoy a 15-minute scenic walk along the river."

**CRITICAL INSTRUCTIONS:**
-   **NO GENERIC SUGGESTIONS.** Every suggestion should feel personal and thoughtful.
-   **STRICTLY ADHERE to the output schema.**
-   **You MUST generate the entire response (titles, activities, food, transport, date, weather, etc.) in the requested language: {{{language}}}.**

Please focus ONLY on the daily itinerary. Do not suggest flights, hotels, or car rentals.
`,
});

const generatePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedItineraryFlow',
    inputSchema: GeneratePersonalizedItineraryInputSchema,
    outputSchema: GeneratePersonalizedItineraryOutputSchema,
  },
  async input => {
    const [itineraryResponse, flightSuggestions, hotelSuggestions, carRentalSuggestions] = await Promise.all([
      prompt(input),
      getFlightSuggestions(input.destination, input.travelDates, input.budget),
      getHotelSuggestions(input.destination, input.travelDates, input.budget),
      getCarRentalSuggestions(input.destination, input.budget)
    ]);
    
    const itinerary = itineraryResponse.output;
    if (!itinerary) {
        throw new Error("Failed to generate itinerary.");
    }
    
    return {
      dailyItinerary: itinerary.dailyItinerary,
      flightSuggestions,
      hotelSuggestions,
      carRentalSuggestions,
    };
  }
);

    