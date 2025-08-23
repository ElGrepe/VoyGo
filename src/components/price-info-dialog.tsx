
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from './ui/button';
import { Tag } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

type PriceInfoDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function PriceInfoDialog({ open, onOpenChange }: PriceInfoDialogProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm text-center">
        <DialogHeader className="flex flex-col items-center">
            <div className="p-3 bg-primary/10 rounded-full mb-4">
                <Tag className="h-8 w-8 text-primary -rotate-45" />
            </div>
          <DialogTitle className="font-headline text-xl">
            {t('price_info_title')}
          </DialogTitle>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)} className="w-full" variant="duo">
            {t('price_info_button')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
