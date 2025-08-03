'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { SafariEvent } from '@/lib/types';
import { MapPin, Star } from 'lucide-react';
import { ReviewsSheet } from './reviews-sheet';

interface SafariCardProps {
  item: SafariEvent;
  onReviewAdded: (safariId: string, review: any) => void;
}

export function SafariCard({ item, onReviewAdded }: SafariCardProps) {
  const averageRating =
    item.reviews && item.reviews.length > 0
      ? item.reviews.reduce((acc, r) => acc + r.rating, 0) / item.reviews.length
      : 0;

  return (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 rounded-2xl group">
      <CardHeader className="p-0">
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={item.dataAiHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
        <div className="p-6 pb-0 absolute bottom-0">
          <Badge variant="secondary" className="mb-2">{item.category}</Badge>
          <CardTitle className="font-headline text-2xl text-white">{item.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-4">
        <div className="mb-4 flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{item.location}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">{item.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0">
        <div className="flex flex-col">
            <span className="text-2xl font-bold">${item.price.toLocaleString()}</span>
             {averageRating > 0 && (
                <div className="flex items-center text-sm text-amber-500">
                    <Star className="mr-1 h-4 w-4 fill-current" />
                    <span>{averageRating.toFixed(1)} ({item.reviews.length})</span>
                </div>
            )}
        </div>
        <ReviewsSheet item={item} onReviewAdded={onReviewAdded}>
          <Button variant="outline" className="rounded-full font-semibold">View Reviews</Button>
        </ReviewsSheet>
      </CardFooter>
    </Card>
  );
}
