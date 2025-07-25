
"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Hotel, AlertTriangle, Info } from 'lucide-react';
import type { HotelSuggestion } from '@/services/travel-api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

type HotelSuggestionsProps = {
  hotels: HotelSuggestion[] | null;
  isLoading: boolean;
  error: string | null;
};

export default function HotelSuggestions({ hotels, isLoading, error }: HotelSuggestionsProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error Fetching Hotels</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!hotels) {
    return null; // Don't show anything if there are no hotels to display and no loading/error state
  }
  
  if (hotels.length === 0) {
      return (
        <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>No Hotels Found</AlertTitle>
            <AlertDescription>We couldn't find any hotels for the selected destination. Please try another city.</AlertDescription>
        </Alert>
      )
  }

  return (
    <Card className="mt-6">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
                <Hotel className="h-6 w-6 text-primary" />
                Hotel Suggestions
            </CardTitle>
        </CardHeader>
        <CardContent>
             <ul className="space-y-2 text-muted-foreground">
                {hotels.map((item, index) => (
                    <li key={index} className="p-2 bg-muted/50 rounded-md">{item.name} - {item.price} ({item.type})</li>
                ))}
            </ul>
        </CardContent>
    </Card>
  );
}


const LoadingSkeleton = () => (
  <div className="space-y-4 mt-6">
    <Skeleton className="h-8 w-1/2" />
    <div className="space-y-2">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  </div>
);
