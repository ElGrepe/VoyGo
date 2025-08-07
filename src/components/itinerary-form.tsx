
"use client";

import { useForm } from "react-hook-form";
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
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, Heart, ArrowLeft, Building, Globe, Plane, Car } from "lucide-react";
import type { GeneratePersonalizedItineraryInput } from "@/ai/flows/generate-personalized-itinerary";
import { Spinner } from "./ui/spinner";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/language-context";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { countries, Country } from "@/lib/countries";
import HotelSuggestions from "./hotel-suggestions";
import { HotelSuggestion } from "@/services/travel-api";
import CountryInfoCard from "./country-info-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";


const formSchema = z.object({
  country: z.string({ required_error: "Please select a country." }).min(1, "Please select a country."),
  city: z.string({ required_error: "Please select a city." }).min(1, "Please select a city."),
  travelDates: z.object({
      from: z.date({ required_error: "A start date is required."}),
      to: z.date({ required_error: "An end date is required."}),
  }).optional(),
  transportMode: z.enum(["flight_bus", "car"], {
    required_error: "You need to select a transportation mode.",
  }),
  preferences: z.string().optional(),
});

type ItineraryFormValues = z.infer<typeof formSchema>;

type ItineraryFormProps = {
  onGenerate: (data: Omit<GeneratePersonalizedItineraryInput, 'language' | 'currency'>) => void;
  isLoading: boolean;
  onFetchHotels: (destination: string) => void;
  isHotelLoading: boolean;
  allHotels: HotelSuggestion[] | null;
  hotelError: string | null;
  onCountryChange: (country: Country | null) => void;
};

export default function ItineraryForm({ onGenerate, isLoading, onFetchHotels, isHotelLoading, allHotels, hotelError, onCountryChange }: ItineraryFormProps) {
    const { t } = useLanguage();
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [step, setStep] = useState(1);
    const [selectedHotels, setSelectedHotels] = useState<HotelSuggestion[]>([]);

    const form = useForm<ItineraryFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            country: "",
            city: "",
            travelDates: undefined,
            transportMode: "flight_bus",
            preferences: "",
        },
    });
    
    useEffect(() => {
        try {
        const savedPrefs = localStorage.getItem('voyai-user-preferences');
        if (savedPrefs) {
            const { preferences } = JSON.parse(savedPrefs);
            if (preferences) form.setValue('preferences', preferences);
        }
        } catch (error) {
            console.error("Failed to parse user preferences from localStorage", error);
        }
    }, [form]);


  function onSubmit(values: ItineraryFormValues) {
    localStorage.setItem('voyai-preferences', values.preferences || '');
    
    const countryObj = countries.find(c => c.nameKey === values.country);
    const destination = `${t(values.city as any)}, ${t(countryObj?.nameKey as any) || values.country}`;

    const formattedData = {
        destination,
        travelDates: values.travelDates ? `${format(values.travelDates.from, 'LLL dd, y')} - ${format(values.travelDates.to, 'LLL dd, y')}` : '',
        budget: 'Mid-Range', // Placeholder, can be re-added if needed
        preferences: values.preferences || '',
        mood: 'Adventurous', // Placeholder
        company: 'Solo', // Placeholder
        hotelSuggestions: selectedHotels,
    };
    onGenerate(formattedData);
  }

  const handleNextStep = () => {
    form.trigger(["country", "city", "travelDates", "transportMode"]);
    const isStepValid = !form.getFieldState("country").invalid && !form.getFieldState("city").invalid && !form.getFieldState("travelDates").invalid && !form.getFieldState("transportMode").invalid;

    if (isStepValid) {
      const values = form.getValues();
      const countryObj = countries.find(c => c.nameKey === values.country);
      const destination = `${t(values.city as any)}, ${t(countryObj?.nameKey as any) || values.country}`;
      onFetchHotels(destination);
      setStep(2);
    }
  };
  
  const handleCountryChange = (countryNameKey: string) => {
    const country = countries.find(c => c.nameKey === countryNameKey) || null;
    setSelectedCountry(country);
    onCountryChange(country);
    form.setValue("country", countryNameKey);
    form.setValue("city", ""); // Reset city when country changes
    form.trigger(["country"]);
  }

  const handleHotelSelect = (hotel: HotelSuggestion) => {
    setSelectedHotels(prev => {
        const isAlreadySelected = prev.some(h => h.name === hotel.name);
        if (isAlreadySelected) {
            return prev.filter(h => h.name !== hotel.name);
        }
        return [...prev, hotel];
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && (
            <div className="space-y-6">
                <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1" className="border-none">
                    <AccordionTrigger className="font-semibold text-lg p-0 hover:no-underline">{t('form_destination_label')}</AccordionTrigger>
                    <AccordionContent className="pt-4 space-y-4">
                    <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('form_country_label')}</FormLabel>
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
                                        <SelectItem key={country.code} value={country.nameKey}>{t(country.nameKey)}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            </div>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    {selectedCountry && (
                        <>
                            <CountryInfoCard country={selectedCountry} />
                            <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>{t('form_city_label')}</FormLabel>
                                <div className="relative">
                                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || ""}>
                                    <FormControl>
                                        <SelectTrigger className="pl-10">
                                        <SelectValue placeholder={t('form_city_placeholder')} />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {selectedCountry.cities.map(cityKey => (
                                            <SelectItem key={cityKey} value={cityKey}>{t(cityKey)}</SelectItem>
                                        ))}
                                    </SelectContent>
                                    </Select>
                                </div>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </>
                    )}
                    </AccordionContent>
                </AccordionItem>
                </Accordion>
            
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
                                variant={"duo-secondary"}
                                className={cn(
                                "pl-3 text-left font-normal normal-case h-10 w-full justify-start",
                                !field.value?.from && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4 opacity-50" />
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

                 <FormField
                  control={form.control}
                  name="transportMode"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>{t('form_transport_mode_label')}</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-2 gap-4"
                        >
                          <FormItem>
                            <FormControl>
                                <RadioGroupItem value="flight_bus" id="flight_bus" className="peer sr-only" />
                            </FormControl>
                            <FormLabel
                              htmlFor="flight_bus"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                              <Plane className="mb-3 h-6 w-6" />
                              {t('form_transport_mode_flight_bus')}
                            </FormLabel>
                          </FormItem>
                          <FormItem>
                            <FormControl>
                                <RadioGroupItem value="car" id="car" className="peer sr-only"/>
                            </FormControl>
                             <FormLabel
                              htmlFor="car"
                              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                              <Car className="mb-3 h-6 w-6" />
                              {t('form_transport_mode_car')}
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="button" onClick={handleNextStep} variant="duo" className="w-full text-lg py-6" disabled={isHotelLoading}>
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

                <HotelSuggestions 
                    allHotels={allHotels} 
                    selectedHotels={selectedHotels}
                    onHotelSelect={handleHotelSelect}
                    isLoading={isHotelLoading} 
                    error={hotelError} 
                />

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

