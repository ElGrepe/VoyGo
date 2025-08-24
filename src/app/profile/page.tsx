import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import VoyCard from '@/components/voy-card';
import VoyBusiness from '@/components/voy-business';
import UpcomingTripCard from '@/components/upcoming-trip-card';
import ProfileClient from '@/components/profile-client';

// This is now a Server Component by default
export default function ProfilePage() {
  // `useLanguage` hook cannot be used directly in a Server Component.
  // We will handle translations in the client component or pass them as props if needed.
  // For simplicity, we will use static text for titles that are not dynamic.
  
  return (
    <div className="flex flex-col min-h-screen bg-background-light text-foreground font-body">
         <header className="sticky top-0 z-50 w-full border-b bg-card">
            <div className="container flex h-14 items-center justify-between">
                <Link href="/" className="mr-4 flex items-center">
                    <User className="h-6 w-6 mr-2 text-primary" />
                    {/* Using static text as this is a server component now */}
                    <span className="font-bold text-xl font-headline text-primary">My Profile</span>
                </Link>
                <Link href="/">
                    <Button variant="outline">
                        Back to Home
                    </Button>
                </Link>
            </div>
        </header>
        <main className="flex-1">
            <div className="container mx-auto px-4 py-8 md:py-12">
                 <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight">My VOY: Your Wallet & Personal Travel Panel</h1>
                    <p className="text-lg text-muted-foreground mt-2">Your travel command center. Everything you need to feel ready, safe, and excited for your next adventure.</p>
                 </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* The ProfileClient component will handle all client-side logic */}
                    <ProfileClient />
                    <div className="space-y-8">
                        <VoyCard />
                        <VoyBusiness />
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
}
