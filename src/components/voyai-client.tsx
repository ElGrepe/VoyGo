
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Plane, Hotel, Bot, Map, User, Compass } from 'lucide-react';
import Link from "next/link";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { VoyLogo } from "./icons/voy-logo";
import TourGuideChat from "./tour-guide-chat";
import { PlaneIcon } from "./icons/plane-icon";
import ItineraryForm from "./itinerary-form";
import type { GeneratePersonalizedItineraryInput, GeneratePersonalizedItineraryOutput } from "@/ai/flows/generate-personalized-itinerary";
import { handleGenerateItinerary, handleGetHotelSuggestions } from "@/app/actions";
import { HotelSuggestion } from "@/services/travel-api";
import { Country } from "@/lib/countries";
import ItineraryDisplay from "./itinerary-display";
import { useToast } from "@/hooks/use-toast";

const FeatureCard = ({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href: string }) => (
    <Link href={href}>
      <Card className="text-center p-6 h-full hover:bg-muted transition-colors hover:shadow-lg">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-primary/10 rounded-full">
            {icon}
          </div>
        </div>
        <h3 className="font-bold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </Card>
    </Link>
);

const DestinationCard = ({ name, description, image, href }: { name: string, description: string, image: string, href: string }) => (
    <Link href={href}>
        <Card className="overflow-hidden group">
            <div className="relative h-80">
                <Image src={image} alt={name} layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-300"/>
            </div>
            <CardContent className="p-4">
                <h3 className="font-bold text-lg">{name}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    </Link>
)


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
  const resultsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleShowForm = () => {
    setShowItineraryForm(true);
    setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  const handleGenerate = async (data: Omit<GeneratePersonalizedItineraryInput, 'language' | 'currency'>) => {
    setIsLoading(true);
    setError(null);
    
    // Hardcoding language and currency for now
    const result = await handleGenerateItinerary({ ...data, language: 'en', currency: 'USD' });

    if (result.error) {
      setError(result.error);
      toast({
        variant: "destructive",
        title: 'Error',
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

    const result = await handleGetHotelSuggestions(destination, 'USD');
    
    if (result.error) {
        setHotelError(result.error);
        toast({ variant: "destructive", title: 'Error fetching hotels', description: result.error });
    } else if (result.hotels) {
        setHotelSuggestions(result.hotels);
    }
    setIsHotelLoading(false);
  }


  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <VoyLogo className="h-6 w-6" />
            <span className="font-bold text-xl hidden sm:inline-block">VoyGo</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
             {/* Future nav links can go here */}
          </nav>
          <div className="ml-auto flex items-center gap-4">
            <Link href="/profile">
                <Button variant="default">Sign In</Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
            {!itinerary && (
                <>
                <section className="py-12 md:py-24 text-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                        <div className="text-left">
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Travel made easy</h1>
                            <p className="text-lg text-muted-foreground mb-8">Plan and book your next trip with ease</p>
                            <Button size="lg" onClick={handleShowForm}>Get started</Button>
                        </div>
                        <div className="flex justify-center items-center">
                            <PlaneIcon className="w-48 h-48 text-primary/70"/>
                        </div>
                    </div>
                </section>

                { showItineraryForm && 
                    <section ref={formRef}>
                       <ItineraryForm 
                          onGenerate={handleGenerate} 
                          isLoading={isLoading} 
                          onFetchHotels={handleFetchHotels}
                          isHotelLoading={isHotelLoading}
                          allHotels={hotelSuggestions}
                          hotelError={hotelError}
                          onCountryChange={setSelectedCountryForImage}
                      />
                    </section>
                }

                <section className="py-16">
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <FeatureCard icon={<Plane className="w-6 h-6 text-primary"/>} title="Book Flights" description="Find the best deals on flights to your destination" href="/deals"/>
                        <FeatureCard icon={<Hotel className="w-6 h-6 text-primary"/>} title="Find Hotels" description="Choose from a wide selection of hotels worldwide" href="/"/>
                        <FeatureCard icon={<Bot className="w-6 h-6 text-primary"/>} title="Appäre AI" description="AI provides helps and recommendations for your trip" href="/dreamer"/>
                        <FeatureCard icon={<Map className="w-6 h-6 text-primary"/>} title="Track your trip" description="View your itinerary and receive travel updates" href="/profile"/>
                     </div>
                </section>
                
                <section className="py-16">
                    <h2 className="text-3xl font-bold text-center mb-8">Popular Destinations</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <DestinationCard 
                            name="Paris" 
                            description="Find the best deals on flights to your destination." 
                            image="https://placehold.co/600x800.png"
                            href="/"
                            data-ai-hint="Eiffel Tower sunset"
                        />
                        <DestinationCard 
                            name="Tokyo" 
                            description="Choose from a wide selection of hotels worldwide." 
                            image="https://placehold.co/600x800.png"
                            href="/"
                            data-ai-hint="Tokyo street night"
                        />
                        <DestinationCard 
                            name="New York" 
                            description="View your itinerary and receive travel updates." 
                            image="https://placehold.co/600x800.png"
                            href="/"
                            data-ai-hint="New York skyline"
                        />
                    </div>
                </section>
                </>
            )}

            <div ref={resultsRef} className="scroll-mt-24">
              {itinerary && <ItineraryDisplay itinerary={itinerary} isLoading={isLoading} error={error} />}
            </div>
        </div>
      </main>

      <footer className="py-6 md:px-8 md:py-0 bg-card mt-12">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by Voy. Your AI-powered travel partner.
          </p>
        </div>
      </footer>
      <TourGuideChat />
    </div>
  );
}
