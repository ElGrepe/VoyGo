
"use client";

import { Plane, Building, Bot, CheckCircle, User, Sparkles, Wand2, BrainCircuit, Search, Heart, Camera } from 'lucide-react';
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { VoyLogo } from "./icons/voy-logo";
import { ThemeToggle } from './theme-toggle';
import LanguageSelector from './language-selector';
import { useLanguage } from '@/context/language-context';
import { useRef, useState } from 'react';


const FeatureCard = ({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href: string }) => (
    <Link href={href} className="block p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow border">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-headline font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm font-body">{description}</p>
    </Link>
);

const DestinationCard = ({ image: initialImage, name, description, href }: { image: string, name: string, description: string, href: string }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [image, setImage] = useState(initialImage);

    const handleImageChangeClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (e.target?.result) {
                    setImage(e.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <Link href={href} className="block group">
            <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                    src={image}
                    alt={name}
                    width={400}
                    height={300}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={`${name.toLowerCase()} city`}
                />
                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button variant="secondary" size="sm" onClick={(e) => { e.preventDefault(); handleImageChangeClick(); }}>
                        <Camera className="mr-2 h-4 w-4" />
                        Change
                    </Button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelected}
                        className="hidden"
                        accept="image/*"
                    />
                </div>
            </div>
            <h3 className="text-xl font-headline font-bold">{name}</h3>
            <p className="text-muted-foreground mt-1 font-body">{description}</p>
        </Link>
    );
};


export default function VoyaiContent() {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [heroImage, setHeroImage] = useState('https://placehold.co/600x400.png');

  const handleImageChangeClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setHeroImage(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <VoyLogo className="h-7 w-7 text-primary" />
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
                    <div className="flex justify-center md:justify-start">
                        <Link href="/planner">
                             <Button variant="duo" size="lg" className="text-lg font-bold font-body">{t('home_hero_cta')}</Button>
                        </Link>
                    </div>
                </div>
                <div className="relative flex items-center justify-center group">
                   <Image 
                     src={heroImage}
                     alt="Travel destination"
                     width={600}
                     height={400}
                     className="rounded-xl shadow-2xl object-cover aspect-[3/2]"
                     data-ai-hint="travel destination"
                   />
                   <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button variant="secondary" onClick={handleImageChangeClick}>
                            <Camera className="mr-2 h-4 w-4" />
                            Change Image
                        </Button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileSelected}
                            className="hidden"
                            accept="image/*"
                        />
                   </div>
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
    </div>
  );
}
