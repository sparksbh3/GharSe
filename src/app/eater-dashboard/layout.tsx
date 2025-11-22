'use client'
import { FeedWrapper } from "@/components/feed/feed-wrapper";
import { Header } from "@/components/layout/header";
import { mockFoodListings } from "@/lib/data";
import { UserRole } from "@/lib/types";
import { useState } from "react";

export default function EaterDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // This dashboard is for eaters
  const userRole: UserRole = 'eater'; 
  const [searchQuery, setSearchQuery] = useState("");

  const filteredListings = mockFoodListings.filter(listing =>
    listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    listing.cook.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    listing.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header onSearch={setSearchQuery} userRole={userRole} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FeedWrapper listings={filteredListings} allListings={mockFoodListings}>
            {children}
        </FeedWrapper>
      </main>
    </div>
  );
}