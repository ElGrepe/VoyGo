import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MountainIcon, PlaneIcon, CompassIcon } from 'lucide-react';
import Image from 'next/image';

const destinations = [
  {
    name: 'Kyoto, Japan',
    image: 'https://picsum.photos/600/400?random=1',
    hint: 'temples cherry',
  },
  {
    name: 'Amalfi Coast, Italy',
    image: 'https://picsum.photos/600/400?random=2',
    hint: 'cliffs sea',
  },
  {
    name: 'Patagonia, Chile',
    image: 'https://picsum.photos/600/400?random=3',
    hint: 'mountains glaciers',
  },
];

export default function VoyaiContent() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Craft Your Perfect Journey with AI
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    VoyAI is your intelligent travel planner. Simply tell us
                    your interests, and we&apos;ll generate a personalized
                    itinerary just for you.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/planner">
                    <Button size="lg">Start Planning Now</Button>
                  </Link>
                </div>
              </div>
              <Image
                src="https://picsum.photos/600/400"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="travel planning"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Why Choose VoyAI?
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our AI-powered platform takes the hassle out of travel
                  planning, creating personalized itineraries that match your unique interests.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="grid gap-1">
                <PlaneIcon className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Personalized Itineraries</h3>
                <p className="text-muted-foreground">
                  Get a custom-made travel plan based on your interests,
                  budget, and travel style.
                </p>
              </div>
              <div className="grid gap-1">
                <CompassIcon className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Smart Recommendations</h3>
                <p className="text-muted-foreground">
                  Discover hidden gems and must-see attractions with our
                  AI-driven suggestions.
                </p>
              </div>
              <div className="grid gap-1">
                <MountainIcon className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Effortless Planning</h3>
                <p className="text-muted-foreground">
                  Save time and effort. Let our AI handle the details so you
                  can focus on the adventure.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="destinations" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Featured Destinations
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Get inspired for your next trip. Click on a destination to
                  start planning.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              {destinations.map((dest) => (
                <Link
                  key={dest.name}
                  href={`/planner?destination=${encodeURIComponent(dest.name)}`}
                >
                  <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <Image
                        src={dest.image}
                        width="600"
                        height="400"
                        alt={dest.name}
                        data-ai-hint={dest.hint}
                        className="rounded-t-lg object-cover w-full aspect-video"
                      />
                    </CardHeader>
                    <CardContent>
                      <CardTitle>{dest.name}</CardTitle>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; 2024 VoyAI. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Terms of Service
          </Link>
          <Link
            href="#"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
