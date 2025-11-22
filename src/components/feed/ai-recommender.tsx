'use client';

import { useState, useContext } from "react";
import { Button } from "../ui/button";
import { Wand2 } from "lucide-react";
import { FoodListing } from "@/lib/types";
import { recommendMeals } from "@/ai/flows/recommendMeals";
import { FoodCard } from "./food-card";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { FeedContext } from "./feed-wrapper";

export function AIRecommender({ allItems }: { allItems: FoodListing[] }) {
    const [recommendations, setRecommendations] = useState<FoodListing[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [show, setShow] = useState(false);

    const handleGetRecommendations = async () => {
        setIsLoading(true);
        setRecommendations([]);
        setShow(true);

        // Mock user preferences
        const userPrefs = { favoriteCuisine: "Indian", dietaryRestrictions: ["vegetarian"] };
        const recommendedIds = await recommendMeals(userPrefs, allItems);
        
        const recommendedItems = allItems.filter(item => recommendedIds.includes(item.id));
        setRecommendations(recommendedItems);
        setIsLoading(false);
    };

    return (
        <div className="p-6 rounded-lg bg-primary/10 border border-primary/20 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-xl font-bold font-headline flex items-center gap-2">
                        <Wand2 className="text-primary" />
                        Need a Suggestion?
                    </h3>
                    <p className="text-muted-foreground mt-1">Let our AI help you find the perfect meal based on your tastes.</p>
                </div>
                <Button onClick={handleGetRecommendations} disabled={isLoading}>
                    {isLoading ? "Thinking..." : "Get AI Recommendations"}
                </Button>
            </div>

            {show && (
                <div className="pt-4">
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                           <Skeleton className="h-96 w-full rounded-lg" />
                           <Skeleton className="h-96 w-full rounded-lg hidden md:block" />
                           <Skeleton className="h-96 w-full rounded-lg hidden lg:block" />
                        </div>
                    ) : recommendations.length > 0 ? (
                         <div className="space-y-4">
                            <h4 className="font-semibold">Our AI Recommends:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {recommendations.map(item => (
                                    <FoodCard key={`rec-${item.id}`} listing={item} />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <Alert>
                           <AlertTitle>No Recommendations Found</AlertTitle>
                           <AlertDescription>We couldn't find any recommendations at this time. Please try again later.</AlertDescription>
                        </Alert>
                    )}
                </div>
            )}
        </div>
    );
}
