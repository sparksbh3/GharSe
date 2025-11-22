
'use client';

import type { FoodListing } from "@/lib/types";
import { FoodCard } from "@/components/feed/food-card";
import { Button } from "../ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

interface CookDashboardProps {
  listings: FoodListing[];
}

export function CookDashboard({ listings }: CookDashboardProps) {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-headline tracking-tight">Your Kitchen Listings</h2>
          <p className="text-muted-foreground mt-1">Manage your active and past meal listings.</p>
        </div>
      </div>
      
      {listings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <FoodCard key={listing.id} listing={listing} role="cook" />
            ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">You haven't listed any meals yet.</h3>
            <p className="text-muted-foreground mt-2 mb-6">Start sharing your cooking with the community!</p>
            <Button asChild>
                <Link href="/dashboard/add-listing">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    List Your First Meal
                </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
