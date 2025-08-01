
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Chip, Globe, ArrowRight } from "lucide-react";
import { VoyLogo } from "./icons/voy-logo";

export default function VoyCard() {
    return (
        <Card className="shadow-lg flex flex-col justify-between">
            <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                       <VoyLogo className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">VoyCard</CardTitle>
                </div>
                <CardDescription>
                    Your passport to seamless global spending. Automatic currency exchange with low, transparent fees.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="p-4 rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground mb-4">
                     <div className="flex justify-between items-center mb-4">
                        <VoyLogo className="h-8 w-8 text-white/80"/>
                        <Chip className="h-8 w-8 text-white/80" />
                    </div>
                    <p className="font-code text-lg tracking-widest text-center">
                        4000 1234 5678 9010
                    </p>
                    <div className="flex justify-between items-end mt-4 text-xs uppercase">
                        <div>
                            <p className="text-white/70">Card Holder</p>
                            <p>The Traveler</p>
                        </div>
                        <div>
                            <p className="text-white/70">Expires</p>
                            <p>12/28</p>
                        </div>
                    </div>
                </div>
                <Button variant="outline" className="w-full">
                    Get Your Card <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
    );
}
