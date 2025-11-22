'use client'
import { Header } from "@/components/layout/header";
import { mockFoodListings } from "@/lib/data";
import { FoodListing, UserRole } from "@/lib/types";
import { createContext, useState } from "react";

type CookDashboardContextType = {
    listings: FoodListing[];
    addListing: (newListing: Omit<FoodListing, 'id' | 'cook' | 'reviews' | 'createdAt' | 'imageUrl' | 'imageHint'> & { image?: File }) => void;
};

export const CookDashboardContext = createContext<CookDashboardContextType>({
  listings: [],
  addListing: () => {},
});


export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userRole: UserRole = 'cook'; 
  const currentCookId = 'cook-2';

  const [listings, setListings] = useState<FoodListing[]>(mockFoodListings.filter(listing => listing.cook.id === currentCookId));

  const addListing = (newListingData: Omit<FoodListing, 'id' | 'cook' | 'reviews' | 'createdAt' | 'imageUrl' | 'imageHint'> & { image?: File }) => {
    const newListing: FoodListing = {
        id: `new-${Math.random().toString(36).substr(2, 9)}`,
        ...newListingData,
        cook: {
            id: 'cook-2',
            name: 'Vikram Mehta',
            avatarUrl: 'https://images.unsplash.com/photo-1583195763986-0231686dcd43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjM3MDc5ODN8MA&ixlibrb-4.1.0&q=80&w=1080',
        },
        reviews: [],
        createdAt: new Date().toISOString(),
        imageUrl: newListingData.image ? URL.createObjectURL(newListingData.image) : 'https://picsum.photos/seed/new-meal/600/400',
        imageHint: 'custom meal',
        location: {
            address: newListingData.address,
            lat: 24.8250, // Mock lat/lng
            lng: 92.7940,
        }
    };
    setListings(prev => [newListing, ...prev]);
  }

  return (
    <CookDashboardContext.Provider value={{ listings, addListing }}>
        <div className="flex flex-col min-h-screen">
        <Header userRole={userRole} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
        </main>
        </div>
    </CookDashboardContext.Provider>
  );
}
