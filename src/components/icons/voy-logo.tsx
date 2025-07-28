
import { cn } from "@/lib/utils";

export const VoyLogo = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={cn("text-primary", className)}
  >
    <defs>
      <linearGradient id="voy-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: "hsl(var(--primary-darker))", stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      fill="url(#voy-gradient)"
      d="M21.2,6.2c-0.6-0.5-1.4-0.8-2.3-0.8c-0.6,0-1.2,0.2-1.7,0.5l-3.4,2.1l-1.3-3.6c-0.2-0.5-0.6-0.9-1.2-1.1  C11.2,3.3,11,3.2,10.8,3.2c-0.9,0-1.7,0.5-2.1,1.3L4.8,11.8c-0.1,0.2-0.1,0.5,0,0.7l6,1.9c0.2,0,0.3,0,0.5,0l8.7-2.7  c1-0.3,1.8-1.3,1.8-2.4C21.8,7.9,21.6,7,21.2,6.2z M17.7,7.7l-3.4,2.1L12.5,9c-0.2-0.5-0.6-0.9-1.2-1.1c-0.1,0-0.2-0.1-0.3-0.1  c-0.2,0-0.5,0.1-0.6,0.2L9,8.8l3.1,8.6l-4-1.2l3.4-8.8C11.8,7,12.2,6.8,12.6,7c0.4,0.2,0.6,0.6,0.5,1l-1.3,3.6l4.2-2.6  c0.5-0.3,1.1-0.5,1.7-0.5c0.9,0,1.7,0.3,2.3,0.8c0.4,0.8,0.6,1.6,0.6,2.4c0,0.7-0.4,1.4-1,1.8l-5.6,1.7L9.6,20.8h1.9l2.8-7.8  l5.2-1.6c0.1,0,0.2-0.1,0.2-0.1c0.1-0.1,0.2-0.2,0.2-0.3c0,0,0,0,0-0.1c0-0.1-0.1-0.2-0.1-0.3c0-0.1-0.1-0.1-0.1-0.2L17.7,7.7z"
    />
  </svg>
);
