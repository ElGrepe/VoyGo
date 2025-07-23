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
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, DollarSign, Heart, MapPin, Plane, Smile, Users, ArrowLeft } from "lucide-react";
import type { GeneratePersonalizedItineraryInput } from "@/ai/flows/generate-personalized-itinerary";
import { Spinner } from "./ui/spinner";
import { useState } from "react";

const formSchema = z.object({
  destination: z.string().min(2, { message: "Destination must be at least 2 characters." }),
  travelDates: z.string().min(5, { message: "Please enter your travel dates." }),
  company: z.string({ required_error: "Please select who you are traveling with." }),
  budget: z.string({ required_error: "Please select a budget." }),
  mood: z.string({ required_error: "Please select your current mood." }),
  preferences: z.string().min(10, { message: "Tell us a bit more about your preferences." }),
});

type ItineraryFormProps = {
  onGenerate: (data: GeneratePersonalizedItineraryInput) => void;
  isLoading: boolean;
};

export default function ItineraryForm({ onGenerate, isLoading }: ItineraryFormProps) {
    const [step, setStep] = useState(1);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: "",
      travelDates: "",
      company: "",
      budget: "",
      mood: "",
      preferences: "",
    },
  });

  const watchedFields = useWatch({ control: form.control });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onGenerate(values);
  }

    const nextStep = () => setStep((s) => s + 1);
    const prevStep = () => setStep((s) => s - 1);

    const isStep1Valid = watchedFields.destination && watchedFields.travelDates;
    const isStep2Valid = isStep1Valid && watchedFields.company;
    const isStep3Valid = isStep2Valid && watchedFields.budget;
    const isStep4Valid = isStep3Valid && watchedFields.mood;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create Your Trip</CardTitle>
        <CardDescription>
            {step === 1 && "Where are you dreaming of going?"}
            {step === 2 && "Who are you traveling with?"}
            {step === 3 && "What's your travel style?"}
            {step === 4 && "How are you feeling today?"}
            {step === 5 && "Any specific interests?"}
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <CardContent>
              {step === 1 && (
                  <>
                      <FormField
                        control={form.control}
                        name="destination"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Destination</FormLabel>
                            <div className="relative">
                              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <FormControl>
                                <Input placeholder="e.g., Tokyo, Japan" {...field} className="pl-10" />
                              </FormControl>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="travelDates"
                        render={({ field }) => (
                          <FormItem className="mt-4">
                            <FormLabel>Travel Dates</FormLabel>
                             <div className="relative">
                              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <FormControl>
                                <Input placeholder="e.g., October 10-15, 2024" {...field} className="pl-10"/>
                              </FormControl>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                  </>
              )}
              {step === 2 && (
                   <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Traveling with</FormLabel>
                        <div className="relative">
                           <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="pl-10">
                                <SelectValue placeholder="Select who you're traveling with" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Solo">Solo</SelectItem>
                              <SelectItem value="Couple">Couple</SelectItem>
                              <SelectItem value="Family">Family</SelectItem>
                              <SelectItem value="Friends">Friends</SelectItem>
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
                        <FormLabel>Budget Level</FormLabel>
                        <div className="relative">
                           <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="pl-10">
                                <SelectValue placeholder="Select your budget" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Budget-Friendly">Budget-Friendly</SelectItem>
                              <SelectItem value="Mid-Range">Mid-Range</SelectItem>
                              <SelectItem value="Luxury">Luxury</SelectItem>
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
                        <FormLabel>How are you feeling today?</FormLabel>
                        <div className="relative">
                           <Smile className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="pl-10">
                                <SelectValue placeholder="Select your mood" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Adventurous">Adventurous</SelectItem>
                              <SelectItem value="Relaxed">Relaxed</SelectItem>
                              <SelectItem value="Romantic">Romantic</SelectItem>
                              <SelectItem value="Spontaneous">Spontaneous</SelectItem>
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
                        <FormLabel>Preferences & Interests</FormLabel>
                         <div className="relative">
                          <Heart className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <FormControl>
                            <Textarea
                              placeholder="e.g., I love anime, street food, and prefer not to walk too much. Interested in technology and temples."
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
          </CardContent>
          <CardFooter className="flex justify-between">
             {step > 1 && (
                <Button variant="outline" type="button" onClick={prevStep} disabled={isLoading}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                </Button>
            )}
            {step < 5 && (
                 <Button type="button" onClick={nextStep} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground ml-auto" disabled={
                    (step === 1 && !isStep1Valid) ||
                    (step === 2 && !isStep2Valid) ||
                    (step === 3 && !isStep3Valid) ||
                    (step === 4 && !isStep4Valid)
                 }>
                    Next
                 </Button>
            )}
            {step === 5 && (
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Spinner className="mr-2 h-4 w-4" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Plane className="mr-2 h-4 w-4" />
                      Generate My Trip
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
