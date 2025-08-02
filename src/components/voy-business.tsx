
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function VoyBusiness() {
    const { t } = useLanguage();

    return (
        <Card className="shadow-lg flex flex-col justify-between bg-card">
            <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                       <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">{t('voy_business_title')}</CardTitle>
                </div>
                <CardDescription>
                    {t('voy_business_desc')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button variant="outline" className="w-full">
                    {t('voy_business_cta')} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
    );
}
