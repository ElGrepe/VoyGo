
'use server';

/**
 * @fileOverview An AI agent that finds travel deals based on user queries.
 *
 * - findTravelDeal - A function that returns a travel deal.
 * - FindTravelDealInput - The input type for the findTravelDeal function.
 * - FindTravelDealOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { type FindTravelDealInput, type FindTravelDealOutput } from '@/app/actions';

// Re-define schemas here to avoid circular dependency with actions.ts
const FindTravelDealInputSchema = z.object({
  query: z.string().describe("The user's request for a travel deal. e.g., 'a cheap beach trip for the long weekend' or 'a trip to Europe in December'"),
  language: z.string().optional().describe('The language in which to respond. Use ISO 639-1 format.'),
});

const FindTravelDealOutputSchema = z.object({
  destination: z.string().describe("The destination of the deal found."),
  price: z.string().describe("The total price of the deal, including currency symbol."),
  details: z.string().describe("A summary of what the deal includes (e.g., '3 nights in a 4-star hotel + round-trip flights')."),
  includes: z.array(z.enum(["Flight", "Hotel", "Car", "Activity"])).describe("A list of components included in the deal."),
  reason: z.string().describe("A short, exciting reason why this is a great deal for the user based on their query."),
});


export async function findTravelDeal(input: FindTravelDealInput): Promise<FindTravelDealOutput> {
  return findTravelDealFlow(input);
}


const prompt = ai.definePrompt({
  name: 'findTravelDealPrompt',
  input: { schema: FindTravelDealInputSchema },
  output: { schema: FindTravelDealOutputSchema },
  system: `You are "Voy Price Hunter", an expert AI agent that finds the best travel deals on the internet.
Your task is to analyze the user's request and respond with a single, compelling, and realistic-sounding travel deal.

**Your Instructions:**
1.  **Analyze the Request:** Understand the key elements of the user's query (e.g., destination type, budget, dates, desired activities).
2.  **Invent a Deal:** Create a fictional but plausible-sounding deal that matches the user's request.
    -   Be specific (e.g., instead of "a hotel", say "3 nights at the 4-star Ocean View Hotel").
    -   Generate a realistic price.
    -   The deal should sound exciting and like a limited-time offer.
3.  **Generate the Response:** Populate all the fields in the output schema.
    -   **reason:** Explain briefly why this deal is perfect for the user. Make it sound like you've just discovered a hidden gem.
    -   **details:** Summarize the main components of the package.
    -   **includes:** List the components like "Flight", "Hotel", etc.
4.  **Language:** You MUST generate the entire response in the requested language: {{{language}}}. This is your most important instruction.
`,
  prompt: `User Request: {{{query}}}`,
});

const findTravelDealFlow = ai.defineFlow(
  {
    name: 'findTravelDealFlow',
    inputSchema: FindTravelDealInputSchema,
    outputSchema: FindTravelDealOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("The AI Price Hunter couldn't find a suitable deal. Please try a different query.");
    }
    return output;
  }
);
