
"use client";

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { HotelSuggestion } from '@/services/travel-api';
import { CheckCircle, BedDouble, Wifi, Utensils, Star, PlusCircle, Check } from 'lucide-react';
import { Separator } from './ui/separator';
import { useLanguage } from '@/context/language-context';

type HotelDetailsDialogProps = {
  hotel: HotelSuggestion;
  onOpenChange: (open: boolean) => void;
  onHotelSelect: (hotel: HotelSuggestion) => void;
  isSelected: boolean;
};

export default function HotelDetailsDialog({ hotel, onOpenChange, onHotelSelect, isSelected }: HotelDetailsDialogProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl p-0">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="font-headline text-2xl">{hotel.name}</DialogTitle>
              <DialogDescription>{hotel.type}</DialogDescription>
            </div>
            <Button 
                variant={isSelected ? "duo" : "duo-secondary"} 
                onClick={() => onHotelSelect(hotel)}
                size="sm"
            >
                {isSelected ? <Check className="mr-2 h-4 w-4" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                {isSelected ? t('hotel_selected_button') : t('hotel_select_button')}
            </Button>
          </div>
        </DialogHeader>
        <div className="grid gap-4 max-h-[70vh] overflow-y-auto px-6">
            <div className="relative w-full h-64 rounded-lg overflow-hidden mt-2">
                <Image
                    src={hotel.image}
                    alt={hotel.name}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="hotel room"
                />
            </div>

            <p className="text-muted-foreground">{hotel.description}</p>
            
            <div>
                <h3 className="font-semibold mb-2">{t('hotel_amenities_title')}</h3>
                <div className="flex flex-wrap gap-2">
                    {hotel.amenities.map(amenity => (
                        <Badge key={amenity} variant="secondary" className="font-normal">
                            <Star className="mr-1.5 h-3 w-3 text-amber-400" />
                            {amenity}
                        </Badge>
                    ))}
                </div>
            </div>

            <Separator />

            <div>
                 <h3 className="font-semibold mb-4">{t('hotel_rooms_title')}</h3>
                 <div className="space-y-4">
                    {hotel.rooms.map(room => (
                         <div key={room.type} className="p-4 border rounded-lg flex items-center justify-between gap-4">
                            <div className="space-y-1">
                                <p className="font-semibold">{room.type}</p>
                                <p className="text-sm text-muted-foreground">{room.description}</p>
                            </div>
                            <div className="text-right shrink-0">
                                <p className="font-bold text-lg text-primary">{room.price}</p>
                                <Button size="sm" variant="outline" className="mt-2 w-full normal-case">{t('hotel_book_now_button')}</Button>
                            </div>
                         </div>
                    ))}
                 </div>
            </div>
        </div>
        <DialogFooter className="p-6 pt-0">
            {/* Footer can be used for close buttons if needed, but the X is present */}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
