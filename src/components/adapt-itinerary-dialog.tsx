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
import type { ItineraryDay } from '@/lib/parser';
import { Sparkles, Wand2 } from 'lucide-react';

type AdaptItineraryDialogProps = {
  day: ItineraryDay;
};

export default function AdaptItineraryDialog({ day }: AdaptItineraryDialogProps) {
  const [weather, setWeather] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ adaptedItinerary: string, reason: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const currentItinerary = `
    Title: ${day.title}
    Activities: ${day.activities.join(', ')}
    Food: ${day.food.join(', ')}
    Transport: ${day.transport.join(', ')}
  `;

  const handleAdapt = async () => {
    if (!weather) {
      setError("Please select a weather condition.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await handleAdaptItinerary({
      itinerary: currentItinerary,
      weather,
      location: 'User\'s current location', // Mocked location
      preferences: 'User preferences from form', // Mocked preferences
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
          Adapt this day
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Adapt Your Day</DialogTitle>
          <DialogDescription>
            Unexpected changes? Let's find an alternative for Day {day.day}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="weather" className="text-right">
              Weather
            </Label>
            <Select onValueChange={setWeather} value={weather}>
              <SelectTrigger id="weather" className="col-span-3">
                <SelectValue placeholder="Select current weather" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Rainy">Rainy</SelectItem>
                <SelectItem value="Sunny">Sunny</SelectItem>
                <SelectItem value="Cold">Cold</SelectItem>
                <SelectItem value="Hot">Hot</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        </div>

        {isLoading && <Spinner className="w-8 h-8"/>}

        {result && (
          <Alert>
             <Sparkles className="h-4 w-4" />
            <AlertTitle className="font-headline">New Suggestion!</AlertTitle>
            <AlertDescription className="space-y-2">
              <p><strong>Reason:</strong> {result.reason}</p>
              <p><strong>New Plan:</strong> {result.adaptedItinerary}</p>
            </AlertDescription>
          </Alert>
        )}

        <DialogFooter>
          <Button onClick={handleAdapt} disabled={isLoading || !weather}>
            {isLoading ? 'Adapting...' : 'Get Suggestion'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
