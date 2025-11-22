import { AddListingForm } from "@/components/feed/add-listing-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UtensilsCrossed } from "lucide-react";

export default function AddListingPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
             <UtensilsCrossed className="h-8 w-8 text-primary" />
             <CardTitle className="text-3xl font-headline">List a New Meal</CardTitle>
          </div>
          <CardDescription>Fill out the details below to share your cooking with the community.</CardDescription>
        </CardHeader>
        <CardContent>
          <AddListingForm />
        </CardContent>
      </Card>
    </div>
  );
}
