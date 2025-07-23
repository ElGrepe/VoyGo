"use client";

import { useEffect, useState } from 'react';
import { parseItinerary, type ParsedItinerary } from '@/lib/parser';
import { Accordion } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import DayCard from './day-card';
import { AlertTriangle, Info } from 'lucide-react';

type ItineraryDisplayProps = {
  itinerary: string | null;
  isLoading: boolean;
  error: string | null;
};

export default function ItineraryDisplay({ itinerary, isLoading, error }: ItineraryDisplayProps) {
  const [parsedData, setParsedData] = useState<ParsedItinerary | null>(null);

  useEffect(() => {
    if (itinerary) {
      setParsedData(parseItinerary(itinerary));
    } else {
      setParsedData(null);
    }
  }, [itinerary]);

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

  if (!parsedData || parsedData.days.length === 0) {
    return (
       <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-xl">
        <Info className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2 font-headline">Your Itinerary Awaits</h3>
        <p className="text-muted-foreground">Fill out the form to generate your personalized travel plan.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
       <h2 className="text-3xl font-bold font-headline">Your Personalized Trip</h2>
      <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
        {parsedData.days.map((day, index) => (
          <DayCard key={index} day={day} index={index} />
        ))}
      </Accordion>
    </div>
  );
}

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
    <div className="space-y-2">
      <Skeleton className="h-12 w-full" />
    </div>
  </div>
);
