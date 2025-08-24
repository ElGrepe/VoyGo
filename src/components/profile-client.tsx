
"use client";

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from '@/components/ui/skeleton';
import UpcomingTripCard from '@/components/upcoming-trip-card';
import ProfileForm from '@/components/profile-form';

// The skeleton can remain here as it's part of the client-side loading state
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
);

export default function ProfileClient() {
  const [hasPreferences, setHasPreferences] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // This ensures the component is mounted on the client before checking localStorage
    setIsMounted(true);
    if (localStorage.getItem('voyai-user-preferences')) {
      setHasPreferences(true);
    }
  }, []);

  // We conditionally render the parts that depend on client-side state
  // to avoid hydration mismatches.
  if (!isMounted) {
      return (
        <div className="lg:col-span-2 space-y-8">
            <ProfileFormSkeleton />
        </div>
      )
  }

  return (
    <div className="lg:col-span-2 space-y-8">
      {hasPreferences && <UpcomingTripCard />}
      <ProfileForm />
    </div>
  );
}
