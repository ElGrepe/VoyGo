
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import ItineraryForm from '@/components/itinerary-form';
import ItineraryDisplay from '@/components/itinerary-display';
import { Languages, PlusCircle, User, DollarSign, Plane, CloudSun, Sparkles, ArrowRight, Bot, Compass, Wallet } from 'lucide-react';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { VoyLogo } from "./icons/voy-logo";
import { Country } from "@/lib/countries";
import { ThemeToggle } from "./theme-toggle";

const FeatureCard = ({ icon, title, description, image, reverse = false }: { icon: React.ReactNode, title: string, description: string, image: string, reverse?: boolean }) => {
    return (
        <Card className="overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl">
            <div className={`grid md:grid-cols-2 items-center gap-6 md:gap-12 ${reverse ? 'md:grid-flow-col-dense' : ''}`}>
                <div className="p-8 md:p-10">
                    <div className="inline-block p-3 mb-4 bg-primary/10 rounded-full">
                        {icon}
                    </div>
                    <h3 className="text-2xl font-bold font-headline mb-3">{title}</h3>
                    <p className="text-muted-foreground">{description}</p>
                </div>
                 <div className={`h-64 md:h-full w-full ${reverse ? 'md:order-first' : ''}`}>
                    <Image
                        src={image}
                        alt={title}
                        width={600}
                        height={400}
                        className="object-cover w-full h-full"
                    />
                </div>
            </div>
        </Card>
    )
}

export default function VoyaiClient() {
  const [showItineraryForm, setShowItineraryForm] = useState(false);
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
  const formRef = useRef<HTMLDivElement>(null);

  const handleShowForm = () => {
    setShowItineraryForm(true);
    setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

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
    setShowItineraryForm(true);
    setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-card">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
             <Link href="/" className="mr-6 flex items-center space-x-2">
                <VoyLogo className="h-8 w-8" />
                <span className="font-bold text-2xl font-headline tracking-tighter hidden sm:inline-block text-foreground">Voy</span>
            </Link>
             <nav className="flex items-center space-x-2 text-sm font-medium">
                <Link href="/deals">
                  <Button variant="duo-secondary" size="sm">
                    <Sparkles className="sm:mr-2 h-4 w-4" />
                    <span className="hidden sm:inline">{t('ai_price_hunter_button')}</span>
                  </Button>
                </Link>
                <Link href="/dreamer">
                   <Button variant="duo-secondary" size="sm">
                     <CloudSun className="sm:mr-2 h-4 w-4" />
                     <span className="hidden sm:inline">{t('dream_explorer_button')}</span>
                   </Button>
                </Link>
                <Link href="/profile">
                   <Button variant="duo-secondary" size="sm">
                     <User className="sm:mr-2 h-4 w-4" />
                     <span className="hidden sm:inline">{t('header_my_wallet')}</span>
                   </Button>
                </Link>
             </nav>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <TooltipProvider>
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
            {!itinerary && !showItineraryForm && (
                <section className="text-center py-12 md:py-24">
                    <VoyLogo className="h-16 w-16 mx-auto mb-4"/>
                    <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 text-primary">Your AI Travel Companion</h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">Plan your trips with personalized itineraries, find the best deals, and explore dream destinations, all with the power of AI.</p>
                    <Button onClick={handleShowForm} size="lg" variant="duo">
                        Start Planning Your Trip <ArrowRight className="ml-2"/>
                    </Button>
                </section>
            )}

            {(showItineraryForm && !itinerary) && (
                <section ref={formRef} className="py-12 md:py-16 scroll-mt-20">
                  <div className="container">
                     <Card className="p-8 grid md:grid-cols-2 gap-12 items-center overflow-hidden border-2 border-primary/10 shadow-xl rounded-2xl bg-card">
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
            
            {!itinerary && !showItineraryForm && (
                 <section className="space-y-8 py-16">
                    <FeatureCard
                        icon={<Plane className="w-8 h-8 text-primary" />}
                        title="Personalized AI Itineraries"
                        description="Stop planning, start exploring. Our AI crafts unique travel plans based on your interests, budget, and mood. From packed adventures to relaxed getaways, get a plan that feels like it was made just for you."
                        image="https://placehold.co/600x400.png"
                        data-ai-hint="planning trip map"
                    />
                     <FeatureCard
                        icon={<Sparkles className="w-8 h-8 text-primary" />}
                        title="AI Price Hunter"
                        description="Looking for a deal? Tell our AI Price Hunter what you're dreaming of—like 'a cheap beach trip next month'—and it will scour the web to find you the perfect, budget-friendly package."
                        image="https://placehold.co/600x400.png"
                        data-ai-hint="woman celebrating cheap flight"
                        reverse
                    />
                     <FeatureCard
                        icon={<Compass className="w-8 h-8 text-primary" />}
                        title="Dream Explorer"
                        description="Feeling spontaneous? Let our AI generate a random, dream-like destination for you, complete with an evocative description, fun facts, and an AI-generated image to spark your wanderlust."
                        image="https://placehold.co/600x400.png"
                        data-ai-hint="fantasy travel landscape"
                    />
                    <FeatureCard
                        icon={<Wallet className="w-8 h-8 text-primary" />}
                        title="Your 'Mi VOY' Travel Wallet"
                        description="Your profile is more than just a profile. It's your travel command center with your tickets, check-ins, integrated VoyCard, and a travel journal to remember every moment."
                        image="https://placehold.co/600x400.png"
                        data-ai-hint="digital wallet phone"
                        reverse
                    />
                 </section>
            )}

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
