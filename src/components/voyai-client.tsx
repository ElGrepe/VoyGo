"use client";

import { useState, useRef } from "react";
import ItineraryForm from '@/components/itinerary-form';
import ItineraryDisplay from '@/components/itinerary-display';
import { Globe, Languages, PlusCircle, User } from 'lucide-react';
import type { GeneratePersonalizedItineraryInput, GeneratePersonalizedItineraryOutput } from "@/ai/flows/generate-personalized-itinerary";
import { handleGenerateItinerary } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { LanguageProvider, useLanguage } from "@/context/language-context";
import TourGuideChat from "./tour-guide-chat";
import Link from "next/link";

function VoyaiApp() {
  const [itinerary, setItinerary] = useState<GeneratePersonalizedItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { setLanguage, t, language } = useLanguage();
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (data: Omit<GeneratePersonalizedItineraryInput, 'language'>) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    
    // The Zod validation is now handled client-side in the form component.
    const result = await handleGenerateItinerary({ ...data, language });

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Globe className="h-7 w-7 mr-2 text-primary" />
            <span className="font-bold text-2xl font-headline text-primary">VoyAI</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/profile">
              <Button variant="ghost" size="icon">
                <User />
                <span className="sr-only">Profile</span>
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Languages />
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
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-28 bg-card shadow-sm">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="inline-flex items-center gap-4">
                 <Globe className="h-16 w-16 text-primary" />
                 <h1 className="text-6xl font-bold tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl/none font-headline">
                    VoyAI
                 </h1>
              </div>
              <p className="text-lg text-muted-foreground md:text-xl">
                 Your Personal AI Travel Agent
              </p>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                {t('hero_subtitle')}
              </p>
            </div>
          </div>
        </section>
        
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {!itinerary && !isLoading && (
              <div className="lg:col-span-4 sticky top-20">
                <ItineraryForm onGenerate={handleGenerate} isLoading={isLoading} />
              </div>
            )}
            
            <div ref={resultsRef} className={itinerary || isLoading ? "lg:col-span-12" : "lg:col-span-8"}>
               {itinerary && !isLoading && (
                 <div className="mb-8 text-center">
                    <Button onClick={handleNewTrip} size="lg">
                      <PlusCircle className="mr-2 h-5 w-5" />
                      {t('form_new_trip_button')}
                    </Button>
                  </div>
               )}
              <ItineraryDisplay itinerary={itinerary} isLoading={isLoading} error={error} />
            </div>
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

export default function VoyaiClient() {
  return (
    <LanguageProvider>
      <VoyaiApp />
    </LanguageProvider>
  )
}
