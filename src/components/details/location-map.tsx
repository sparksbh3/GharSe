import type { FoodListing } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { MapPin } from 'lucide-react';
import Image from 'next/image';

interface LocationMapProps {
  location: FoodListing['location'];
}

export function LocationMap({ location }: LocationMapProps) {
  const mapImageUrl = `https://images.unsplash.com/photo-1586449480537-3a22cf98b04c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxkaWdpdGFsJTIwbWFwfGVufDB8fHx8MTc2MzgxMzY1Mnww&ixlib=rb-4.1.0&q=80&w=1080`;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <MapPin className="h-6 w-6 text-primary" />
          Location
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{location.address}</p>
        <div className="aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src={mapImageUrl}
            width={600}
            height={400}
            alt="Map placeholder showing a generic location"
            className="object-cover"
            data-ai-hint="digital map"
          />
           <div className="text-xs text-center text-muted-foreground mt-2">
            Map is for illustrative purposes only.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
