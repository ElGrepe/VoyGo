
"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, DollarSign, Heart, MapPin, Plane, Smile, Users, ArrowLeft, Building, Globe, Search, Hotel, Languages, User } from "lucide-react";
import type { GeneratePersonalizedItineraryInput } from "@/ai/flows/generate-personalized-itinerary";
import { Spinner } from "./ui/spinner";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/language-context";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";
import { DateRange } from "react-day-picker";
import { countries, Country } from "@/lib/countries";
import HotelSuggestions from "./hotel-suggestions";
import { HotelSuggestion } from "@/services/travel-api";

const formSchema = z.object({
  country: z.string({ required_error: "Please select a country." }).min(1, "Please select a country."),
  city: z.string({ required_error: "Please select a city." }).min(1, "Please select a city."),
  travelDates: z.object({
      from: z.date({ required_error: "A start date is required."}),
      to: z.date({ required_error: "An end date is required."}),
  }),
  company: z.string().optional(),
  budget: z.string().optional(),
  mood: z.string().optional(),
  preferences: z.string().optional(),
});

type ItineraryFormValues = z.infer<typeof formSchema>;

type ItineraryFormProps = {
  onGenerate: (data: Omit<GeneratePersonalizedItineraryInput, 'language' | 'currency'>) => void;
  isLoading: boolean;
  onFetchHotels: (destination: string) => void;
  isHotelLoading: boolean;
  hotelSuggestions: HotelSuggestion[] | null;
  hotelError: string | null;
};

export default function ItineraryForm({ onGenerate, isLoading, onFetchHotels, isHotelLoading, hotelSuggestions, hotelError }: ItineraryFormProps) {
    const { t } = useLanguage();
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [step, setStep] = useState(1);

    const form = useForm<ItineraryFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            country: "",
            city: "",
            travelDates: undefined,
            company: "Solo",
            budget: "Mid-Range",
            mood: "Adventurous",
            preferences: "",
        },
    });
    
    // Watch for changes in the first step fields
    const watchedCountry = form.watch('country');
    const watchedCity = form.watch('city');
    const watchedDates = form.watch('travelDates');

    useEffect(() => {
        try {
        const savedPrefs = localStorage.getItem('voyai-user-preferences');
        if (savedPrefs) {
            const { company, budget, preferences } = JSON.parse(savedPrefs);
            if (company) form.setValue('company', company);
            if (budget) form.setValue('budget', budget);
            if (preferences) form.setValue('preferences', preferences);
        }
        } catch (error) {
            console.error("Failed to parse user preferences from localStorage", error);
        }
    }, [form]);


  function onSubmit(values: ItineraryFormValues) {
    localStorage.setItem('voyai-preferences', values.preferences || '');
    
    const countryObj = countries.find(c => c.name === values.country);
    const destination = `${values.city}, ${countryObj?.name || values.country}`;

    const formattedData = {
        destination,
        travelDates: values.travelDates ? `${format(values.travelDates.from, 'LLL dd, y')} - ${format(values.travelDates.to, 'LLL dd, y')}` : '',
        budget: values.budget || '',
        preferences: values.preferences || '',
        mood: values.mood || '',
        company: values.company || '',
        hotelSuggestions: hotelSuggestions || [],
    };
    onGenerate(formattedData);
  }

  const handleNextStep = () => {
    const values = form.getValues();
    const countryObj = countries.find(c => c.name === values.country);
    const destination = `${values.city}, ${countryObj?.name || values.country}`;
    onFetchHotels(destination);
    setStep(2);
  };
  
  const handleCountryChange = (countryName: string) => {
    const country = countries.find(c => c.name === countryName) || null;
    setSelectedCountry(country);
    form.setValue("country", countryName);
    form.setValue("city", ""); // Reset city when country changes
    form.trigger(["country", "city"]);
  }

  const isLocationStepValid = !!(watchedCountry && watchedCity && watchedDates?.from && watchedDates?.to);

  return (
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                    <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('form_destination_label')}</FormLabel>
                            <div className="relative">
                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Select onValueChange={handleCountryChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="pl-10">
                                        <SelectValue placeholder={t('form_country_placeholder')} />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {countries.map(country => (
                                        <SelectItem key={country.code} value={country.name}>{country.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            </div>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    {selectedCountry && (
                        <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                            <div className="relative">
                                <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="pl-10">
                                    <SelectValue placeholder={t('form_city_placeholder')} />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {selectedCountry.cities.map(city => (
                                        <SelectItem key={city} value={city}>{city}</SelectItem>
                                    ))}
                                </SelectContent>
                                </Select>
                            </div>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    )}

                    <FormField
                        control={form.control}
                        name="travelDates"
                        render={({ field }) => (
                        <FormItem className="flex flex-col">
                            <FormLabel>{t('form_dates_label')}</FormLabel>
                            <Popover>
                            <PopoverTrigger asChild>
                                <FormControl>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "pl-3 text-left font-normal normal-case",
                                    !field.value?.from && "text-muted-foreground"
                                    )}
                                >
                                    {field.value?.from ? (
                                    field.value.to ? (
                                        <>
                                        {format(field.value.from, "LLL dd, y")} -{" "}
                                        {format(field.value.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(field.value.from, "LLL dd, y")
                                    )
                                    ) : (
                                    <span>{t('form_dates_placeholder_select')}</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={field.value?.from}
                                selected={field.value}
                                onSelect={field.onChange}
                                numberOfMonths={2}
                                />
                            </PopoverContent>
                            </Popover>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <Button type="button" onClick={handleNextStep} variant="duo" className="w-full text-lg py-6" disabled={!isLocationStepValid || isHotelLoading}>
                        {isHotelLoading ? <Spinner /> : <>{t('form_hotel_button')}</>}
                    </Button>
                </div>
            )}
            
            {step === 2 && (
                <div className="space-y-6 animate-in fade-in duration-300">
                    <Button variant="ghost" onClick={() => setStep(1)} className="text-sm normal-case font-normal p-0 h-auto hover:bg-transparent">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        {t('form_back_button')}
                    </Button>

                    <HotelSuggestions hotels={hotelSuggestions} isLoading={isHotelLoading} error={hotelError} />

                    <div className="space-y-4 pt-4">
                        <FormField
                        control={form.control}
                        name="preferences"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('form_prefs_label')}</FormLabel>
                            <div className="relative">
                                <Heart className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <FormControl>
                                <Textarea
                                    placeholder={t('form_prefs_placeholder')}
                                    className="resize-none pl-10"
                                    {...field}
                                />
                                </FormControl>
                            </div>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                    <Button type="submit" variant="duo" className="w-full text-lg py-6" disabled={isLoading}>
                        {isLoading ? (
                        <>
                            <Spinner className="mr-2 h-4 w-4" />
                            {t('form_generating_button')}
                        </>
                        ) : (
                        <>
                            {t('form_generate_button')}
                        </>
                        )}
                    </Button>
                </div>
            )}
        </form>
      </Form>
  );
}

    