"use client";

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion } from '@/components/ui/accordion';
import DayCard from './day-card';
import { AlertTriangle, Info, Plane, Hotel, Car } from 'lucide-react';
import type { GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import type { ItineraryDay } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

type ItineraryDisplayProps = {
  itinerary: GeneratePersonalizedItineraryOutput | null;
  isLoading: boolean;
  error: string | null;
};

export default function ItineraryDisplay({ itinerary, isLoading, error }: ItineraryDisplayProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!itinerary || !itinerary.dailyItinerary || itinerary.dailyItinerary.length === 0) {
    return (
       <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-xl">
        <Info className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2 font-headline">Your Itinerary Awaits</h3>
        <p className="text-muted-foreground">Fill out the form to generate your personalized travel plan.</p>
      </div>
    );
  }

  const { dailyItinerary, flightSuggestions, hotelSuggestions, carRentalSuggestions } = itinerary;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline mb-4">Your Personalized Trip</h2>
        <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
          {dailyItinerary.map((day: ItineraryDay, index: number) => (
            <DayCard key={index} day={day} index={index} />
          ))}
        </Accordion>
      </div>

      <div className="space-y-6">
        <SuggestionSection title="Flight Suggestions" icon={<Plane className="h-6 w-6 text-primary" />} suggestions={flightSuggestions} renderItem={item => `${item.airline} - ${item.price} (${item.details})`} />
        <SuggestionSection title="Hotel Suggestions" icon={<Hotel className="h-6 w-6 text-primary" />} suggestions={hotelSuggestions} renderItem={item => `${item.name} (${item.type}) - ${item.price}`} />
        <SuggestionSection title="Car Rental Suggestions" icon={<Car className="h-6 w-6 text-primary" />} suggestions={carRentalSuggestions} renderItem={item => `${item.company} (${item.type}) - ${item.price}`} />
      </div>
    </div>
  );
}

const SuggestionSection = ({ title, icon, suggestions, renderItem }: { title: string, icon: React.ReactNode, suggestions: any[], renderItem: (item: any) => string }) => {
    if (!suggestions || suggestions.length === 0) return null;
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    {icon}
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <ul className="space-y-2 text-muted-foreground">
                    {suggestions.map((item, index) => (
                        <li key={index} className="p-2 bg-muted/50 rounded-md">{renderItem(item)}</li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
};


const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-10 w-3/4" />
    <div className="space-y-2">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-12 w-full" />
    </div>
     <div className="space-y-2 pt-8">
      <Skeleton className="h-8 w-1/2" />
       <Skeleton className="h-24 w-full" />
    </div>
     <div className="space-y-2 pt-4">
      <Skeleton className="h-8 w-1/2" />
       <Skeleton className="h-24 w-full" />
    </div>
  </div>
);
