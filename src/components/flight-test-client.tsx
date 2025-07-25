"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { handleGetFlightSuggestionsForTest } from '@/app/actions';
import { Spinner } from './ui/spinner';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Plane, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

interface Flight {
  airline: string;
  price: string;
  details: string;
}

export default function FlightTestClient() {
  const [origin, setOrigin] = useState('LAX');
  const [destination, setDestination] = useState('JFK');
  const [date, setDate] = useState('2024-12-25');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setIsLoading(true);
    setError(null);
    setFlights([]);
    const result = await handleGetFlightSuggestionsForTest(origin, destination, date);
    if (result.error) {
      setError(result.error);
    } else if (result.flights) {
      setFlights(result.flights);
    }
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary flex items-center gap-2">
            <Plane /> Flight API Test Page
        </h1>
        <Link href="/">
            <Button variant="outline">Back to Home</Button>
        </Link>
      </header>
      
      <Card>
        <CardHeader>
          <CardTitle>Search for Flights</CardTitle>
          <CardDescription>Use this form to test the Sky Scrapper flight API.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="origin">Origin (e.g., LAX)</Label>
              <Input id="origin" value={origin} onChange={(e) => setOrigin(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="destination">Destination (e.g., JFK)</Label>
              <Input id="destination" value={destination} onChange={(e) => setDestination(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date (YYYY-MM-DD)</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleSearch} disabled={isLoading}>
            {isLoading ? <Spinner /> : 'Search Flights'}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive" className="mt-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {flights.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Flight Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {flights.map((flight, index) => (
                <li key={index} className="p-2 bg-muted rounded-md">
                  <strong>{flight.airline}</strong> - {flight.price} ({flight.details})
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
