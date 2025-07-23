"use client";

import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";

export function Spinner({ className }: { className?: string }) {
  return (
    <div className="flex justify-center items-center">
      <Loader
        className={cn("animate-spin text-primary", className)}
      />
    </div>
  );
}
