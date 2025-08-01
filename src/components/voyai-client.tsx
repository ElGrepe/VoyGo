
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import ItineraryForm from '@/components/itinerary-form';
import ItineraryDisplay from '@/components/itinerary-display';
import { Languages, PlusCircle, User, DollarSign, Plane, CloudSun, Sparkles } from 'lucide-react';
import type { GeneratePersonalizedItineraryInput, GeneratePersonalizedItineraryOutput } from "@/ai/flows/generate-personalized-itinerary";
import { handleGenerateItinerary, handleGetHotelSuggestions } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { useLanguage } from "@/context/language-context";
import { useCurrency } from "@/context/currency-context";
import TourGuideChat from "./tour-guide-chat";
import Link from "next/link";
import { HotelSuggestion } from "@/services/travel-api";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Card } from "./ui/card";
import { VoyLogo } from "./icons/voy-logo";
import { Country } from "@/lib/countries";

export default function VoyaiClient() {
  const [itinerary, setItinerary] = useState<GeneratePersonalizedItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [hotelSuggestions, setHotelSuggestions] = useState<HotelSuggestion[] | null>(null);
  const [isHotelLoading, setIsHotelLoading] = useState(false);
  const [hotelError, setHotelError] = useState<string | null>(null);

  const [selectedCountryForImage, setSelectedCountryForImage] = useState<Country | null>(null);

  const { toast } = useToast();
  const { setLanguage, t, language } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const resultsRef = useRef<HTMLDivElement>(null);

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

  const handleGenerate = async (data: Omit<GeneratePersonalizedItineraryInput, 'language' | 'currency'>) => {
    setIsLoading(true);
    setError(null);
    
    const result = await handleGenerateItinerary({ ...data, language, currency });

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
  
  const handleNewTrip = () => {
    setItinerary(null);
    setError(null);
    setHotelSuggestions(null);
    setHotelError(null);
    setSelectedCountryForImage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <button onClick={handleNewTrip} className="mr-4 flex items-center cursor-pointer gap-2">
            <VoyLogo className="h-8 w-8" />
            <span className="font-bold text-2xl font-headline tracking-tighter">Voy</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link href="/deals">
                        <Button variant="ghost" size="icon">
                            <Sparkles />
                            <span className="sr-only">Price Hunter</span>
                        </Button>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>AI Price Hunter</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link href="/dreamer">
                        <Button variant="ghost" size="icon">
                            <CloudSun />
                            <span className="sr-only">{t('dreamer_tooltip')}</span>
                        </Button>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{t('dreamer_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link href="/flight-test">
                        <Button variant="ghost" size="icon">
                            <Plane />
                            <span className="sr-only">{t('flight_test_tooltip')}</span>
                        </Button>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{t('flight_test_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link href="/profile">
                        <Button variant="ghost" size="icon">
                            <User />
                            <span className="sr-only">{t('profile_tooltip')}</span>
                        </Button>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{t('profile_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
                 <Tooltip>
                    <TooltipTrigger asChild>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                            <DollarSign />
                            <span className="sr-only">{t('currency_tooltip')}</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setCurrency('USD')}>USD ($)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setCurrency('EUR')}>EUR (€)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setCurrency('MXN')}>MXN ($)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setCurrency('JPY')}>JPY (¥)</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{t('currency_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
                 <Tooltip>
                    <TooltipTrigger asChild>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                            <Languages />
                            <span className="sr-only">{t('language_tooltip')}</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLanguage('es')}>Español</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLanguage('fr')}>Français</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLanguage('de')}>Deutsch</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{t('language_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
            {!itinerary && (
                <section className="py-12 md:py-24">
                  <div className="container">
                     <Card className="p-8 grid md:grid-cols-2 gap-12 items-center overflow-hidden border-2 border-primary/10 shadow-xl rounded-2xl">
                       <div className="flex flex-col justify-center text-center md:text-left">
                          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-primary">{t('form_title')}</h1>
                          <p className="text-lg text-muted-foreground mb-8">{t('form_step1_desc')}</p>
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
                       <div className="hidden md:flex justify-center items-center">
                         <Image
                            key={selectedCountryForImage?.code || 'default'}
                            src={selectedCountryForImage?.image || "https://placehold.co/600x600.png"}
                            alt={selectedCountryForImage ? t(selectedCountryForImage.nameKey) : "An inspiring travel destination"}
                            width={500}
                            height={500}
                            className="rounded-2xl"
                            data-ai-hint={selectedCountryForImage ? `${t(selectedCountryForImage.nameKey)} landscape` : "travel landscape"}
                         />
                      </div>
                    </Card>
                  </div>
                </section>
            )}
           
            <div ref={resultsRef} className="scroll-mt-24">
                {itinerary && (
                     <>
                        <div className="flex justify-between items-center mb-8">
                             <h2 className="text-3xl font-bold tracking-tight font-headline">{t('your_trip_title')}</h2>
                             <Button onClick={handleNewTrip} variant="outline" size="sm">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                {t('form_new_trip_button')}
                            </Button>
                        </div>
                        <ItineraryDisplay itinerary={itinerary} isLoading={isLoading} error={error} />
                     </>
                )}
            </div>
        </div>
      </main>
      
      <footer className="py-6 md:px-8 md:py-0 bg-card mt-12">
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
