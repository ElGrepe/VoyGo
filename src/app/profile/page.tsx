
"use client";

import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import VoyCard from '@/components/voy-card';
import VoyBusiness from '@/components/voy-business';
import UpcomingTripCard from '@/components/upcoming-trip-card';
import { useEffect, useState } from 'react';

// Dynamically import the ProfileForm with SSR disabled
const ProfileForm = dynamic(() => import('@/components/profile-form'), {
    ssr: false,
    loading: () => <ProfileFormSkeleton />,
});

const ProfileFormSkeleton = () => (
    <Card className="shadow-lg bg-card">
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Travel Preferences</CardTitle>
            <CardDescription>
                Save your default preferences here to make trip planning even faster.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-10 w-full" />
            </div>
             <div className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-10 w-full" />
            </div>
             <div className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-24 w-full" />
            </div>
        </CardContent>
        <CardFooter className="flex justify-end">
            <Skeleton className="h-10 w-36" />
        </CardFooter>
    </Card>
)


export default function ProfilePage() {
  const { t } = useLanguage();
  const [hasPreferences, setHasPreferences] = useState(false);

  useEffect(() => {
    // This check runs on the client-side, where localStorage is available.
    if (localStorage.getItem('voyai-user-preferences')) {
      setHasPreferences(true);
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background-light text-foreground font-body">
         <header className="sticky top-0 z-50 w-full border-b bg-card">
            <div className="container flex h-14 items-center justify-between">
                <Link href="/" className="mr-4 flex items-center">
                    <User className="h-6 w-6 mr-2 text-primary" />
                    <span className="font-bold text-xl font-headline text-primary">{t('profile_page_title')}</span>
                </Link>
                <Link href="/">
                    <Button variant="outline">
                        {t('profile_back_button')}
                    </Button>
                </Link>
            </div>
        </header>
        <main className="flex-1">
            <div className="container mx-auto px-4 py-8 md:py-12">
                 <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight">{t('profile_main_title')}</h1>
                    <p className="text-lg text-muted-foreground mt-2">{t('profile_main_subtitle')}</p>
                 </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                         {hasPreferences && <UpcomingTripCard />}
                         <ProfileForm />
                    </div>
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
