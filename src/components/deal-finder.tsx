
"use client";

import { useState } from 'react';
import { handleFindTravelDeal } from '@/app/actions';
import { FindTravelDealInput, FindTravelDealOutput } from '@/app/actions';
import { useLanguage } from '@/context/language-context';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { ArrowLeft, Bot, Sparkles, AlertTriangle, Search, Plane, Hotel } from 'lucide-react';
import { Spinner } from './ui/spinner';
import Link from 'next/link';

export default function DealFinder() {
  const [deal, setDeal] = useState<FindTravelDealOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const { t, language } = useLanguage();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setError(null);
    setDeal(null);

    const result = await handleFindTravelDeal({ query, language });
    if (result.error) {
      setError(result.error);
    } else if (result.deal) {
      setDeal(result.deal);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-primary/5 to-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl font-headline text-primary">Voy Price Hunter</span>
          </div>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('profile_back_button')}
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <Card className="max-w-2xl mx-auto shadow-2xl rounded-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Bot className="h-8 w-8 text-primary" />
              </div>
            </div>
            <CardTitle className="font-headline text-3xl">AI Deal Hunter</CardTitle>
            <CardDescription>
              Tell me what you're looking for, and I'll find the best travel deal for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., A cheap beach trip for the September long weekend"
                className="min-h-[100px] text-base"
                disabled={isLoading}
              />
            </div>
            <Button onClick={handleSearch} disabled={isLoading || !query.trim()} className="w-full text-lg py-6" variant="duo">
              {isLoading ? <Spinner /> : <><Search className="mr-2"/> Find My Deal</>}
            </Button>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="flex justify-center mt-8">
            <Spinner className="h-10 w-10"/>
          </div>
        )}

        {error && (
            <Alert variant="destructive" className="mt-8 max-w-2xl mx-auto">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Search Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {deal && (
          <Card className="mt-8 max-w-2xl mx-auto animate-in fade-in-50 slide-in-from-bottom-10 duration-500 shadow-xl rounded-2xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">I found a deal for you!</CardTitle>
              <CardDescription>{deal.reason}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <h3 className="font-bold text-lg text-primary">{deal.destination}</h3>
                    <p className="font-bold text-2xl mt-1">{deal.price}</p>
                    <p className="text-sm text-muted-foreground mt-2">{deal.details}</p>
               </div>
               <div className="flex items-center gap-4 text-sm">
                    {deal.includes.includes('Flight') && <div className="flex items-center gap-1.5"><Plane className="h-4 w-4 text-muted-foreground"/> Flight</div>}
                    {deal.includes.includes('Hotel') && <div className="flex items-center gap-1.5"><Hotel className="h-4 w-4 text-muted-foreground"/> Hotel</div>}
               </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full" variant="duo">Book Now</Button>
            </CardFooter>
          </Card>
        )}

      </main>
    </div>
  );
}
