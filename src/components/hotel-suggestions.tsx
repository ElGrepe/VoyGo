
"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Hotel, AlertTriangle, Info, CheckCircle, Eye } from 'lucide-react';
import type { HotelSuggestion } from '@/services/travel-api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";
import HotelDetailsDialog from "./hotel-details-dialog";
import { useState } from "react";

type HotelSuggestionsProps = {
  allHotels: HotelSuggestion[] | null;
  selectedHotels: HotelSuggestion[];
  onHotelSelect: (hotel: HotelSuggestion) => void;
  isLoading: boolean;
  error: string | null;
};

export default function HotelSuggestions({ allHotels, selectedHotels, onHotelSelect, isLoading, error }: HotelSuggestionsProps) {
  const { t } = useLanguage();
  const [viewingHotel, setViewingHotel] = useState<HotelSuggestion | null>(null);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>{t('hotel_error_title')}</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!allHotels) {
    return null;
  }
  
  if (allHotels.length === 0) {
      return (
        <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>{t('hotel_no_results_title')}</AlertTitle>
            <AlertDescription>{t('hotel_no_results_desc')}</AlertDescription>
        </Alert>
      )
  }

  const isSelected = (hotel: HotelSuggestion) => {
    return selectedHotels.some(selected => selected.name === hotel.name);
  }

  return (
    <>
      {viewingHotel && (
          <HotelDetailsDialog 
              hotel={viewingHotel} 
              onOpenChange={() => setViewingHotel(null)}
              onHotelSelect={onHotelSelect}
              isSelected={isSelected(viewingHotel)}
          />
      )}
      <Card className="mt-6 bg-transparent shadow-none border-none">
          <CardHeader className="p-0 mb-4">
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <Hotel className="h-6 w-6 text-primary" />
                  {t('hotel_suggestions_title')}
              </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
               <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-4">
                  {allHotels.map((hotel, index) => (
                      <div
                          key={index}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setViewingHotel(hotel)}}
                          onClick={() => setViewingHotel(hotel)}
                          className={cn(
                              "p-4 rounded-xl border-2 text-left transition-all duration-200 relative group cursor-pointer",
                              isSelected(hotel)
                                  ? "border-primary bg-primary/10 shadow-lg scale-[1.02]"
                                  : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
                          )}
                      >
                          <div className="flex justify-between items-start">
                              <div className="space-y-1">
                                  <p className="font-semibold text-card-foreground">{hotel.name}</p>
                                  <p className="text-sm text-muted-foreground">{hotel.price}</p>
                                  <p className="text-xs text-muted-foreground pt-1">{hotel.type}</p>
                              </div>
                              {isSelected(hotel) && (
                                  <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                              )}
                          </div>
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                              <Eye className="h-8 w-8 text-white" />
                          </div>
                      </div>
                  ))}
              </div>
          </CardContent>
      </Card>
    </>
  );
}


const LoadingSkeleton = () => (
  <div className="space-y-4 mt-6">
    <Skeleton className="h-8 w-1/2" />
    <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-4">
      <Skeleton className="h-24 w-full rounded-xl" />
      <Skeleton className="h-24 w-full rounded-xl" />
      <Skeleton className="h-24 w-full rounded-xl" />
    </div>
  </div>
);
