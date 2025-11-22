'use client'

import type { Review } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Star } from 'lucide-react';
import { Separator } from '../ui/separator';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { Textarea } from '../ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface ReviewSectionProps {
  reviews: Review[];
}

const reviewSchema = z.object({
    rating: z.number().min(1, "Please select a rating").max(5),
    comment: z.string().min(10, "Comment must be at least 10 characters long.").max(500, "Comment must be 500 characters or less.")
});

export function ReviewSection({ reviews }: ReviewSectionProps) {
    const [rating, setRating] = useState(0);
    const { toast } = useToast();
    const form = useForm<z.infer<typeof reviewSchema>>({
        resolver: zodResolver(reviewSchema),
        defaultValues: {
            rating: 0,
            comment: ""
        }
    });

    const handleSetRating = (rate: number) => {
        setRating(rate);
        form.setValue("rating", rate);
        form.clearErrors("rating");
    }

    function onSubmit(values: z.infer<typeof reviewSchema>) {
        console.log(values);
        toast({
            title: "Review Submitted!",
            description: "Thank you for your feedback.",
        });
        form.reset();
        setRating(0);
    }
    
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Reviews & Opinions ({reviews.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* New Review Form */}
        <div className="p-6 border rounded-lg bg-secondary/50">
            <h3 className="font-semibold mb-4">Leave a Review</h3>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                     <FormField
                        control={form.control}
                        name="rating"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Your Rating</FormLabel>
                            <FormControl>
                               <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                    key={star}
                                    className={cn(
                                        "h-8 w-8 cursor-pointer transition-colors",
                                        rating >= star ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                    )}
                                    onClick={() => handleSetRating(star)}
                                    />
                                ))}
                               </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="comment"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Your Comment</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Share your experience with this meal..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <div className="flex justify-end">
                        <Button type="submit">Submit Review</Button>
                    </div>
                </form>
            </Form>
        </div>


        {/* Existing Reviews */}
        <div className="space-y-6">
          {reviews.length > 0 ? (
            reviews.map((review, index) => (
              <div key={review.id}>
                <div className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={review.author.avatarUrl} alt={review.author.name} />
                    <AvatarFallback>{review.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{review.author.name}</p>
                        <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-4 h-4",
                              i < review.rating ? "fill-yellow-400 text-yellow-500" : "fill-muted text-muted-foreground"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-muted-foreground">{review.comment}</p>
                  </div>
                </div>
                {index < reviews.length - 1 && <Separator className="mt-6" />}
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-8">Be the first to leave a review!</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
