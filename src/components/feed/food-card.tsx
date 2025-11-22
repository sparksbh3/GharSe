import type { FoodListing } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Star, Pencil, Trash2 } from 'lucide-react';
import type { UserRole } from '@/lib/types';

interface FoodCardProps {
  listing: FoodListing;
  role?: UserRole;
}

export function FoodCard({ listing, role = 'eater' }: FoodCardProps) {
  const averageRating = listing.reviews.length > 0 
    ? listing.reviews.reduce((acc, r) => acc + r.rating, 0) / listing.reviews.length
    : 0;

  const cardContent = (
    <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={listing.imageUrl}
            alt={listing.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={listing.imageHint}
          />
           <Badge variant="destructive" className="absolute top-3 right-3 bg-accent text-accent-foreground">
            {listing.servings} servings left
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-6 flex-grow">
        <CardTitle className="font-headline text-xl mb-2">{listing.title}</CardTitle>
        <CardDescription>{listing.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-4 border-t mt-auto">
        {role === 'eater' ? (
           <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={listing.cook.avatarUrl} alt={listing.cook.name} />
              <AvatarFallback>{listing.cook.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{listing.cook.name}</p>
              {averageRating > 0 && (
                 <div className="flex items-center gap-1 text-xs text-muted-foreground">
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-500" />
                   <span>{averageRating.toFixed(1)} ({listing.reviews.length})</span>
                 </div>
              )}
            </div>
          </div>
        ) : <div />}
       
        <div className="text-right">
           <p className="text-lg font-bold text-primary">₹{listing.price}</p>
           <p className="text-xs text-muted-foreground">per meal</p>
        </div>
      </CardFooter>
       {role === 'cook' && (
        <CardFooter className="pt-0">
            <div className="flex w-full gap-2">
                <Button variant="outline" size="sm" className="w-full">
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                </Button>
                <Button variant="destructive" size="sm" className="w-full">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                </Button>
            </div>
        </CardFooter>
      )}
    </Card>
  );

  return role === 'eater' ? (
    <Link href={`/eater-dashboard/listings/${listing.id}`} className="group h-full">
        {cardContent}
    </Link>
  ) : (
     <Link href={`/dashboard/listings/${listing.id}`} className="group h-full">
        {cardContent}
    </Link>
  );
}
