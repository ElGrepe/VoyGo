
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ItineraryForm from "@/components/itinerary-form";
import ItineraryDisplay from "@/components/itinerary-display";
import { Button } from "@/components/ui/button";
import { handleGenerateItinerary, handleGetHotelSuggestions } from "@/app/actions";
import type { GeneratePersonalizedItineraryInput, GeneratePersonalizedItineraryOutput } from "@/ai/flows/generate-personalized-itinerary";
import type { HotelSuggestion } from "@/services/travel-api";
import { useLanguage } from "@/context/language-context";
import { Country } from "@/lib/countries";
import TourGuideChat from "./tour-guide-chat";
import Link from "next/link";
import PriceInfoDialog from "./price-info-dialog";

export default function PlannerClient() {
    const [itinerary, setItinerary] = useState<GeneratePersonalizedItineraryOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isHotelLoading, setIsHotelLoading] = useState(false);
    const [hotelError, setHotelError] = useState<string | null>(null);
    const [allHotels, setAllHotels] = useState<HotelSuggestion[] | null>(null);
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [showPriceInfo, setShowPriceInfo] = useState(false);
    
    const { language, t } = useLanguage();

    useEffect(() => {
        // In a real app, you'd check if the user has seen this before
        // For this demo, we'll just show it on mount.
        const timer = setTimeout(() => {
            setShowPriceInfo(true);
        }, 1000); // Show after 1 second
        
        return () => clearTimeout(timer);
    }, []);

    const handleGenerate = async (data: Omit<GeneratePersonalizedItineraryInput, 'language' | 'currency'>) => {
        setIsLoading(true);
        setError(null);
        setItinerary(null);
        
        const countryCurrency = selectedCountry?.currency || 'USD';

        const result = await handleGenerateItinerary({ ...data, language: language, currency: countryCurrency });
        if (result.error) {
            setError(result.error);
        } else {
            setItinerary(result.itinerary!);
        }
        setIsLoading(false);
    };

    const handleFetchHotels = async (destination: string) => {
        setIsHotelLoading(true);
        setHotelError(null);
        setAllHotels(null);

        const countryCurrency = selectedCountry?.currency || 'USD';
        
        const result = await handleGetHotelSuggestions(destination, countryCurrency);
        if (result.error) {
            setHotelError(result.error);
        } else {
            setAllHotels(result.hotels!);
        }
        setIsHotelLoading(false);
    };

    const handleNewTrip = () => {
        setItinerary(null);
        setError(null);
        setAllHotels(null);
        setSelectedCountry(null);
    }

  return (
    <div className="relative min-h-screen font-body bg-background-light">
      <PriceInfoDialog open={showPriceInfo} onOpenChange={setShowPriceInfo} />
      <header className="sticky top-0 z-50 w-full border-b bg-card">
            <div className="container flex h-14 items-center justify-between">
                <Link href="/" className="mr-4 flex items-center gap-2">
                    <Image src="/images/Voylogo.png" alt="VoyGo Logo" width={40} height={40} className="h-10 w-10" />
                    <span className="font-bold text-xl font-headline text-primary">VoyGo</span>
                </Link>
                <Link href="/profile">
                    <Button variant="outline">
                        {t('profile_page_title')}
                    </Button>
                </Link>
            </div>
        </header>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3">
                <div className="p-6 bg-card rounded-lg shadow-xl border">
                    {itinerary ? (
                         <div className="text-center">
                            <h2 className="text-2xl font-bold font-headline mb-4">{t('your_trip_title')}</h2>
                            <Button onClick={handleNewTrip} className="w-full" variant="outline">{t('form_new_trip_button')}</Button>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold font-headline">{t('form_title')}</h2>
                            <p className="text-muted-foreground text-sm mt-1 mb-6">{t('form_step1_desc')}</p>
                            <ItineraryForm 
                                onGenerate={handleGenerate} 
                                isLoading={isLoading}
                                onFetchHotels={handleFetchHotels}
                                isHotelLoading={isHotelLoading}
                                allHotels={allHotels}
                                hotelError={hotelError}
                                onCountryChange={setSelectedCountry}
                            />
                        </>
                    )}
                </div>
            </div>
            <div className="lg:col-span-8 xl:col-span-9">
                 <ItineraryDisplay 
                    itinerary={itinerary} 
                    isLoading={isLoading} 
                    error={error}
                />
            </div>
        </div>
      </div>
      <TourGuideChat />
    </div>
  );
}
