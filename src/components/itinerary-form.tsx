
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
import { Calendar as CalendarIcon, DollarSign, Heart, MapPin, Plane, Smile, Users, ArrowLeft, Building, Globe, Search, Hotel } from "lucide-react";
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
  country: z.string({ required_error: "Please select a country." }),
  city: z.string({ required_error: "Please select a city." }),
  travelDates: z.object({
      from: z.date({ required_error: "A start date is required."}),
      to: z.date({ required_error: "An end date is required."}),
  }, { required_error: "Please select your travel dates."}).refine(data => data.from < data.to, {
      message: "Start date must be before end date.",
      path: ["from"],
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
    const [step, setStep] = useState(1);
    const { t } = useLanguage();
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [hotelsFetched, setHotelsFetched] = useState(false);

  const form = useForm<ItineraryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      country: "",
      city: "",
      travelDates: undefined,
      company: "",
      budget: "",
      mood: "",
      preferences: "",
    },
  });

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

  const watchedFields = useWatch({ control: form.control });

  function onSubmit(values: ItineraryFormValues) {
    if (!hotelsFetched) return;
    localStorage.setItem('voyai-preferences', values.preferences || '');
    
    const countryObj = countries.find(c => c.name === values.country);
    const destination = `${values.city}, ${countryObj?.name || values.country}`;

    const formattedData = {
        destination,
        travelDates: `${format(values.travelDates.from, 'LLL dd, y')} - ${format(values.travelDates.to, 'LLL dd, y')}`,
        budget: values.budget || '',
        preferences: values.preferences || '',
        mood: values.mood || '',
        company: values.company || '',
        hotelSuggestions: hotelSuggestions || [],
    };
    onGenerate(formattedData);
  }

  const handleFetchHotelsClick = () => {
    const values = form.getValues();
    const countryObj = countries.find(c => c.name === values.country);
    const destination = `${values.city}, ${countryObj?.name || values.country}`;
    onFetchHotels(destination);
    setHotelsFetched(true);
    setStep(2); // Move to the next step after fetching hotels
  };

    const handleCountryChange = (countryName: string) => {
        const country = countries.find(c => c.name === countryName) || null;
        setSelectedCountry(country);
        form.setValue("country", countryName);
        form.setValue("city", "");
        setHotelsFetched(false); // Reset when country changes
    }
    
    const handleCityChange = (cityName: string) => {
        form.setValue("city", cityName);
        setHotelsFetched(false); // Reset when city changes
    }
    
    const handleDateChange = (dateRange: DateRange | undefined) => {
        form.setValue("travelDates", dateRange);
        setHotelsFetched(false); // Reset when dates change
    }

    const nextStep = () => setStep((s) => s + 1);
    const prevStep = () => {
        if (step === 2) {
            setHotelsFetched(false);
        }
        setStep((s) => s - 1)
    };
    

    const isStep1Valid = !!(watchedFields.country && watchedFields.city && watchedFields.travelDates?.from && watchedFields.travelDates?.to);
    const isStep2Valid = isStep1Valid && hotelsFetched && watchedFields.company;
    const isStep3Valid = isStep2Valid && watchedFields.budget;
    const isStep4Valid = isStep3Valid && watchedFields.mood;
    const isFinalStepValid = isStep4Valid && watchedFields.preferences && watchedFields.preferences.length >= 10;

  return (
    <Card className="shadow-lg">
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-0">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{t('form_title')}</CardTitle>
            <CardDescription>
                {step === 1 && t('form_step1_desc')}
                {step > 1 && hotelsFetched && t('form_step_generic_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
              {step === 1 && (
                  <div className="space-y-4">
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
                                <FormLabel>{t('form_city_label')}</FormLabel>
                                <div className="relative">
                                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Select onValueChange={handleCityChange} defaultValue={field.value}>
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
                                        "pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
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
                                    selected={field.value as DateRange}
                                    onSelect={handleDateChange}
                                    numberOfMonths={2}
                                  />
                                </PopoverContent>
                              </Popover>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                  </div>
              )}
            
            {hotelsFetched && (
                <>
                    <HotelSuggestions hotels={hotelSuggestions} isLoading={isHotelLoading} error={hotelError} />

                    <div className="space-y-4 animate-in fade-in duration-500">
                        {step === 2 && (
                             <FormField
                              control={form.control}
                              name="company"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>{t('form_company_label')}</FormLabel>
                                  <div className="relative">
                                     <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl>
                                        <SelectTrigger className="pl-10">
                                          <SelectValue placeholder={t('form_company_placeholder')} />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        <SelectItem value="Solo">{t('form_company_solo')}</SelectItem>
                                        <SelectItem value="Couple">{t('form_company_couple')}</SelectItem>
                                        <SelectItem value="Family">{t('form_company_family')}</SelectItem>
                                        <SelectItem value="Friends">{t('form_company_friends')}</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                        )}
                         {step === 3 && (
                            <FormField
                              control={form.control}
                              name="budget"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>{t('form_budget_label')}</FormLabel>
                                  <div className="relative">
                                     <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl>
                                        <SelectTrigger className="pl-10">
                                          <SelectValue placeholder={t('form_budget_placeholder')} />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        <SelectItem value="Budget-Friendly">{t('form_budget_friendly')}</SelectItem>
                                        <SelectItem value="Mid-Range">{t('form_budget_mid')}</SelectItem>
                                        <SelectItem value="Luxury">{t('form_budget_luxury')}</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                         )}
                        {step === 4 && (
                             <FormField
                              control={form.control}
                              name="mood"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>{t('form_mood_label')}</FormLabel>
                                  <div className="relative">
                                     <Smile className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl>
                                        <SelectTrigger className="pl-10">
                                          <SelectValue placeholder={t('form_mood_placeholder')} />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        <SelectItem value="Adventurous">{t('form_mood_adventurous')}</SelectItem>
                                        <SelectItem value="Relaxed">{t('form_mood_relaxed')}</SelectItem>
                                        <SelectItem value="Romantic">{t('form_mood_romantic')}</SelectItem>
                                        <SelectItem value="Spontaneous">{t('form_mood_spontaneous')}</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                        )}
                        {step === 5 && (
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
                        )}
                    </div>
                </>
            )}


          </CardContent>
          <CardFooter className="flex justify-between">
             {step > 1 && (
                <Button variant="outline" type="button" onClick={prevStep} disabled={isLoading}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {t('form_back_button')}
                </Button>
            )}

            {step === 1 && (
                 <Button type="button" onClick={handleFetchHotelsClick} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground ml-auto" disabled={!isStep1Valid || isHotelLoading}>
                    {isHotelLoading ? <Spinner /> : <><Hotel className="mr-2 h-4 w-4" /> {t('form_hotel_button')}</>}
                 </Button>
            )}

            {step > 1 && step < 5 && hotelsFetched && (
                 <Button type="button" onClick={nextStep} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground ml-auto" disabled={
                    (step === 2 && !isStep2Valid) ||
                    (step === 3 && !isStep3Valid) ||
                    (step === 4 && !isStep4Valid) ||
                    isLoading
                 }>
                    {t('form_next_button')}
                 </Button>
            )}

            {step === 5 && hotelsFetched && (
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading || !isFinalStepValid}>
                  {isLoading ? (
                    <>
                      <Spinner className="mr-2 h-4 w-4" />
                      {t('form_generating_button')}
                    </>
                  ) : (
                    <>
                      <Plane className="mr-2 h-4 w-4" />
                      {t('form_generate_button')}
                    </>
                  )}
                </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

    