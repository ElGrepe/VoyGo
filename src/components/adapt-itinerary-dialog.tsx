
"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Spinner } from './ui/spinner';
import { handleAdaptItinerary } from '@/app/actions';
import type { ItineraryDay } from '@/lib/types';
import { Sparkles, Wand2 } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

type AdaptItineraryDialogProps = {
  day: ItineraryDay;
};

export default function AdaptItineraryDialog({ day }: AdaptItineraryDialogProps) {
  const [weather, setWeather] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ adaptedItinerary: string, reason: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { t, language } = useLanguage();

  const currentItinerary = `
    Title: ${day.title}
    Activities: ${day.activities.join(', ')}
    Food: ${day.food.join(', ')}
    Transport: ${day.transport.join(', ')}
  `;

  const handleAdapt = async () => {
    if (!weather) {
      setError(t('adapt_weather_error'));
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    // This is where we get the user preferences from the form.
    // In a real app, you would pass the actual preferences from the initial form.
    // For this example, we'll retrieve it from localStorage or a state management solution.
    // As a placeholder, we're using a mock value.
    const userPreferences = localStorage.getItem('voyai-preferences') || 'No specific preferences provided.';


    const response = await handleAdaptItinerary({
      itinerary: currentItinerary,
      weather,
      location: 'User\'s current location', // This could be made dynamic in a real app
      preferences: userPreferences,
      language: language,
    });

    if (response.error) {
      setError(response.error);
    } else {
      setResult({ adaptedItinerary: response.adaptedItinerary!, reason: response.reason! });
    }
    setIsLoading(false);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Reset state on close
      setWeather('');
      setResult(null);
      setError(null);
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          {t('adapt_button')}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{t('adapt_title')}</DialogTitle>
          <DialogDescription>
            {t('adapt_description_1')} {day.day}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="weather" className="text-right">
              {t('adapt_weather_label')}
            </Label>
            <Select onValueChange={setWeather} value={weather}>
              <SelectTrigger id="weather" className="col-span-3">
                <SelectValue placeholder={t('adapt_weather_placeholder')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Rainy">{t('adapt_weather_rainy')}</SelectItem>
                <SelectItem value="Sunny">{t('adapt_weather_sunny')}</SelectItem>
                <SelectItem value="Cold">{t('adapt_weather_cold')}</SelectItem>
                <SelectItem value="Hot">{t('adapt_weather_hot')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        </div>

        {isLoading && <Spinner className="w-8 h-8"/>}

        {result && (
          <Alert>
             <Sparkles className="h-4 w-4" />
            <AlertTitle className="font-headline">{t('adapt_result_title')}</AlertTitle>
            <AlertDescription className="space-y-2">
              <p><strong>{t('adapt_result_reason')}:</strong> {result.reason}</p>
              <p><strong>{t('adapt_result_new_plan')}:</strong> {result.adaptedItinerary}</p>
            </AlertDescription>
          </Alert>
        )}

        <DialogFooter>
          <Button onClick={handleAdapt} disabled={isLoading || !weather}>
            {isLoading ? t('adapt_adapting_button') : t('adapt_get_suggestion_button')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
