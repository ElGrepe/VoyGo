
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Cpu, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";

export default function VoyCard() {
    const { t } = useLanguage();

    return (
        <Card className="shadow-lg flex flex-col justify-between bg-card">
            <CardContent className="p-6 flex flex-col justify-between h-full">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                           <Image src="/images/Voylogo.png" alt="VoyGo Logo" width={24} height={24} className="h-6 w-6" />
                        </div>
                        <h3 className="font-headline text-2xl">{t('voy_card_title')}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                        {t('voy_card_desc')}
                    </p>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground mb-4">
                         <div className="flex justify-between items-center mb-4">
                            <Image src="/images/Voylogo.png" alt="VoyGo Logo" width={32} height={32} className="h-8 w-8 text-white/80" />
                            <Cpu className="h-8 w-8 text-white/80" />
                        </div>
                        <p className="font-code text-lg tracking-widest text-center">
                            4000 1234 5678 9010
                        </p>
                        <div className="flex justify-between items-end mt-4 text-xs uppercase">
                            <div>
                                <p className="text-white/70">{t('voy_card_holder')}</p>
                                <p>{t('voy_card_traveler')}</p>
                            </div>
                            <div>
                                <p className="text-white/70">{t('voy_card_expires')}</p>
                                <p>12/28</p>
                            </div>
                        </div>
                    </div>
                </div>
                <Button variant="outline" className="w-full mt-auto">
                    {t('voy_card_cta')} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
    );
}
