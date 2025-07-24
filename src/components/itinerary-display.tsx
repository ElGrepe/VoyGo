"use client";

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion } from '@/components/ui/accordion';
import DayCard from './day-card';
import { AlertTriangle, Info, Plane, Hotel, Car, Map } from 'lucide-react';
import type { GeneratePersonalizedItineraryOutput } from '@/ai/flows/generate-personalized-itinerary';
import type { ItineraryDay } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useLanguage } from '@/context/language-context';
import MapDisplay from './map-display';
import { useMemo } from 'react';

type ItineraryDisplayProps = {
  itinerary: GeneratePersonalizedItineraryOutput | null;
  isLoading: boolean;
  error: string | null;
};

export default function ItineraryDisplay({ itinerary, isLoading, error }: ItineraryDisplayProps) {
  const { t } = useLanguage();

  const mapPoints = useMemo(() => {
    if (!itinerary?.dailyItinerary) return [];
    return itinerary.dailyItinerary.flatMap(day => 
      [...day.activities, ...day.food]
        .filter(item => !!item.location)
        .map(item => ({
          name: item.name,
          ...item.location!
        }))
    );
  }, [itinerary]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>{t('error_title')}</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!itinerary || !itinerary.dailyItinerary || itinerary.dailyItinerary.length === 0) {
    return (
       <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-xl">
        <Info className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2 font-headline">{t('itinerary_awaits_title')}</h3>
        <p className="text-muted-foreground">{t('itinerary_awaits_subtitle')}</p>
      </div>
    );
  }

  const { dailyItinerary, flightSuggestions, hotelSuggestions, carRentalSuggestions } = itinerary;

  return (
    <div className="space-y-8">
       {mapPoints.length > 0 && (
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Map className="h-6 w-6 text-primary" />
                    Trip Map
                </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] rounded-lg overflow-hidden">
                <MapDisplay points={mapPoints} />
              </div>
            </CardContent>
        </Card>
      )}

      <div>
        <h2 className="text-3xl font-bold font-headline mb-4">{t('your_trip_title')}</h2>
        <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
          {dailyItinerary.map((day: ItineraryDay, index: number) => (
            <DayCard key={index} day={day} index={index} />
          ))}
        </Accordion>
      </div>

      <div className="space-y-6">
        <SuggestionSection title={t('flight_suggestions_title')} icon={<Plane className="h-6 w-6 text-primary" />} suggestions={flightSuggestions} renderItem={item => `${item.airline} - ${item.price} (${item.details})`} />
        <SuggestionSection title={t('hotel_suggestions_title')} icon={<Hotel className="h-6 w-6 text-primary" />} suggestions={hotelSuggestions} renderItem={item => `${item.name} (${item.type}) - ${item.price}`} />
        <SuggestionSection title={t('car_suggestions_title')} icon={<Car className="h-6 w-6 text-primary" />} suggestions={carRentalSuggestions} renderItem={item => `${item.company} (${item.type}) - ${item.price}`} />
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
     <Skeleton className="h-[400px] w-full" />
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
