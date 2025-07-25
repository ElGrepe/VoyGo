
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
import { getPlaceDetails } from '@/services/places-api';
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
  hotelSuggestions: z.array(z.object({
      name: z.string(),
      price: z.string(),
      type: z.string(),
  })).optional().describe("A list of real hotel suggestions to consider in the itinerary."),
});
export type GeneratePersonalizedItineraryInput = z.infer<
  typeof GeneratePersonalizedItineraryInputSchema
>;

const RecommendationSchema = z.object({
    name: z.string().describe("The specific name of the place, activity, or restaurant."),
    description: z.string().describe("A brief, compelling description of why this is a good recommendation for the user."),
    rating: z.number().optional().describe("The user rating of the place, from 1 to 5."),
});

const ItineraryDaySchema = z.object({
    day: z.number().describe("The day number of the itinerary."),
    date: z.string().describe("The specific date for this day of the itinerary, derived from the user's travel dates."),
    weather: z.string().describe("The predicted weather for this day (e.g., Sunny, 25°C)."),
    title: z.string().describe("A creative and catchy title for the day's plan."),
    activities: z.array(RecommendationSchema).describe("A list of specific and detailed activity recommendations for the day."),
    food: z.array(RecommendationSchema).describe("A list of specific food and restaurant recommendations for the day."),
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

const getPlaceDetailsTool = ai.defineTool(
    {
        name: 'getPlaceDetails',
        description: 'Get details for a place, such as user ratings. Use this for any recommended point of interest, like a restaurant, museum, or park.',
        inputSchema: z.object({ 
            placeName: z.string(),
        }),
        outputSchema: z.object({ 
            rating: z.number().optional(),
        }),
    },
    async ({ placeName }, context) => {
        // We need to get the original destination from the flow's input for context
        const destination = (context?.flow?.input as GeneratePersonalizedItineraryInput)?.destination;
        if (!destination) {
            // This case should ideally not happen if the prompt is well-behaved
            return { rating: undefined };
        }
        const details = await getPlaceDetails(placeName, destination);
        return {
            rating: details?.rating,
        };
    }
);


const prompt = ai.definePrompt({
  name: 'generatePersonalizedItineraryPrompt',
  input: {schema: GeneratePersonalizedItineraryInputSchema},
  output: {schema: GeneratePersonalizedItineraryOutputSchema},
  tools: [getPlaceDetailsTool],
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

{{#if hotelSuggestions}}
**Hotel Context:**
You have been provided with a list of available hotels. You can use these to inform your suggestions or even recommend one of them if it fits the user's profile.
{{#each hotelSuggestions}}
- {{name}} ({{type}}): {{price}}
{{/each}}
{{/if}}

**Your Task:**
Generate a complete travel plan that includes:
1.  **A list of up to 3 flight suggestions.**
2.  **A list of up to 3 hotel/accommodation suggestions.** You should use the provided Hotel Context to make these suggestions relevant.
3.  **A list of up to 3 car rental suggestions.**
4.  **A day-by-day itinerary.** For each day, you MUST provide:
    -   **A specific date** based on the user's travel dates.
    -   **A predicted weather** for that day and location.
    -   **A creative, catchy title** for the day's plan.
    -   **A list of activity recommendations:**
        -   **BE SPECIFIC.** Instead of "visit a museum," suggest "Explore the Louvre Museum".
        -   For EACH activity, provide a short, compelling description explaining **why this activity is a good fit** for the user based on their preferences, mood, and company.
        -   **USE THE TOOL!** For each place you recommend, you MUST use the \`getPlaceDetails\` tool to fetch its rating. For example: getPlaceDetails({ placeName: "Louvre Museum" }). If the tool returns no data, do not include it in the output.
    -   **A list of food/restaurant recommendations:**
        -   Suggest specific restaurant names or unique local dishes to try.
        -   For EACH restaurant, provide a short description.
        -   **USE THE TOOL!** For each restaurant, you MUST use the \`getPlaceDetails\` tool to get its rating. For example: getPlaceDetails({ placeName: "Le Procope" }). If the tool returns no data, do not include it in the output.
    -   **A list of transport suggestions:**
        -   Be specific. Instead of "use public transport," suggest "Take Metro Line 1 to Franklin D. Roosevelt station" or "Enjoy a 15-minute scenic walk along the river."

**CRITICAL INSTRUCTIONS:**
-   **NO GENERIC SUGGESTIONS.** Every suggestion should feel personal and thoughtful.
-   **YOU MUST USE THE TOOL for all places, activities, and restaurants to get their rating.** If the tool does not return a value, simply omit that field for that item. Do not make up data.
-   **STRICTLY ADHERE to the output schema.**
-   **You MUST generate the entire response (titles, activities, food, transport, suggestions, etc.) in the requested language: {{{language}}}.**
`,
});

const generatePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedItineraryFlow',
    inputSchema: GeneratePersonalizedItineraryInputSchema,
    outputSchema: GeneratePersonalizedItineraryOutputSchema,
  },
  async input => {
    // Get hotel suggestions first, as they might be used in the prompt
    const hotelSuggestions = await getHotelSuggestions(input.destination);
    
    const augmentedInput = { ...input, hotelSuggestions };

    // Now, call the main prompt with the hotel suggestions as context
    const llmResponse = await prompt(augmentedInput);
    
    const output = llmResponse.output;
    if (!output) {
        throw new Error("Failed to generate itinerary. The AI model did not return a valid response.");
    }
    
    // Fetch flight and car suggestions in parallel
    const [flightSuggestions, carRentalSuggestions] = await Promise.all([
        getFlightSuggestions(input.destination, input.travelDates, input.budget),
        getCarRentalSuggestions(input.destination, input.budget)
    ]);
    
    // Combine all results into a single output object
    return {
        dailyItinerary: output.dailyItinerary,
        flightSuggestions: flightSuggestions,
        hotelSuggestions: hotelSuggestions, // Use the real suggestions we fetched
        carRentalSuggestions: carRentalSuggestions,
    };
  }
);
