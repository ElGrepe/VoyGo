import { cn } from "@/lib/utils";

export const PlaneIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        className={cn("text-primary", className)}
    >
        <path
            fill="currentColor"
            d="M448 352v-48h-128v128h48v-48h16l32 32v32h32v-32l-32-32h16zm-352-32h16l-32-32v-32h-32v32l32 32h16v48h-48v-128h128v48h-48v32zM320 64l-32 32h-32l-32-32-32 32-32-32-32 32-32-32-32 32v32l32 32-32 32v128h32l32-32 32 32 32-32 32 32 32-32 32 32h32v-128l-32-32 32-32v-32l-32-32z"
        />
    </svg>
);
