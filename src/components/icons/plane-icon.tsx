import { cn } from "@/lib/utils";

export const PlaneIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("text-primary", className)}
    >
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-1-3 0-4.5 1.5L13 8 4.8 6.2" />
        <path d="m5 2 5 5" />
        <path d="M16 11.5 12.5 22l-1.5-3.5L8 17Z" />
        <path d="m2 14 3 3" />
        <path d="M2.5 2.5 5 5" />
        <path d="M13 8 8.5 3.5" />
        <path d="M20 10c.5.5.5 1.5 0 2" />
        <path d="M20.5 5.5c.5.5.5 1.5 0 2" />
    </svg>
);
