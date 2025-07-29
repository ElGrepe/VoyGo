
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, ArrowRight } from "lucide-react";

export default function VoyBusiness() {
    return (
        <Card className="shadow-lg flex flex-col justify-between">
            <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                       <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">VoyBusiness</CardTitle>
                </div>
                <CardDescription>
                    The ultimate solution for managing corporate travel, expenses, and logistics, all in one platform.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button variant="outline" className="w-full">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
    );
}
