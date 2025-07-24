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
import { generateImage } from './generate-image-flow';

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
    activities: z.array(z.string()).describe("A list of activities for the day."),
    food: z.array(z.string()).describe("A list of food and restaurant recommendations for the day."),
    transport: z.array(z.string()).describe("A list of transportation suggestions for the day."),
    imageUrl: z.string().optional().describe("A URL for a generated image representing the day's activities.")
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
  prompt: `You are an expert travel agent specializing in creating personalized travel itineraries.

You will use the following information to generate a detailed day-by-day travel itinerary for the user. Each day should have a clear title, a list of activities, restaurant recommendations, and transportation suggestions.
For each day, you must provide the specific date based on the user's travel dates, and also a predicted weather for that day and location.

Destination: {{{destination}}}
Travel Dates: {{{travelDates}}}
Budget: {{{budget}}}
Traveling With: {{{company}}}
User's Current Mood: {{{mood}}}
Preferences: {{{preferences}}}
Language: {{{language}}}

IMPORTANT: You MUST generate the entire response (titles, activities, food, transport, date, weather, etc.) in the requested language: {{{language}}}.

Please focus ONLY on the daily itinerary. Do not suggest flights, hotels, or car rentals. Do not include an imageUrl.
Please format the response strictly according to the output schema.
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
    
    const imagePromises = itinerary.dailyItinerary.map(day => 
      generateImage({ prompt: `${day.title} in ${input.destination}` })
    );
    const imageResults = await Promise.all(imagePromises);

    const dailyItineraryWithImages = itinerary.dailyItinerary.map((day, index) => ({
      ...day,
      imageUrl: imageResults[index].imageUrl,
    }));

    return {
      dailyItinerary: dailyItineraryWithImages,
      flightSuggestions,
      hotelSuggestions,
      carRentalSuggestions,
    };
  }
);
