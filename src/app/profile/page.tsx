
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DollarSign, Heart, Save, Users, Languages, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import Link from "next/link";


const profileFormSchema = z.object({
  company: z.string().optional(),
  budget: z.string().optional(),
  preferences: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;


export default function ProfilePage() {
    const { toast } = useToast();

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileFormSchema),
        defaultValues: {
            company: "",
            budget: "",
            preferences: "",
        },
    });

    useEffect(() => {
        try {
            const savedPrefs = localStorage.getItem('voyai-user-preferences');
            if (savedPrefs) {
                form.reset(JSON.parse(savedPrefs));
            }
        } catch (error) {
            console.error("Failed to parse user preferences from localStorage", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not load your saved preferences.",
            });
        }
    }, [form, toast]);

    function onSubmit(data: ProfileFormValues) {
        try {
            localStorage.setItem('voyai-user-preferences', JSON.stringify(data));
            toast({
                title: "Preferences Saved",
                description: "Your travel preferences have been updated successfully.",
            });
        } catch (error) {
            console.error("Failed to save user preferences to localStorage", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not save your preferences. Please try again.",
            });
        }
    }


  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
         <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between">
                <Link href="/" className="mr-4 flex items-center">
                    <User className="h-6 w-6 mr-2 text-primary" />
                    <span className="font-bold text-xl font-headline text-primary">My Profile</span>
                </Link>
                <Link href="/">
                    <Button variant="outline">
                        Back to Home
                    </Button>
                </Link>
            </div>
        </header>
        <main className="flex-1">
            <div className="container mx-auto px-4 py-8 md:py-12 flex justify-center">
                <div className="w-full max-w-2xl">
                    <Card className="shadow-lg">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-0">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl">Your Travel Preferences</CardTitle>
                                    <CardDescription>
                                       Save your default preferences here to make trip planning even faster.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                     <FormField
                                        control={form.control}
                                        name="company"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Default Travel Company</FormLabel>
                                            <div className="relative">
                                            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                                <FormControl>
                                                <SelectTrigger className="pl-10">
                                                    <SelectValue placeholder="Select who you usually travel with" />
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

                                    <FormField
                                        control={form.control}
                                        name="budget"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Default Budget Level</FormLabel>
                                            <div className="relative">
                                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                                <FormControl>
                                                <SelectTrigger className="pl-10">
                                                    <SelectValue placeholder="Select your usual budget" />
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
                                    
                                    <FormField
                                        control={form.control}
                                        name="preferences"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>General Interests & Preferences</FormLabel>
                                            <div className="relative">
                                            <Heart className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <FormControl>
                                                <Textarea
                                                placeholder="e.g., I love anime, street food, and prefer not to walk too much. Interested in technology and temples."
                                                className="resize-y min-h-[100px] pl-10"
                                                {...field}
                                                />
                                            </FormControl>
                                            </div>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />

                                </CardContent>
                                <CardFooter className="flex justify-end">
                                    <Button type="submit">
                                       <Save className="mr-2 h-4 w-4" />
                                        Save Preferences
                                    </Button>
                                </CardFooter>
                            </form>
                        </Form>
                    </Card>
                </div>
            </div>
        </main>
    </div>
  );
}
