'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { SafariEventRecommendationsOutput } from '@/ai/flows/safari-event-recommendations';
import { ScrollArea } from '../ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Loader2, MapPin, Sparkles } from 'lucide-react';
import { Badge } from '../ui/badge';

const recommendationSchema = z.object({
  interests: z.string().min(3, 'Please tell us what you are interested in.'),
  budget: z.coerce.number().min(100, 'Budget must be at least $100.'),
  locationPreferences: z.string().min(3, 'Please enter a location preference.'),
  duration: z.string().min(1, 'Please specify a duration.'),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

export function AiRecommendationsDialog({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] =
    useState<SafariEventRecommendationsOutput['recommendations'] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
  });

  const onSubmit: SubmitHandler<RecommendationFormValues> = async (data) => {
    setIsLoading(true);
    setRecommendations(null);
    setError(null);
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success && result.data) {
        setRecommendations(result.data.recommendations);
      } else {
        setError(result.error || 'An unknown error occurred.');
      }
    } catch (e) {
      setError('Failed to fetch recommendations.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2 text-2xl">
            <Sparkles className="h-6 w-6 text-primary" />
            Personalized AI Recommendations
          </DialogTitle>
          <DialogDescription>
            Fill out your preferences below, and our AI will suggest the perfect
            safaris and events for you.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="interests">Interests</Label>
              <Input id="interests" {...register('interests')} placeholder="e.g., wildlife, hiking, culture" />
              {errors.interests && <p className="text-sm text-destructive">{errors.interests.message}</p>}
            </div>
            <div>
              <Label htmlFor="budget">Budget (USD)</Label>
              <Input id="budget" type="number" {...register('budget')} placeholder="e.g., 2000" />
              {errors.budget && <p className="text-sm text-destructive">{errors.budget.message}</p>}
            </div>
            <div>
              <Label htmlFor="location">Preferred Location</Label>
              <Input id="location" {...register('locationPreferences')} placeholder="e.g., Kenya, Tanzania" />
              {errors.locationPreferences && <p className="text-sm text-destructive">{errors.locationPreferences.message}</p>}
            </div>
            <div>
              <Label htmlFor="duration">Preferred Duration</Label>
              <Input id="duration" {...register('duration')} placeholder="e.g., 7 days, a weekend" />
              {errors.duration && <p className="text-sm text-destructive">{errors.duration.message}</p>}
            </div>
            <DialogFooter className="pt-4">
                <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : (
                    'Get Recommendations'
                )}
                </Button>
            </DialogFooter>
          </form>

          <div className="relative rounded-lg border bg-card">
            <ScrollArea className="h-[400px] p-4">
              {isLoading && (
                <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="mt-4 font-semibold">Our AI is thinking...</p>
                   <p className="text-sm">Please wait a moment.</p>
                </div>
              )}
              {error && (
                <div className="flex h-full items-center justify-center text-destructive">
                  <p>{error}</p>
                </div>
              )}
              {recommendations && (
                <div className="space-y-4">
                  {recommendations.length > 0 ? (
                     recommendations.map((rec, index) => (
                        <Card key={index} className="bg-background">
                            <CardHeader>
                                <CardTitle className="font-headline text-lg">{rec.name}</CardTitle>
                                <Badge variant="outline" className="w-fit">{rec.category}</Badge>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <p className="text-muted-foreground">{rec.description}</p>
                                <div className="flex justify-between items-center text-xs">
                                    <span className="flex items-center"><MapPin className="mr-1 h-3 w-3" />{rec.location}</span>
                                    <span>{rec.duration}</span>
                                    <span className="font-bold text-primary">${rec.price}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                        <p>No recommendations found for these criteria.</p>
                    </div>
                  )}
                </div>
              )}
               {!isLoading && !error && !recommendations && (
                <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                    <Sparkles className="h-12 w-12" />
                    <p className="mt-4 font-semibold">Your recommendations will appear here.</p>
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
