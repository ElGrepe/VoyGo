'use client';
import { useState, Suspense } from 'react';
import {
  ItineraryRequest,
  ItineraryResponse,
  planItinerary,
} from '@/ai/flows/planner-flow';
import ItineraryForm from './itinerary-form';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';

function PlannerClientContent() {
  const [itinerary, setItinerary] = useState<ItineraryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: ItineraryRequest) => {
    setIsLoading(true);
    setItinerary(null);
    try {
      const response = await planItinerary(data);
      if (response) {
        setItinerary(response);
      }
    } catch (error) {
      console.error('Failed to generate itinerary:', error);
      toast.error('Failed to generate itinerary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Plan Your Next Adventure</CardTitle>
            </CardHeader>
            <CardContent>
              <ItineraryForm onSubmit={handleSubmit} isSubmitting={isLoading} />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          {isLoading && (
            <Card>
              <CardContent className="p-6">
                <p>Generating your personalized itinerary...</p>
              </CardContent>
            </Card>
          )}
          {itinerary && (
            <Card>
              <CardHeader>
                <CardTitle>Your Itinerary for {itinerary.destination}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap font-sans">
                    {itinerary.itinerary}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PlannerClient() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PlannerClientContent />
        </Suspense>
    )
}
