
'use server';

import { adaptItinerary, type AdaptItineraryInput } from '@/ai/flows/dynamic-itinerary-adaptation';
import { generateDreamDestination } from '@/ai/flows/generate-dream-destination';
import { generatePersonalizedItinerary, type GeneratePersonalizedItineraryInput, type GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import { tourGuideChat, type TourGuideChatInput } from '@/ai/flows/tour-guide-chat';
import { getHotelSuggestions as fetchHotelSuggestions, getFlightSuggestions as fetchFlightSuggestions, type HotelSuggestion } from '@/services/travel-api';
import { findTravelDeal } from '@/ai/flows/find-travel-deal';
import { z } from 'zod';

export const FindTravelDealInputSchema = z.object({
  query: z.string().describe("The user's request for a travel deal. e.g., 'a cheap beach trip for the long weekend' or 'a trip to Europe in December'"),
  language: z.string().optional().describe('The language in which to respond. Use ISO 639-1 format.'),
});
export type FindTravelDealInput = z.infer<typeof FindTravelDealInputSchema>;

export const FindTravelDealOutputSchema = z.object({
  destination: z.string().describe("The destination of the deal found."),
  price: z.string().describe("The total price of the deal, including currency symbol."),
  details: z.string().describe("A summary of what the deal includes (e.g., '3 nights in a 4-star hotel + round-trip flights')."),
  includes: z.array(z.enum(["Flight", "Hotel", "Car", "Activity"])).describe("A list of components included in the deal."),
  reason: z.string().describe("A short, exciting reason why this is a great deal for the user based on their query."),
});
export type FindTravelDealOutput = z.infer<typeof FindTravelDealOutputSchema>;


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


export async function handleFindTravelDeal(data: FindTravelDealInput): Promise<{ deal?: FindTravelDealOutput, error?: string }> {
    try {
        const result = await findTravelDeal(data);
        return { deal: result };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
        return { error: `An unexpected error occurred while finding a travel deal. ${errorMessage}` };
    }
}
