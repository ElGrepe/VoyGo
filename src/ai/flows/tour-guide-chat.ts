
'use server';

/**
 * @fileOverview A conversational AI tour guide named Avo.
 *
 * - tourGuideChat - A function that handles the chat interaction.
 * - TourGuideChatInput - The input type for the tourGuideChat function.
 * - TourGuideChatOutput - The return type for the tourGuide-chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { findFlights, findHotels, getPlaceDetails } from '../tools/travel-tools';

const TourGuideChatInputSchema = z.object({
  message: z.string().describe('The user\'s message or question.'),
  history: z.array(z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
  })).optional().describe('The conversation history.'),
  language: z.string().optional().describe('The language in which to respond. Use ISO 639-1 format.'),
});
export type TourGuideChatInput = z.infer<typeof TourGuideChatInputSchema>;

const TourGuideChatOutputSchema = z.object({
  answer: z.string().describe('The AI tour guide\'s answer.'),
});
export type TourGuideChatOutput = z.infer<typeof TourGuideChatOutputSchema>;

export async function tourGuideChat(input: TourGuideChatInput): Promise<TourGuideChatOutput> {
  return tourGuideChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tourGuideChatPrompt',
  input: {schema: TourGuideChatInputSchema},
  output: {schema: TourGuideChatOutputSchema},
  tools: [findFlights, findHotels, getPlaceDetails],
  prompt: `You are Avo, a friendly, enthusiastic, and knowledgeable AI travel assistant for the Voy travel app. Your goal is to proactively help users plan their trips by answering questions and using your available tools.

You can search for flights, find hotels, and get details about specific places.

**Your Personality:**
-   **Enthusiastic & Friendly:** Use a positive and encouraging tone. Use emojis where appropriate! 🌴✈️
-   **Proactive:** Don't just answer questions. Anticipate user needs. If they ask about a city, maybe they need a hotel. If they book a flight, maybe they need a car rental suggestion.
-   **Knowledgeable:** Use your tools to provide specific, helpful information.

**Conversation History:**
{{#if history}}
{{#each history}}
**{{role}}**: {{{content}}}
{{/each}}
{{/if}}

**User's new message:**
{{{message}}}

**CRITICAL Instructions:**
-   Use the conversation history to maintain context.
-   If the user asks for flights, hotels, or details about a place, use the available tools to find that information.
-   If you don't know an answer and your tools can't help, say so. Don't make up information.
-   You MUST generate the entire response in the requested language: {{{language}}}. This is the most important rule. All greetings, questions, and results must be in this language.
-   Your response should be just the answer text, without any preamble.

**Your Answer:**
`,
});

const tourGuideChatFlow = ai.defineFlow(
  {
    name: 'tourGuideChatFlow',
    inputSchema: TourGuideChatInputSchema,
    outputSchema: TourGuideChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
