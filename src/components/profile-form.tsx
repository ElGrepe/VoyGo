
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
import { DollarSign, Heart, Save, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { useLanguage } from "@/context/language-context";


const profileFormSchema = z.object({
  company: z.string().optional(),
  budget: z.string().optional(),
  preferences: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;


export default function ProfileForm() {
    const { toast } = useToast();
    const { t } = useLanguage();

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
                title: t('toast_profile_load_error_title'),
                description: t('toast_profile_load_error_desc'),
            });
        }
    }, [form, toast, t]);

    function onSubmit(data: ProfileFormValues) {
        try {
            localStorage.setItem('voyai-user-preferences', JSON.stringify(data));
            toast({
                title: t('toast_profile_save_success_title'),
                description: t('toast_profile_save_success_desc'),
            });
        } catch (error) {
            console.error("Failed to save user preferences to localStorage", error);
            toast({
                variant: "destructive",
                title: t('toast_profile_save_error_title'),
                description: t('toast_profile_save_error_desc'),
            });
        }
    }


  return (
    <Card className="shadow-lg bg-card">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-0">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">{t('profile_title')}</CardTitle>
                    <CardDescription>
                        {t('profile_desc')}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                        <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('profile_company_label')}</FormLabel>
                            <div className="relative">
                            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || ''}>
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

                    <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('profile_budget_label')}</FormLabel>
                            <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || ''}>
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
                    
                    <FormField
                        control={form.control}
                        name="preferences"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('profile_prefs_label')}</FormLabel>
                            <div className="relative">
                            <Heart className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <FormControl>
                                <Textarea
                                placeholder={t('form_prefs_placeholder')}
                                className="resize-y min-h-[100px] pl-10"
                                {...field}
                                value={field.value || ''}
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
                        {t('profile_save_button')}
                    </Button>
                </CardFooter>
            </form>
        </Form>
    </Card>
  );
}
