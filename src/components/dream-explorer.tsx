
"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { handleGenerateDreamDestination } from '@/app/actions';
import { GenerateDreamDestinationOutput } from '@/ai/flows/generate-dream-destination';
import { useLanguage } from '@/context/language-context';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { ArrowLeft, Lightbulb, MapPin, RefreshCw, AlertTriangle, Sparkles } from 'lucide-react';
import { VoyLogo } from './icons/voy-logo';

export default function DreamExplorer() {
  const [destination, setDestination] = useState<GenerateDreamDestinationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();

  const fetchDestination = async () => {
    setIsLoading(true);
    setError(null);
    const result = await handleGenerateDreamDestination();
    if (result.error) {
      setError(result.error);
    } else if (result.destination) {
      setDestination(result.destination);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchDestination();
  }, []);

  return (
    <div className="relative min-h-screen w-full font-body text-white bg-background-light">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        {isLoading ? (
          <Skeleton className="h-full w-full bg-slate-900" />
        ) : (
          destination && (
            <Image
              key={destination.location}
              src={destination.image}
              alt={destination.location}
              layout="fill"
              objectFit="cover"
              className="animate-in fade-in-50 duration-1000"
            />
          )
        )}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 w-full">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/images/Voylogo.png" alt="VoyGo Logo" width={40} height={40} />
            <span className="font-bold text-2xl font-headline tracking-tighter">VoyGo</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('dreamer_back_button')}
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
        <div className="w-full max-w-4xl">
            {isLoading && <LoadingState />}
            {error && <ErrorState message={error} onRetry={fetchDestination} />}
            {!isLoading && !error && destination && (
                <DestinationCard destination={destination} onDreamAgain={fetchDestination} />
            )}
        </div>
      </main>
    </div>
  );
}

const LoadingState = () => {
    const { t } = useLanguage();
    return (
        <Card className="bg-black/50 border-white/20 text-center animate-pulse">
            <CardHeader>
                <CardTitle className="text-3xl font-headline">{t('dreamer_generating_title')}</CardTitle>
                <CardDescription className="text-white/70">{t('dreamer_generating_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-1/3 mx-auto" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-4 w-1/4 mx-auto" />
                <Skeleton className="h-24 w-full" />
            </CardContent>
        </Card>
    )
}

const ErrorState = ({ message, onRetry }: { message: string, onRetry: () => void }) => {
    const { t } = useLanguage();
    return (
         <Alert variant="destructive" className="bg-destructive/80 border-white/20 text-destructive-foreground max-w-lg mx-auto">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>{t('dreamer_error_title')}</AlertTitle>
          <AlertDescription>
              {t('dreamer_error_desc')}
              <Button onClick={onRetry} variant="secondary" className="mt-4 w-full">
                  <RefreshCw className="mr-2 h-4 w-4"/> Try Again
              </Button>
          </AlertDescription>
        </Alert>
    )
}

const DestinationCard = ({ destination, onDreamAgain }: { destination: GenerateDreamDestinationOutput, onDreamAgain: () => void }) => {
    const { t } = useLanguage();
    return (
        <Card className="bg-black/40 border-white/20 backdrop-blur-lg animate-in fade-in-50 slide-in-from-bottom-10 duration-700">
            <CardHeader className="text-center">
                <div className="flex items-center justify-center gap-2 text-xl font-semibold text-white/80">
                   <MapPin className="h-5 w-5"/> {destination.location}
                </div>
                <CardTitle className="text-4xl md:text-5xl font-headline text-white pt-2">{destination.location.split(',')[0]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
                <p className="text-center text-lg text-white/90 leading-relaxed">{destination.description}</p>
                
                <div className="space-y-4">
                    <h3 className="text-center text-xl font-bold font-headline flex items-center justify-center gap-2"><Lightbulb /> {t('dreamer_fun_facts_title')}</h3>
                    <ul className="space-y-2 list-inside text-center">
                        {destination.funFacts.map((fact, index) => (
                            <li key={index} className="text-white/80">{fact}</li>
                        ))}
                    </ul>
                </div>

                <div className="text-center pt-4">
                    <Button onClick={onDreamAgain} variant="duo" size="lg">
                        <Sparkles className="mr-2 h-5 w-5"/>
                        {t('dreamer_dream_again_button')}
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
