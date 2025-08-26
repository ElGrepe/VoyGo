'use client';

import { useState } from 'react';
import ItineraryForm from '@/components/itinerary-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUp, ArrowDown, ThumbsDown, ThumbsUp } from 'lucide-react';

// Mock response for demonstration
const mockItinerary = {
  tripTitle: '3-Day Adventure in Tokyo',
  days: [
    {
      day: 1,
      title: 'Arrival and Shibuya Crossing',
      activities: 'Arrive at Narita, check into hotel. Head to Shibuya to experience the famous crossing and Hachiko statue. Dinner at Ichiran Ramen.',
    },
    {
      day: 2,
      title: 'Culture and Tech',
      activities: 'Visit Senso-ji Temple in Asakusa. Explore Akihabara electric town for anime and gaming culture. Evening in Shinjuku, visit the Government Building for city views.',
    },
    {
      day: 3,
      title: 'Modern Art and Departure',
      activities: 'Morning at the Ghibli Museum (pre-booking essential). Last-minute souvenir shopping at Tokyo Station. Depart from Haneda.',
    },
  ],
};

type Itinerary = typeof mockItinerary;

export default function PlannerClient() {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: any) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    console.log('Generating itinerary for:', formData);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    // In a real app, you would make a fetch request to your AI backend
    // For now, we just use the mock data
    setItinerary(mockItinerary);
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-4xl">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-primary">
            Plan Your Dream Trip
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ItineraryForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive bg-destructive/10">
          <CardHeader>
            <CardTitle className="text-destructive">An Error Occurred</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      {itinerary && (
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-3xl font-bold text-primary">
              {itinerary.tripTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {itinerary.days.map((day) => (
              <Card key={day.day} className="overflow-hidden">
                <CardHeader className="bg-primary/10">
                  <CardTitle className="flex items-center justify-between text-xl">
                    <span>Day {day.day}: {day.title}</span>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <ThumbsUp className="h-5 w-5 text-green-500" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <ThumbsDown className="h-5 w-5 text-red-500" />
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <p>{day.activities}</p>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
