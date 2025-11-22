
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UtensilsCrossed, Users, MapPin, Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import headerImage from '@/lib/placeholder-images.json';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import type { UserRole } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function Home() {
  const heroImage = headerImage.placeholderImages.find(p => p.id === 'hero-image-1');
  const [role, setRole] = useState<UserRole>('eater');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary font-headline">Gharse</h1>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href={`/signup?role=${role}`}>Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative w-full h-[60vh] text-white">
          <div className="absolute inset-0 bg-black/50 z-10" />
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="relative z-20 flex flex-col items-center justify-center h-full text-center p-4">
            <h2 className="text-4xl md:text-6xl font-bold font-headline mb-4 text-shadow-lg">
              Gharse Community Kitchen
            </h2>
            <p className="text-lg md:text-xl max-w-2xl mb-8 text-shadow">
              Delicious, home-cooked meals, right in your neighborhood. Made with love, for you.
            </p>
          </div>
        </section>

        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-48 relative z-30">
            <Card className="max-w-xl mx-auto shadow-2xl">
              <CardContent className="p-8">
                 <div className="flex flex-col gap-6 items-center text-center">
                    <h3 className="text-2xl font-headline">Ready to Join?</h3>
                    <div className="flex items-center space-x-3">
                      <Label htmlFor="role-switcher" className={cn("transition-all text-lg", role === 'cook' ? 'text-muted-foreground' : 'font-bold')}>I want to EAT</Label>
                      <Switch
                        id="role-switcher"
                        checked={role === 'cook'}
                        onCheckedChange={(checked) => setRole(checked ? 'cook' : 'eater')}
                        aria-label="Switch between eating and cooking"
                      />
                      <Label htmlFor="role-switcher" className={cn("transition-all text-lg", role === 'eater' ? 'text-muted-foreground' : 'font-bold')}>I want to COOK</Label>
                    </div>
                  <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-transform hover:scale-105 w-full sm:w-auto">
                    <Link href={`/signup?role=${role}`}>Get Started as a {role === 'eater' ? 'Diner' : 'Cook'}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold font-headline">How It Works</h3>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Connecting communities through the joy of authentic home cooking.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <UtensilsCrossed className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Discover Meals</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Browse daily menus from talented home cooks near you.</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Visit & Eat</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Select a meal, see the location, and enjoy a warm meal in a welcoming home.</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Join the Community</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Share your culinary skills or simply enjoy food with new friends.</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Share the Love</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Leave reviews and support your local home cooks.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card text-card-foreground py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Gharse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
