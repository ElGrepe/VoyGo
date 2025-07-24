
// src/ai/flows/dynamic-itinerary-adaptation.ts
'use server';

/**
 * @fileOverview Adapts a user's itinerary in real-time based on unexpected events such as weather changes.
 *
 * - adaptItinerary - A function that adapts the itinerary.
 * - AdaptItineraryInput - The input type for the adaptItinerary function.
 * - AdaptItineraryOutput - The return type for the adaptItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptItineraryInputSchema = z.object({
  itinerary: z.string().describe('The current itinerary.'),
  weather: z.string().describe('The current weather conditions.'),
  location: z.string().describe('The current location of the user.'),
  preferences: z.string().describe('The user preferences for the trip (food, activities, comfort level).'),
  language: z.string().optional().describe('The language in which to generate the itinerary. Use ISO 639-1 format (e.g., "en", "es", "fr").'),
});
export type AdaptItineraryInput = z.infer<typeof AdaptItineraryInputSchema>;

const AdaptItineraryOutputSchema = z.object({
  adaptedItinerary: z.string().describe('The adapted itinerary based on the weather and user preferences.'),
  reason: z.string().describe('The reason for the changes in the itinerary.'),
});
export type AdaptItineraryOutput = z.infer<typeof AdaptItineraryOutputSchema>;

export async function adaptItinerary(input: AdaptItineraryInput): Promise<AdaptItineraryOutput> {
  return adaptItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptItineraryPrompt',
  input: {schema: AdaptItineraryInputSchema},
  output: {schema: AdaptItineraryOutputSchema},
  prompt: `Given the current itinerary, weather conditions, and user preferences, adapt the itinerary to provide a better experience.

Current Itinerary: {{{itinerary}}}
Weather Conditions: {{{weather}}}
Current Location: {{{location}}}
User Preferences: {{{preferences}}}

Consider alternative indoor activities or nearby attractions based on the weather and location. Explain the reason for the changes. Return the adapted itinerary and the reason for the changes.
IMPORTANT: You MUST generate the entire response (reason and new plan) in the requested language: {{{language}}}.`,
});

const adaptItineraryFlow = ai.defineFlow(
  {
    name: 'adaptItineraryFlow',
    inputSchema: AdaptItineraryInputSchema,
    outputSchema: AdaptItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
