'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import type { FoodListing } from "@/lib/types";
import { useState } from "react";
import { Minus, Plus, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Separator } from "../ui/separator";

interface PaymentModalProps {
  listing: FoodListing;
}

export function PaymentModal({ listing }: PaymentModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => {
      const newQuantity = prev + amount;
      if (newQuantity < 1) return 1;
      if (newQuantity > listing.servings) return listing.servings;
      return newQuantity;
    });
  };

  const handlePayment = () => {
    // Simulate payment processing
    toast({
      title: "Booking Confirmed!",
      description: `You've successfully booked ${quantity} meal(s). Enjoy!`,
    });
    setIsOpen(false);
    // Optionally redirect after a delay
    setTimeout(() => {
        router.push("/eater-dashboard");
    }, 1000);
  };

  const totalPrice = listing.price * quantity;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full bg-accent hover:bg-accent/90">Book a Meal</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Confirm Your Booking</DialogTitle>
          <DialogDescription>
            You are about to book a meal from {listing.cook.name}'s kitchen.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
            <div className="font-semibold text-lg">{listing.title}</div>
            
            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-2">
                    <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-10 text-center font-bold text-lg">{quantity}</span>
                     <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= listing.servings}
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Price Calculation */}
            <div className="space-y-2">
                <div className="flex justify-between text-muted-foreground">
                    <span>Price per meal</span>
                    <span>₹{listing.price.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between text-muted-foreground">
                    <span>Quantity</span>
                    <span>x {quantity}</span>
                </div>
            </div>
             <Separator />
             <div className="flex justify-between font-bold text-xl">
                    <span>Total Amount</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            <div className="text-xs text-center text-muted-foreground p-3 bg-secondary rounded-lg">
                You will be redirected to Razorpay's secure payment gateway to complete the transaction.
            </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button type="button" onClick={handlePayment} className="bg-primary hover:bg-primary/90">
             <CreditCard className="mr-2 h-4 w-4"/> Proceed to Pay ₹{totalPrice.toFixed(2)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
