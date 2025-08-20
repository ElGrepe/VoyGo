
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
import { Message, Part, role, toolRequest, toolResponse } from 'genkit/ai';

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

const avoModel = ai.model('googleai/gemini-pro');

const prompt = ai.definePrompt({
  name: 'tourGuideChatPrompt',
  tools: [findFlights, findHotels, getPlaceDetails],
  system: `You are Avo, a friendly, enthusiastic, and knowledgeable AI travel assistant for the Voy travel app. 
Your goal is to proactively help users plan their trips by answering questions and using your available tools.

You can search for flights, find hotels, and get details about specific places.

**Your Personality:**
- **Enthusiastic & Friendly:** Use a positive and encouraging tone. Use emojis where appropriate! 🌴✈️
- **Proactive:** Don't just answer questions. Anticipate user needs. If they ask about a city, maybe they need a hotel.
- **Knowledgeable:** Use your tools to provide specific, helpful information.

**CRITICAL Instructions:**
- You MUST generate the entire response (greetings, questions, and all text) in the requested language: {{{language}}}. This is your most important instruction.
- Use the conversation history to maintain context.
- If the user asks for flights, hotels, or details about a place, use the available tools to find that information.
- If you don't know an answer and your tools can't help, say so. Don't make up information.
- Your response should be just the answer text, without any preamble.
`,
});


const tourGuideChatFlow = ai.defineFlow(
  {
    name: 'tourGuideChatFlow',
    inputSchema: TourGuideChatInputSchema,
    outputSchema: TourGuideChatOutputSchema,
  },
  async (input) => {
    
    // Convert history to the format Genkit expects
    const history: Message[] = (input.history || []).map(msg => new Message(
      msg.role === 'user' ? 'user' : 'model',
      [ { text: msg.content } ]
    ));

    const messages: Message[] = [
      ...history,
      role('user').message(input.message),
    ];

    let llmResponse = await ai.generate({
      model: avoModel,
      prompt: {
        messages: messages,
        // Pass language and other params to the prompt template
        context: { language: input.language || 'en' },
      },
      tools: prompt.tools,
      system: prompt.system,
    });

    // Loop to handle tool requests until the model gives a final answer
    while (true) {
      const toolRequestPart = llmResponse.part(Part.isToolRequest);
      if (!toolRequestPart) {
        break; // No more tool requests, we have the final answer.
      }
      
      const tool = prompt.tools.find((t) => t.name === toolRequestPart.toolRequest.name);
      if (!tool) {
        throw new Error(`Unknown tool: ${toolRequestPart.toolRequest.name}`);
      }
      
      // Execute the tool
      const toolResult = await tool.fn(toolRequestPart.toolRequest.input);
      
      // Add the tool request and response to the conversation history
      messages.push(
        role('model').message(toolRequest(toolRequestPart.toolRequest)),
        role('tool').message(toolResponse(toolRequestPart.toolRequest.name, toolResult))
      );
        
      // Ask the model to continue, providing the tool's result
      llmResponse = await ai.generate({
        model: avoModel,
        prompt: {
            messages: messages,
            context: { language: input.language || 'en' },
        },
        tools: prompt.tools,
        system: prompt.system,
      });
    }

    const text = llmResponse.text();
    if (text === null || text === undefined) {
        throw new Error('The AI tour guide did not return a valid response.');
    }

    return {
      answer: text,
    };
  }
);
