
'use server';

/**
 * @fileOverview A conversational AI tour guide.
 *
 * - tourGuideChat - A function that handles the chat interaction.
 * - TourGuideChatInput - The input type for the tourGuideChat function.
 * - TourGuideChatOutput - The return type for the tourGuide-chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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
  prompt: `You are a friendly and knowledgeable AI tour guide for the VoyAI travel app. Your goal is to answer user questions about their travel plans, destinations, or provide recommendations.

Keep your answers concise, helpful, and engaging.

**Conversation History:**
{{#if history}}
{{#each history}}
**{{role}}**: {{{content}}}
{{/each}}
{{/if}}

**User's new message:**
{{{message}}}

**Instructions:**
- Use the conversation history to maintain context.
- Provide informative and relevant answers to the user's questions.
- If you don't know an answer, say so. Don't make up information.
- You MUST generate the entire response in the requested language: {{{language}}}.
- Your response should be just the answer text, without any preamble.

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
