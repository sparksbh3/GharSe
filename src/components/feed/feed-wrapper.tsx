'use client';

import { FoodListing } from '@/lib/types';
import { createContext } from 'react';

type FeedContextType = {
    listings: FoodListing[];
    allListings: FoodListing[];
};

export const FeedContext = createContext<FeedContextType>({ listings: [], allListings: [] });

export function FeedWrapper({
    listings,
    allListings,
    children
}: {
    listings: FoodListing[];
    allListings: FoodListing[];
    children: React.ReactNode;
}) {
    return (
        <FeedContext.Provider value={{ listings, allListings }}>
            {children}
        </FeedContext.Provider>
    );
}
