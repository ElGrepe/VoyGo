
'use server';

import { adaptItinerary, type AdaptItineraryInput } from '@/ai/flows/dynamic-itinerary-adaptation';
import { generatePersonalizedItinerary, type GeneratePersonalizedItineraryInput, type GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import { tourGuideChat, type TourGuideChatInput } from '@/ai/flows/tour-guide-chat';

export async function handleGenerateItinerary(data: GeneratePersonalizedItineraryInput): Promise<{ itinerary?: GeneratePersonalizedItineraryOutput, error?: string, details?: any }> {
    // The Zod validation is now handled client-side in the form component, so we can remove the server-side check.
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
