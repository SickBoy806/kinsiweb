'use client';

import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, MessageCircle, User } from 'lucide-react';
import type { SafariEvent, Review } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { addReview } from '@/lib/safari-service';

interface ReviewsSheetProps {
  item: SafariEvent;
  children: React.ReactNode;
  onReviewAdded: (safariId: string, review: Review) => void;
}

export function ReviewsSheet({ item, children, onReviewAdded }: ReviewsSheetProps) {
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.trim() || rating === 0) {
      toast({
        title: 'Incomplete Review',
        description: 'Please provide a comment and a rating.',
        variant: 'destructive',
      });
      return;
    }
    setIsSubmitting(true);

    try {
      const moderationResponse = await fetch('/api/moderation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewText: newReview }),
      });

      const moderationResult = await moderationResponse.json();

      if (!moderationResult.success || !moderationResult.data?.isAppropriate) {
        toast({
          title: 'Review Flagged',
          description:
            moderationResult.data?.flagReason ||
            'Your review could not be posted as it violates our community guidelines.',
          variant: 'destructive',
        });
      } else {
        const reviewToAdd = {
          author: 'CurrentUser', // In a real app, this would come from user session
          comment: newReview,
          rating,
          date: new Date(),
        };
        const addedReview = await addReview(item.id, reviewToAdd);
        onReviewAdded(item.id, addedReview);
        toast({
          title: 'Review Submitted',
          description: 'Thank you for your feedback!',
        });
        setNewReview('');
        setRating(0);
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'There was an error submitting your review. Please try again.',
        variant: 'destructive',
      });
    }

    setIsSubmitting(false);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-headline">Reviews for {item.name}</SheetTitle>
          <SheetDescription>
            See what others are saying and share your experience.
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-4" />
        {item.reviews && item.reviews.length > 0 ? (
          <ScrollArea className="flex-grow pr-4">
            <div className="space-y-6">
              {item.reviews.map((review) => (
                <div key={review.id} className="flex gap-4">
                  <Avatar>
                    <AvatarFallback><User /></AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{review.author}</p>
                      <div className="flex items-center gap-1 text-sm text-amber-500">
                        {review.rating} <Star className="h-4 w-4 fill-current" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(review.date).toLocaleDateString()}
                    </p>
                    <p className="mt-2 text-sm">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex flex-grow flex-col items-center justify-center gap-2 text-muted-foreground">
            <MessageCircle className="h-12 w-12" />
            <p>No reviews yet.</p>
            <p className="text-sm">Be the first to share your experience!</p>
          </div>
        )}
        <SheetFooter className="mt-4">
          <form onSubmit={handleSubmit} className="w-full space-y-4 border-t pt-6">
            <h3 className="text-lg font-semibold">Leave a Review</h3>
            <div>
              <Label>Rating</Label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-6 w-6 cursor-pointer transition-colors ${
                      rating >= star ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground'
                    }`}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="review-text">Your Comment</Label>
              <Textarea
                id="review-text"
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                placeholder="Tell us about your experience..."
                rows={4}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </Button>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
