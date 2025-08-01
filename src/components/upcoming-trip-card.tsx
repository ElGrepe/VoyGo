
"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Languages, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function UpcomingTripCard() {
    const { t } = useLanguage();

    return (
        <Card className="shadow-lg bg-primary/5 border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">{t('upcoming_trip_title')}</CardTitle>
                <CardDescription>
                    {t('upcoming_trip_subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 bg-background rounded-lg">
                    <p className="text-sm font-semibold">{t('upcoming_trip_challenge_title')}</p>
                    <p className="text-muted-foreground mt-1">{t('upcoming_trip_challenge_desc')}</p>
                    <div className="mt-2 p-2 bg-primary/10 rounded-md flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <p className="font-mono text-sm">"Arigatou gozaimasu"</p>
                    </div>
                </div>
                <Link href="/">
                    <Button variant="outline" className="w-full">
                        {t('upcoming_trip_cta_button')} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
}
