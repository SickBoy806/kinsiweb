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
    item.reviews.length > 0
      ? item.reviews.reduce((acc, r) => acc + r.rating, 0) / item.reviews.length
      : 0;

  return (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={item.image}
            alt={item.name}
            layout="fill"
            objectFit="cover"
            data-ai-hint={item.dataAiHint}
          />
        </div>
        <div className="p-6">
          <Badge variant="secondary" className="mb-2">{item.category}</Badge>
          <CardTitle className="font-headline text-2xl">{item.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <div className="mb-4 flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{item.location}</span>
        </div>
        <p className="text-sm text-muted-foreground">{item.description}</p>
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
          <Button variant="outline">View Reviews</Button>
        </ReviewsSheet>
      </CardFooter>
    </Card>
  );
}
