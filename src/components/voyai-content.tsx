import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Plane, Hotel, Utensils, Compass } from 'lucide-react';
import Image from 'next/image';

const destinations = [
  { name: 'Tokyo', image: 'https://picsum.photos/400/300?random=1', hint: 'cherry blossom' },
  { name: 'Rome', image: 'https://picsum.photos/400/300?random=2', hint: 'ancient colosseum' },
  { name: 'Paris', image: 'https://picsum.photos/400/300?random=3', hint: 'eiffel tower' },
];

export default function VoyaiContent() {
  return (
    <div className="flex flex-col items-center justify-center bg-background text-foreground">
      {/* Hero Section */}
      <section className="w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl">
            VoyAI: Your Personal AI Travel Agent
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            Tell us your dreams, we'll handle the details. Create personalized travel itineraries in seconds.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/planner">Start Planning Your Trip</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold text-primary">How It Works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary/20 p-4">
                <Compass className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Tell Us Your Preferences</h3>
              <p className="mt-2 text-muted-foreground">Budget, interests, dates, and travel style.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary/20 p-4">
                <Plane className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">AI-Powered Itinerary</h3>
              <p className="mt-2 text-muted-foreground">Our AI generates a day-by-day plan for you.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary/20 p-4">
                <Hotel className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Customize & Refine</h3>
              <p className="mt-2 text-muted-foreground">Adjust activities, hotels, and restaurants.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary/20 p-4">
                <Utensils className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Book & Enjoy</h3>
              <p className="mt-2 text-muted-foreground">Get booking links and enjoy your perfect trip.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="w-full bg-primary/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold text-primary">Popular Destinations</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {destinations.map((dest) => (
              <Card key={dest.name} className="overflow-hidden">
                <CardHeader className="p-0">
                   <Image src={dest.image} alt={dest.name} width={400} height={300} className="w-full h-auto" data-ai-hint={dest.hint} />
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle>{dest.name}</CardTitle>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/planner?destination=${encodeURIComponent(dest.name)}`}>Plan a trip to {dest.name}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
