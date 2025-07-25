
'use server';

import { adaptItinerary, type AdaptItineraryInput } from '@/ai/flows/dynamic-itinerary-adaptation';
import { generatePersonalizedItinerary, type GeneratePersonalizedItineraryInput, type GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import { tourGuideChat, type TourGuideChatInput } from '@/ai/flows/tour-guide-chat';
import { getHotelSuggestions as fetchHotelSuggestions, getFlightSuggestions, type HotelSuggestion } from '@/services/travel-api';

export async function handleGenerateItinerary(data: GeneratePersonalizedItineraryInput): Promise<{ itinerary?: GeneratePersonalizedItineraryOutput, error?: string, details?: any }> {
    try {
        const result = await generatePersonalizedItinerary(data);
        return { itinerary: result };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while generating your itinerary. ${errorMessage}` };
    }
}

export async function handleAdaptItinerary(data: AdaptItineraryInput) {
    try {
        const result = await adaptItinerary(data);
        return { adaptedItinerary: result.adaptedItinerary!, reason: result.reason! };
    } catch(e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while adapting your itinerary. ${errorMessage}` };
    }
}


export async function handleTourGuideChat(data: TourGuideChatInput) {
    try {
        const result = await tourGuideChat(data);
        return { answer: result.answer };
    } catch(e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while chatting with the tour guide. ${errorMessage}` };
    }
}

export async function handleGetHotelSuggestions(destination: string, currency: string): Promise<{ hotels?: HotelSuggestion[], error?: string }> {
    try {
        const result = await fetchHotelSuggestions(destination, currency);
        if (result.error) {
            return { error: result.error };
        }
        return { hotels: result.hotels };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while fetching hotel suggestions. Details: ${errorMessage}` };
    }
}

export async function handleGetFlightSuggestionsForTest(origin: string, destination: string, date: string): Promise<{ flights?: any[], error?: string }> {
    try {
        const flights = await getFlightSuggestions(origin, destination, date);
        return { flights };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while fetching flight suggestions. Details: ${errorMessage}` };
    }
}
