"use client";

import { Plane, Building, Bot, CheckCircle, User, Sparkles, Wand2, BrainCircuit, Search, Heart, Camera } from 'lucide-react';
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from '@/components/theme-toggle';
import LanguageSelector from '@/components/language-selector';
import { useLanguage } from '@/context/language-context';
import { useRef, useState } from 'react';
import TourGuideChat from '@/components/tour-guide-chat';

const FeatureCard = ({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href: string }) => (
    <Link href={href} className="block p-6 bg-card rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform border">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-headline font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm font-body">{description}</p>
    </Link>
);

const DestinationCard = ({ name, description, href, image }: { name: string, description: string, href: string, image: string }) => {
    
    return (
        <Link href={href} className="block group">
            <div className="overflow-hidden rounded-lg mb-4 relative">
                <Image 
                    unoptimized
                    src={image}
                    alt={name} 
                    width={400} 
                    height={300} 
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={`${name.toLowerCase()} city`}
                />
            </div>
            <h3 className="text-xl font-headline font-bold">{name}</h3>
            <p className="text-muted-foreground mt-1 font-body">{description}</p>
        </Link>
    );
};


export default function VoyaiContent() {
  const { t } = useLanguage();
  
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image src="/images/Voylogo.png" alt="VoyGo Logo" width={40} height={40} className="h-10 w-10" />
            <span className="font-bold text-2xl font-headline hidden sm:inline-block">VoyGo</span>
          </Link>
          <nav className="flex-1 items-center space-x-2 hidden md:flex">
             <Link href="/deals">
                <Button variant="ghost" className="font-body gap-2"><Sparkles className="h-4 w-4"/>{t('ai_price_hunter_button')}</Button>
             </Link>
             <Link href="/dreamer">
                <Button variant="ghost" className="font-body gap-2"><Wand2 className="h-4 w-4"/>{t('dream_explorer_button')}</Button>
             </Link>
             <Link href="/profile">
                <Button variant="ghost" className="font-body gap-2"><User className="h-4 w-4"/>{t('header_my_wallet')}</Button>
             </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSelector />
            <ThemeToggle />
            <Link href="/planner">
                <Button variant="default" size="lg" className="font-bold font-body">{t('header_signin')}</Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 sm:py-24">
            
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-center md:text-left">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter font-headline">{t('home_hero_title')}</h1>
                    <p className="text-lg text-muted-foreground max-w-md mx-auto md:mx-0 font-body">
                        {t('home_hero_subtitle')}
                    </p>
                    <div className="flex justify-center md:justify-start group">
                        <Link href="/planner">
                             <Button variant="duo" size="lg" className="text-lg font-bold font-body">{t('home_hero_cta')}</Button>
                        </Link>
                    </div>
                </div>
                <div className="relative group flex items-center justify-center">
                   <Image 
                     unoptimized
                     src="/images/Avo.png"
                     alt="Travel destination"
                     width={600}
                     height={400}
                     className="transition-transform duration-300 group-hover:scale-110"
                     data-ai-hint="travel destination"
                   />
                </div>
            </section>
            
            <section className="py-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<Plane className="h-6 w-6 text-primary" />} 
                        title={t('feature_card_flights_title')}
                        description={t('feature_card_flights_desc')}
                        href="/deals"
                    />
                     <FeatureCard 
                        icon={<Building className="h-6 w-6 text-primary" />} 
                        title={t('feature_card_hotels_title')}
                        description={t('feature_card_hotels_desc')}
                        href="/planner"
                    />
                     <FeatureCard 
                        icon={<Bot className="h-6 w-6 text-primary" />} 
                        title={t('feature_card_ai_title')}
                        description={t('feature_card_ai_desc')}
                        href="/planner"
                    />
                    <FeatureCard 
                        icon={<CheckCircle className="h-6 w-6 text-primary" />} 
                        title={t('feature_card_track_title')}
                        description={t('feature_card_track_desc')}
                        href="/profile"
                    />
                </div>
            </section>

             <section>
                <h2 className="text-4xl font-bold text-center mb-12 font-headline">{t('popular_destinations_title')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <DestinationCard
                        image="https://placehold.co/400x300.png"
                        name={t('destination_paris_name')}
                        description={t('destination_paris_desc')}
                        href="/planner"
                    />
                    <DestinationCard
                        image="https://placehold.co/400x300.png"
                        name={t('destination_tokyo_name')}
                        description={t('destination_tokyo_desc')}
                        href="/planner"
                    />
                    <DestinationCard
                        image="https://placehold.co/400x300.png"
                        name={t('destination_new_york_name')}
                        description={t('destination_new_york_desc')}
                        href="/planner"
                    />
                </div>
            </section>
            
            <section className="py-24">
                <h2 className="text-4xl font-bold text-center mb-4 font-headline">{t('differentiator_title')}</h2>
                <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">{t('differentiator_subtitle')}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<BrainCircuit className="h-6 w-6 text-primary" />}
                        title={t('differentiator_1_title')}
                        description={t('differentiator_1_desc')}
                        href="/planner"
                    />
                    <FeatureCard
                        icon={<Search className="h-6 w-6 text-primary" />}
                        title={t('differentiator_2_title')}
                        description={t('differentiator_2_desc')}
                        href="/dreamer"
                    />
                    <FeatureCard
                        icon={<Heart className="h-6 w-6 text-primary" />}
                        title={t('differentiator_3_title')}
                        description={t('differentiator_3_desc')}
                        href="/profile"
                    />
                </div>
            </section>
        </div>
      </main>

      <footer className="py-6 md:px-8 md:py-0 bg-muted/50 mt-12">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left font-body">
            {t('footer_text')}
          </p>
        </div>
      </footer>
      <TourGuideChat />
    </div>
  );
}
