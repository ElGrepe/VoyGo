'use server';
/**
 * @fileoverview A travel planning AI agent.
 *
 * - planItinerary - A function that handles the travel planning process.
 * - ItineraryRequest - The input type for the planItinerary function.
 * - ItineraryResponse - The return type for the planItinerary function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const ItineraryRequestSchema = z.object({
  destination: z.string().describe('The destination of the trip.'),
  duration: z.coerce.number().describe('The duration of the trip in days.'),
  interests: z.string().describe('The interests of the traveler.'),
});
export type ItineraryRequest = z.infer<typeof ItineraryRequestSchema>;

export const ItineraryResponseSchema = z.object({
  destination: z.string().describe('The destination of the trip.'),
  itinerary: z.string().describe('The detailed day-by-day itinerary.'),
});
export type ItineraryResponse = z.infer<typeof ItineraryResponseSchema>;

export async function planItinerary(
  input: ItineraryRequest
): Promise<ItineraryResponse> {
  return planItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'planItineraryPrompt',
  input: { schema: ItineraryRequestSchema },
  output: { schema: ItineraryResponseSchema },
  prompt: `You are an expert travel planner. Create a detailed, day-by-day itinerary for a trip based on the user's request.

The user wants to go to {{{destination}}} for {{{duration}}} days.
Their interests are: {{{interests}}}.

Please provide a comprehensive itinerary that includes recommended activities, sights, and dining options for each day. The output should be a single block of text.
`,
});

const planItineraryFlow = ai.defineFlow(
  {
    name: 'planItineraryFlow',
    inputSchema: ItineraryRequestSchema,
    outputSchema: ItineraryResponseSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
