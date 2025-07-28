
'use server';

/**
 * @fileOverview Generates a random, dream-like travel destination with an AI-generated image.
 *
 * - generateDreamDestination - A function that returns a random destination.
 * - GenerateDreamDestinationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateDreamDestinationOutputSchema = z.object({
  location: z.string().describe("The name of the city and country of the dream destination. e.g. 'Kyoto, Japan'"),
  description: z.string().describe("A poetic and evocative description of the destination, designed to inspire wanderlust."),
  funFacts: z.array(z.string()).describe("A list of 3-4 interesting and little-known fun facts about the location."),
  image: z.string().describe("A data URI of a generated image representing the destination. The image should have an artistic, dream-like quality. The image must be a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});

export type GenerateDreamDestinationOutput = z.infer<typeof GenerateDreamDestinationOutputSchema>;

export async function generateDreamDestination(): Promise<GenerateDreamDestinationOutput> {
  return generateDreamDestinationFlow();
}

const prompt = ai.definePrompt({
  name: 'generateDreamDestinationPrompt',
  output: { schema: GenerateDreamDestinationOutputSchema },
  prompt: `You are an AI travel muse, a storyteller that inspires wanderlust by painting vivid pictures of incredible places.

Your task is to generate a single, random, and somewhat off-the-beaten-path dream travel destination. Avoid common choices like Paris or Rome unless you can present them in a completely new and magical light.

For the chosen destination, you must generate:
1.  **location**: The city and country.
2.  **description**: A short, poetic, and evocative paragraph that captures the soul of the place.
3.  **funFacts**: A list of 3-4 genuinely interesting, quirky, or little-known facts about the location.
4.  **image**: You will not generate this field directly. It will be populated by another service. Leave it empty.

Your response should be a JSON object that strictly follows the output schema.
`,
});


const generateDreamDestinationFlow = ai.defineFlow(
  {
    name: 'generateDreamDestinationFlow',
    outputSchema: GenerateDreamDestinationOutputSchema,
  },
  async () => {
    // Get the text-based content first
    const llmResponse = await prompt();
    const destination = llmResponse.output;

    if (!destination) {
        throw new Error("Failed to generate dream destination content.");
    }
    
    // Now, generate the image based on the description
    const imageGenPrompt = `An artistic, dream-like, and slightly abstract painting of ${destination.location}. Key elements from this description should be visible: ${destination.description}. The style should be evocative and mysterious.`;
    
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: imageGenPrompt,
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    if (!media?.url) {
        throw new Error("Failed to generate an image for the dream destination.");
    }
    
    // Combine the results
    return {
        ...destination,
        image: media.url,
    };
  }
);
