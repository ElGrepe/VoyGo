
"use client";

import { useState, useRef } from "react";
import { Compass, User } from 'lucide-react';
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { VoyLogo } from "./icons/voy-logo";
import TourGuideChat from "./tour-guide-chat";
import ItineraryForm from "./itinerary-form";
import type { GeneratePersonalizedItineraryInput, GeneratePersonalizedItineraryOutput } from "@/ai/flows/generate-personalized-itinerary";
import { handleGenerateItinerary, handleGetHotelSuggestions } from "@/app/actions";
import { HotelSuggestion } from "@/services/travel-api";
import { Country } from "@/lib/countries";
import ItineraryDisplay from "./itinerary-display";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/language-context";
import { ThemeToggle } from "./theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages, CircleDollarSign } from 'lucide-react';
import { useCurrency } from "@/context/currency-context";


export default function VoyaiClient() {
  const { t, language, setLanguage } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const [itinerary, setItinerary] = useState<GeneratePersonalizedItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [hotelSuggestions, setHotelSuggestions] = useState<HotelSuggestion[] | null>(null);
  const [isHotelLoading, setIsHotelLoading] = useState(false);
  const [hotelError, setHotelError] = useState<string | null>(null);
  const [selectedCountryForImage, setSelectedCountryForImage] = useState<Country | null>(null);

  const { toast } = useToast();
  const resultsRef = useRef<HTMLDivElement>(null);
  
  const handleGenerate = async (data: Omit<GeneratePersonalizedItineraryInput, 'language' | 'currency'>) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    
    const result = await handleGenerateItinerary({ ...data, language: language, currency: currency });

    if (result.error) {
      setError(result.error);
      toast({
        variant: "destructive",
        title: t('error_title'),
        description: result.error,
      });
    } else if (result.itinerary) {
      setItinerary(result.itinerary);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100)
    }
    
    setIsLoading(false);
  };
   const handleFetchHotels = async (destination: string) => {
    setIsHotelLoading(true);
    setHotelError(null);
    setHotelSuggestions(null);

    const result = await handleGetHotelSuggestions(destination, currency);
    
    if (result.error) {
        setHotelError(result.error);
        toast({ variant: "destructive", title: t('toast_hotel_error_title'), description: result.error });
    } else if (result.hotels) {
        setHotelSuggestions(result.hotels);
    }
    setIsHotelLoading(false);
  }

  const handleNewTrip = () => {
    setItinerary(null);
    setError(null);
    setHotelSuggestions(null);
    setHotelError(null);
    setSelectedCountryForImage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-light text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <VoyLogo className="h-6 w-6" />
            <span className="font-bold text-xl hidden sm:inline-block font-headline">Voy</span>
          </Link>
          <nav className="flex-1 items-center space-x-1 hidden md:flex">
             <Link href="/deals">
                <Button variant="ghost">{t('ai_price_hunter_button')}</Button>
             </Link>
             <Link href="/dreamer">
                <Button variant="ghost">{t('dream_explorer_button')}</Button>
             </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <CircleDollarSign className="h-5 w-5" />
                        <span className="sr-only">Change currency</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setCurrency('USD')}>USD</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setCurrency('EUR')}>EUR</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setCurrency('JPY')}>JPY</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setCurrency('MXN')}>MXN</DropdownMenuItem>
                </DropdownMenuContent>
             </DropdownMenu>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Languages className="h-5 w-5" />
                        <span className="sr-only">Change language</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage('es')}>Español</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage('fr')}>Français</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage('de')}>Deutsch</DropdownMenuItem>
                </DropdownMenuContent>
             </DropdownMenu>
            <Link href="/profile">
               <Button variant="outline" className="hidden md:flex items-center gap-2">
                 <User className="h-4 w-4" />
                 <span>{t('header_my_wallet')}</span>
               </Button>
            </Link>
             <Link href="/profile">
              <Button variant="ghost" size="icon" className="md:hidden">
                <User className="h-5 w-5" />
                <span className="sr-only">Profile</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className={`grid grid-cols-1 ${itinerary ? 'lg:grid-cols-1' : 'lg:grid-cols-2'} gap-12 items-start`}>
                {itinerary ? (
                     <div className="lg:sticky lg:top-24">
                       <Card className="shadow-xl bg-card">
                           <CardHeader>
                               <CardTitle className="font-headline text-3xl flex items-center gap-2">
                                  <Compass className="text-primary"/>
                                  {t('your_trip_title')}
                               </CardTitle>
                               <CardDescription>
                                {t('form_step_generic_desc')}
                               </CardDescription>
                           </CardHeader>
                           <CardContent>
                                 <div className="flex justify-center">
                                    <Button onClick={handleNewTrip} className="w-full" variant="primary">{t('form_new_trip_button')}</Button>
                                 </div>
                           </CardContent>
                       </Card>
                    </div>
                ) : (
                    <>
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">{t('form_title')}</h1>
                            <p className="text-lg text-muted-foreground">{t('form_step1_desc')}</p>
                            <ItineraryForm 
                                onGenerate={handleGenerate} 
                                isLoading={isLoading} 
                                onFetchHotels={handleFetchHotels}
                                isHotelLoading={isHotelLoading}
                                allHotels={hotelSuggestions}
                                hotelError={hotelError}
                                onCountryChange={setSelectedCountryForImage}
                            />
                        </div>
                        <div className="hidden lg:block sticky top-24">
                           <div className="w-full aspect-square rounded-2xl bg-card overflow-hidden shadow-2xl">
                               <Image 
                                   src={selectedCountryForImage?.image || "https://placehold.co/600x600.png"} 
                                   alt={selectedCountryForImage ? t(selectedCountryForImage.nameKey) : "Travel destination"}
                                   width={600}
                                   height={600}
                                   className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                                   key={selectedCountryForImage?.code || 'default'}
                                   data-ai-hint={selectedCountryForImage ? `${t(selectedCountryForImage.nameKey)} landscape` : "travel"}
                               />
                           </div>
                        </div>
                    </>
                )}
                
                <div ref={resultsRef} className={`scroll-mt-24 ${itinerary ? 'lg:col-span-1' : 'lg:col-span-2'}`}>
                  <ItineraryDisplay itinerary={itinerary} isLoading={isLoading} error={error} />
                </div>
            </div>
        </div>
      </main>

      <footer className="py-6 md:px-8 md:py-0 bg-card/50 mt-12">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            {t('footer_text')}
          </p>
        </div>
      </footer>
      <TourGuideChat />
    </div>
  );
}

    