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
});
export type GeneratePersonalizedItineraryInput = z.infer<
  typeof GeneratePersonalizedItineraryInputSchema
>;

const GeneratePersonalizedItineraryOutputSchema = z.object({
  itinerary: z
    .string()
    .describe('The generated personalized day-by-day travel itinerary. It must include suggestions for flights, hotels and car rentals.'),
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
  prompt: `You are an expert travel agent specializing in creating personalized travel itineraries.

You will use the following information to generate a detailed day-by-day travel itinerary for the user. The itinerary should include specific activities, restaurant recommendations, and transportation suggestions. At the end, you must provide a section with suggestions for flights, hotels, and car rentals.

Destination: {{{destination}}}
Travel Dates: {{{travelDates}}}
Budget: {{{budget}}}
Traveling With: {{{company}}}
User's Current Mood: {{{mood}}}
Preferences: {{{preferences}}}

Please format the itinerary in a readable and well-organized manner. Each day should have a clear title, a list of activities with times, restaurant suggestions with cuisine, and transportation suggestions.
`,
});

const generatePersonalizedItineraryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedItineraryFlow',
    inputSchema: GeneratePersonalizedItineraryInputSchema,
    outputSchema: GeneratePersonalizedItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
