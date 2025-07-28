
'use server';

import { adaptItinerary, type AdaptItineraryInput } from '@/ai/flows/dynamic-itinerary-adaptation';
import { generateDreamDestination } from '@/ai/flows/generate-dream-destination';
import { generatePersonalizedItinerary, type GeneratePersonalizedItineraryInput, type GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import { tourGuideChat, type TourGuideChatInput } from '@/ai/flows/tour-guide-chat';
import { getHotelSuggestions as fetchHotelSuggestions, getFlightSuggestions as fetchFlightSuggestions, type HotelSuggestion } from '@/services/travel-api';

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
        return { hotels: result };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while fetching hotel suggestions. Details: ${errorMessage}` };
    }
}


export async function handleGetFlightSuggestionsForTest(destination: string): Promise<{ flights?: any[], error?: string }> {
    try {
        const flights = await fetchFlightSuggestions(destination);
        return { flights };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while fetching flight suggestions. Details: ${errorMessage}` };
    }
}

export async function handleGenerateDreamDestination(): Promise<{ destination?: any, error?: string }> {
    try {
        const result = await generateDreamDestination();
        return { destination: result };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while generating a dream destination. ${errorMessage}` };
    }
}
