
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
    <Card className="w-full mt-4 animate-in fade-in duration-500 overflow-hidden">
      <CardContent className="p-0 grid grid-cols-3 gap-0 items-center">
        <div className="w-full h-full col-span-1">
            <Image
              unoptimized
              src={country.image}
              alt={t(country.nameKey)}
              width={400}
              height={300}
              className="w-full h-full object-cover"
              data-ai-hint={`${t(country.nameKey)} landscape`}
              key={country.code}
            />
        </div>
        <div className="col-span-2 space-y-3 p-4">
          <h3 className="font-headline text-lg md:text-2xl font-bold text-primary">{t(country.nameKey)}</h3>
          <p className="text-muted-foreground text-xs md:text-sm">{t(country.descriptionKey)}</p>
          <div className="flex flex-col md:flex-row flex-wrap gap-x-4 gap-y-2 text-xs md:text-sm pt-2">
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
