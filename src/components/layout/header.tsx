'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { LifeBuoy, LogOut, PlusCircle, Search, Settings, UtensilsCrossed, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import imageData from '@/lib/placeholder-images.json';
import type { ChangeEvent } from 'react';
import type { UserRole } from '@/lib/types';

export function Header({ onSearch, userRole }: { onSearch?: (query: string) => void, userRole: UserRole }) {
  const router = useRouter();
  const userAvatar = imageData.placeholderImages.find(p => p.id === 'avatar-2');

  const handleLogout = () => {
    router.push('/');
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSearch?.(e.target.value);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-primary font-headline text-xl">
          <UtensilsCrossed className="h-6 w-6" />
          <span>Gharse</span>
        </Link>

        {userRole === 'eater' && (
            <div className="flex-1 flex justify-center">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      placeholder="Search for dishes or cooks..." 
                      className="pl-10"
                      onChange={handleSearchChange}
                    />
                </div>
            </div>
        )}
        
        {userRole === 'cook' && <div className="flex-1" />}


        <div className="flex items-center gap-4">
          {userRole === 'cook' && (
            <Button asChild>
                <Link href="/dashboard/add-listing"><PlusCircle className="mr-2 h-4 w-4"/> List a New Meal</Link>
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" />}
                  <AvatarFallback>VK</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Vikram Mehta</p>
                  <p className="text-xs leading-none text-muted-foreground">vikram@example.com</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
               <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LifeBuoy className="mr-2 h-4 w-4" />
                <span>Support</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
