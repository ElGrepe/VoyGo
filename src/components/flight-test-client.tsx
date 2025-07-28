
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { handleGetFlightSuggestionsForTest } from '@/app/actions';
import { Spinner } from './ui/spinner';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Plane, AlertTriangle, Building, Globe } from 'lucide-react';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { countries, Country } from '@/lib/countries';
import { useLanguage } from '@/context/language-context';

interface Flight {
  airline: string;
  price: string;
  details: string;
}

export default function FlightTestClient() {
  const { t } = useLanguage();
  const [originCountry, setOriginCountry] = useState<Country | null>(null);
  const [originCity, setOriginCity] = useState('');
  const [destinationCountry, setDestinationCountry] = useState<Country | null>(null);
  const [destinationCity, setDestinationCity] = useState('');
  
  const [date, setDate] = useState('2024-12-25');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setIsLoading(true);
    setError(null);
    setFlights([]);
    
    const origin = `${originCity}, ${t(originCountry?.nameKey as any)}`;
    const destination = `${destinationCity}, ${t(destinationCountry?.nameKey as any)}`;

    const result = await handleGetFlightSuggestionsForTest(destination); // The test API is limited and works better with just destination city
    if (result.error) {
      setError(result.error);
    } else if (result.flights) {
      setFlights(result.flights);
    }
    setIsLoading(false);
  };
  
  const handleOriginCountryChange = (countryNameKey: string) => {
    const country = countries.find(c => c.nameKey === countryNameKey) || null;
    setOriginCountry(country);
    setOriginCity('');
  }

  const handleDestinationCountryChange = (countryNameKey: string) => {
    const country = countries.find(c => c.nameKey === countryNameKey) || null;
    setDestinationCountry(country);
    setDestinationCity('');
  }


  return (
    <div className="container mx-auto p-8 font-body">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Origin Selection */}
            <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-semibold text-lg">Origin</h3>
                <div className="space-y-2">
                    <Label htmlFor="origin-country">Country</Label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Select onValueChange={handleOriginCountryChange}>
                            <SelectTrigger className="pl-10">
                                <SelectValue placeholder={t('form_country_placeholder')} />
                            </SelectTrigger>
                            <SelectContent>
                                {countries.map(country => (
                                    <SelectItem key={country.code} value={country.nameKey}>{t(country.nameKey)}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 {originCountry && (
                    <div className="space-y-2">
                        <Label htmlFor="origin-city">City</Label>
                        <div className="relative">
                            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                             <Select onValueChange={setOriginCity} value={originCity}>
                                <SelectTrigger className="pl-10">
                                    <SelectValue placeholder={t('form_city_placeholder')} />
                                </SelectTrigger>
                                <SelectContent>
                                    {originCountry.cities.map(cityKey => (
                                        <SelectItem key={cityKey} value={cityKey}>{t(cityKey)}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}
            </div>
            {/* Destination Selection */}
             <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-semibold text-lg">Destination</h3>
                <div className="space-y-2">
                    <Label htmlFor="destination-country">Country</Label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Select onValueChange={handleDestinationCountryChange}>
                            <SelectTrigger className="pl-10">
                                <SelectValue placeholder={t('form_country_placeholder')} />
                            </SelectTrigger>
                            <SelectContent>
                                {countries.map(country => (
                                    <SelectItem key={country.code} value={country.nameKey}>{t(country.nameKey)}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 {destinationCountry && (
                    <div className="space-y-2">
                        <Label htmlFor="destination-city">City</Label>
                        <div className="relative">
                            <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                             <Select onValueChange={setDestinationCity} value={destinationCity}>
                                <SelectTrigger className="pl-10">
                                    <SelectValue placeholder={t('form_city_placeholder')} />
                                </SelectTrigger>
                                <SelectContent>
                                    {destinationCountry.cities.map(cityKey => (
                                        <SelectItem key={cityKey} value={cityKey}>{t(cityKey)}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}
            </div>
          </div>
          
          <div className="space-y-2 pt-4">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="max-w-xs"/>
          </div>

          <Button onClick={handleSearch} disabled={isLoading || !originCity || !destinationCity}>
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
            <CardTitle>Flight Results for {destinationCity}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {flights.map((flight, index) => (
                <li key={index} className="p-2 bg-muted rounded-md font-code">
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
