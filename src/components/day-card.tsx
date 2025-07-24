"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, Utensils, Train, ThumbsUp, ThumbsDown, Sparkles, CalendarDays, CloudSun } from 'lucide-react';
import type { ItineraryDay } from "@/lib/types";
import AdaptItineraryDialog from './adapt-itinerary-dialog';
import { useLanguage } from '@/context/language-context';
import { Skeleton } from './ui/skeleton';

type DayCardProps = {
  day: ItineraryDay;
  index: number;
};

type Feedback = 'up' | 'down' | null;

export default function DayCard({ day, index }: DayCardProps) {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { t } = useLanguage();

  const renderSection = (title: string, items: string[], icon: React.ReactNode) => {
    if (items.length === 0) return null;
    return (
      <div>
        <h4 className="font-semibold text-lg mb-2 flex items-center">
          {icon}
          <span className="ml-2">{title}</span>
        </h4>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <AccordionItem value={`item-${index}`} className="border-b-0">
      <Card className="mb-4 shadow-md transition-shadow hover:shadow-xl overflow-hidden">
        <AccordionTrigger className="p-6 text-lg font-headline hover:no-underline">
          <div className="flex items-center gap-4">
             <Badge variant="outline" className="text-primary border-primary">{t('day_badge')} {day.day}</Badge>
            <span>{day.title}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          {day.imageUrl && (
              <div className="relative w-full h-64 mb-4">
                  {isImageLoading && <Skeleton className="absolute inset-0 w-full h-full" />}
                  <Image
                      src={day.imageUrl}
                      alt={day.title}
                      layout="fill"
                      objectFit="cover"
                      className="transition-opacity duration-500"
                      onLoad={() => setIsImageLoading(false)}
                  />
              </div>
          )}
           <CardContent className="pt-0">
            <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground border-b pb-2">
                <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    <span>{day.date}</span>
                </div>
                <div className="flex items-center gap-2">
                    <CloudSun className="h-4 w-4" />
                    <span>{day.weather}</span>
                </div>
            </div>
            <div className="space-y-6">
                {renderSection(t('activities_title'), day.activities, <Activity className="h-5 w-5 text-primary" />)}
                {renderSection(t('food_title'), day.food, <Utensils className="h-5 w-5 text-primary" />)}
                {renderSection(t('transport_title'), day.transport, <Train className="h-5 w-5 text-primary" />)}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center bg-muted/50 p-4 rounded-b-lg">
            <div>
              <p className="text-sm font-semibold text-muted-foreground">{t('feedback_prompt')}</p>
              <div className="flex gap-2 mt-1">
                 <Button variant={feedback === 'up' ? 'default' : 'outline'} size="sm" onClick={() => setFeedback('up')}>
                  <ThumbsUp className="h-4 w-4" />
                </Button>
                 <Button variant={feedback === 'down' ? 'destructive' : 'outline'} size="sm" onClick={() => setFeedback('down')}>
                  <ThumbsDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <AdaptItineraryDialog day={day} />
          </CardFooter>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
