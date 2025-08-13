
"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Country } from "@/lib/countries";
import { Globe, Languages, CircleDollarSign } from "lucide-react";
import { useLanguage } from "@/context/language-context";

type CountryInfoCardProps = {
  country: Country;
};

export default function CountryInfoCard({ country }: CountryInfoCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="w-full mt-4 animate-in fade-in duration-500">
      <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="relative h-40 md:h-full w-full rounded-lg overflow-hidden col-span-1">
          <Image
            unoptimized
            src={country.image}
            alt={t(country.nameKey)}
            layout="fill"
            objectFit="cover"
            data-ai-hint={`${t(country.nameKey)} landscape`}
            key={country.code}
          />
        </div>
        <div className="col-span-1 md:col-span-2 space-y-3">
          <h3 className="font-headline text-2xl font-bold text-primary">{t(country.nameKey)}</h3>
          <p className="text-muted-foreground text-sm">{t(country.descriptionKey)}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm pt-2">
             <div className="flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{t(country.continentKey)}</span>
            </div>
             <div className="flex items-center gap-1.5">
                <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{country.currency}</span>
            </div>
             <div className="flex items-center gap-1.5">
                <Languages className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{t(country.languageKey)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
