import { mockFoodListings } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, MapPin, Star, Tag, Users, Utensils } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ReviewSection } from "@/components/details/review-section";
import { LocationMap } from "@/components/details/location-map";
import { PaymentModal } from "@/components/details/payment-modal";
import { Card } from "@/components/ui/card";

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const listing = mockFoodListings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }

  const averageRating = listing.reviews.length > 0
    ? listing.reviews.reduce((acc, r) => acc + r.rating, 0) / listing.reviews.length
    : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        {/* Left Column (Image & Map) */}
        <div className="md:col-span-3 space-y-8">
          <Card className="overflow-hidden">
            <div className="relative w-full aspect-video">
              <Image
                src={listing.imageUrl}
                alt={listing.title}
                fill
                className="object-cover"
                data-ai-hint={listing.imageHint}
                priority
              />
            </div>
          </Card>
          <LocationMap location={listing.location} />
        </div>

        {/* Right Column (Details) */}
        <div className="md:col-span-2">
            <Card className="p-6 sticky top-24">
              <div className="flex flex-col h-full">
                {/* Cook Info */}
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={listing.cook.avatarUrl} alt={listing.cook.name} />
                    <AvatarFallback>{listing.cook.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{listing.cook.name}'s Kitchen</p>
                    <p className="text-sm text-muted-foreground">Hosted Meal</p>
                  </div>
                </div>

                <h1 className="text-3xl font-bold font-headline mb-2">{listing.title}</h1>
                
                 {/* Rating */}
                {averageRating > 0 && (
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-500" />
                    <span className="font-bold text-lg">{averageRating.toFixed(1)}</span>
                    <span className="text-muted-foreground">({listing.reviews.length} reviews)</span>
                  </div>
                )}
                
                <p className="text-muted-foreground mb-6">{listing.description}</p>
                
                <div className="space-y-4 text-sm mb-6">
                    <div className="flex items-center gap-3"><Utensils className="h-5 w-5 text-primary" /> <span>Authentic Home-cooked Meal</span></div>
                    <div className="flex items-center gap-3"><Users className="h-5 w-5 text-primary" /> <span>{listing.servings} servings available</span></div>
                    <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-primary" /> <span>Listed {formatDistanceToNow(new Date(listing.createdAt), { addSuffix: true })}</span></div>
                    <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" /> <span>{listing.location.address}</span></div>
                </div>


                <div className="mt-auto pt-6 border-t">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-3xl font-bold text-primary">₹{listing.price}</p>
                        <Badge variant="secondary" className="text-base">Per Meal</Badge>
                    </div>
                     <PaymentModal listing={listing}/>
                </div>
              </div>
            </Card>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-12">
        <ReviewSection reviews={listing.reviews} />
      </div>
    </div>
  );
}
