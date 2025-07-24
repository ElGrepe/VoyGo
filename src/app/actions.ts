
'use server';

import { adaptItinerary, type AdaptItineraryInput } from '@/ai/flows/dynamic-itinerary-adaptation';
import { generatePersonalizedItinerary, type GeneratePersonalizedItineraryInput, type GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import { tourGuideChat, type TourGuideChatInput } from '@/ai/flows/tour-guide-chat';
import { z } from 'zod';

const itinerarySchema = z.object({
  destination: z.string().min(1, 'Destination is required.'),
  travelDates: z.string().min(1, 'Travel dates are required.'),
  budget: z.string().min(1, 'Budget is required.'),
  preferences: z.string().min(1, 'Preferences are required.'),
  mood: z.string().optional(),
  company: z.string().optional(),
  language: z.string().optional(),
});

export async function handleGenerateItinerary(data: GeneratePersonalizedItineraryInput): Promise<{ itinerary?: GeneratePersonalizedItineraryOutput, error?: string, details?: any }> {
    const validation = itinerarySchema.safeParse(data);
    if (!validation.success) {
        return { error: 'Please fill in all required fields.', details: validation.error.flatten().fieldErrors };
    }
    try {
        const result = await generatePersonalizedItinerary(data);
        return { itinerary: result };
    } catch (e) {
        console.error(e);
        return { error: 'An unexpected error occurred while generating your itinerary. Please try again later.' };
    }
}

export async function handleAdaptItinerary(data: AdaptItineraryInput) {
    try {
        const result = await adaptItinerary(data);
        return { adaptedItinerary: result.adaptedItinerary!, reason: result.reason! };
    } catch(e) {
        console.error(e);
        return { error: 'An unexpected error occurred while adapting your itinerary. Please try again later.' };
    }
}


export async function handleTourGuideChat(data: TourGuideChatInput) {
    try {
        const result = await tourGuideChat(data);
        return { answer: result.answer };
    } catch(e) {
        console.error(e);
        return { error: 'An unexpected error occurred while chatting with the tour guide. Please try again later.' };
    }
}
