"use client";

import { useState } from 'react';
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, Utensils, Train, ThumbsUp, ThumbsDown, Sparkles, CalendarDays, CloudSun, Star, MapPin } from 'lucide-react';
import type { ItineraryDay, Place } from "@/lib/types";
import AdaptItineraryDialog from './adapt-itinerary-dialog';
import { useLanguage } from '@/context/language-context';

type DayCardProps = {
  day: ItineraryDay;
  index: number;
};

type Feedback = 'up' | 'down' | null;

const renderStars = (rating?: number) => {
    if (!rating || rating === 0) return null;
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center gap-0.5 text-amber-400">
            {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} className="h-4 w-4 fill-current" />)}
            {halfStar && <Star key="half" className="h-4 w-4 fill-current" />}
            {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} className="h-4 w-4" />)}
            <span className="text-xs text-muted-foreground ml-1">({rating.toFixed(1)})</span>
        </div>
    );
};

export default function DayCard({ day, index }: DayCardProps) {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const { t } = useLanguage();

  const renderSection = (title: string, items: Place[], icon: React.ReactNode) => {
    if (items.length === 0) return null;
    return (
      <div>
        <h4 className="font-semibold text-lg mb-2 flex items-center">
          {icon}
          <span className="ml-2">{title}</span>
        </h4>
        <ul className="space-y-4 text-muted-foreground">
          {items.map((item, i) => (
            <li key={i} className="flex flex-col">
              <span className="font-semibold text-card-foreground">{item.name}</span>
              <p className="text-sm mt-1">{item.description}</p>
              {item.address && (
                  <p className="text-xs mt-1 flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {item.address}</p>
              )}
              <div className="mt-1">
                {renderStars(item.rating)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  const renderTransportSection = (title: string, items: string[], icon: React.ReactNode) => {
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
      <Card className="mb-4 shadow-md transition-shadow hover:shadow-xl overflow-hidden rounded-lg">
        <AccordionTrigger className="p-6 text-lg font-headline hover:no-underline">
          <div className="flex items-center gap-4">
             <Badge variant="outline" className="text-primary border-primary">{t('day_badge')} {day.day}</Badge>
            <span>{day.title}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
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
                {renderTransportSection(t('transport_title'), day.transport, <Train className="h-5 w-5 text-primary" />)}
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
