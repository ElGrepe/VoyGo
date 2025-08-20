
'use server';
/**
 * @fileOverview Defines a set of AI tools for travel-related tasks.
 * These tools allow the AI assistant to find flights, hotels, and place details.
 */
import { ai } from '@/ai/genkit';
import { getFlightSuggestions, getHotelSuggestions, type HotelSuggestion } from '@/services/travel-api';
import { getPlaceDetails as fetchPlaceDetails, type PlaceDetails } from '@/services/places-api';
import { z } from 'zod';

// Schema for a single flight
const FlightSchema = z.object({
    airline: z.string(),
    price: z.string(),
    details: z.string(),
});

// Schema for the output of the findFlights tool
const FlightResultsSchema = z.object({
    flights: z.array(FlightSchema),
});


export const findFlights = ai.defineTool(
    {
        name: 'findFlights',
        description: 'Finds flight suggestions for a given destination. Use this when a user explicitly asks for flights.',
        inputSchema: z.object({
            destination: z.string().describe("The user's desired destination city."),
        }),
        outputSchema: FlightResultsSchema,
    },
    async (input) => {
        console.log(`Using tool "findFlights" for destination: ${input.destination}`);
        const flights = await getFlightSuggestions(input.destination);
        return { flights };
    }
);

// Schema for a summarized hotel, to be used by the AI tool.
const HotelSummarySchema = z.object({
    name: z.string().describe("The name of the hotel."),
    price: z.string().describe("The price per night, including currency."),
    type: z.string().describe("The type of accommodation (e.g., Hotel, B&B, Hostel).")
});


export const findHotels = ai.defineTool(
    {
        name: 'findHotels',
        description: 'Finds hotel suggestions for a given destination and currency. Use this when a user explicitly asks for hotels or accommodation.',
        inputSchema: z.object({
            destination: z.string().describe("The user's desired destination city."),
            currency: z.string().describe("The currency for the hotel prices (e.g., USD, EUR, JPY). Default to USD if not specified."),
        }),
        outputSchema: z.object({ hotels: z.array(HotelSummarySchema) }),
    },
    async (input) => {
        console.log(`Using tool "findHotels" for destination: ${input.destination}`);
        const hotels: HotelSuggestion[] = await getHotelSuggestions(input.destination, input.currency || 'USD');
        // We only return a summary to the AI to keep the context smaller
        const hotelSummary = hotels.map(h => ({ name: h.name, price: h.price, type: h.type }));
        return { hotels: hotelSummary };
    }
);

export const getPlaceDetails = ai.defineTool(
    {
        name: 'getPlaceDetails',
        description: 'Gets details for a specific place, like an address, rating, or coordinates. Use this when a user asks for specific information about a landmark, restaurant, or point of interest.',
        inputSchema: z.object({
            placeName: z.string().describe('The name of the place to look up.'),
            destination: z.string().describe('The city or area where the place is located.'),
        }),
        outputSchema: z.custom<PlaceDetails>(),
    },
    async (input) => {
        console.log(`Using tool "getPlaceDetails" for: ${input.placeName}`);
        const details = await fetchPlaceDetails(input.placeName, input.destination);
        return details || { error: 'Place not found' };
    }
);
