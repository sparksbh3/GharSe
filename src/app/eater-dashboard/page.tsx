'use client';

import { FoodCard } from "@/components/feed/food-card";
import { AIRecommender } from "@/components/feed/ai-recommender";
import { FeedContext } from "@/components/feed/feed-wrapper";
import { useContext } from "react";

export default function EaterDashboardPage() {
    const { listings, allListings } = useContext(FeedContext);
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline tracking-tight">Today's Kitchens</h2>
        <p className="text-muted-foreground mt-1">Discover meals being cooked near you right now.</p>
      </div>
      
      <AIRecommender allItems={allListings} />
      
      {listings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
            <FoodCard key={listing.id} listing={listing} role="eater" />
            ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <h3 className="text-xl font-semibold">No meals found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search query.</p>
        </div>
      )}
    </div>
  );
}
