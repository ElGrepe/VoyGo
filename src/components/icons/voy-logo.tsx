
import Image from 'next/image';
import { cn } from "@/lib/utils";

export const VoyLogo = ({ className }: { className?: string }) => (
    <Image
        src="/logo.png"
        alt="Voy Logo"
        width={24}
        height={24}
        className={cn(className)}
    />
);
