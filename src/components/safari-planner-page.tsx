'use client';

import { useState, useMemo, useCallback } from 'react';
import type { SafariEvent, Review } from '@/lib/types';
import { AppHeader } from '@/components/layout/header';
import { SafariCard } from '@/components/safari/safari-card';
import { CurrencyConverter } from '@/components/features/currency-converter';
import { EventCalendar } from '@/components/features/event-calendar';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Search } from 'lucide-react';

interface SafariPlannerPageProps {
  initialSafariEvents: SafariEvent[];
}

export function SafariPlannerPage({ initialSafariEvents }: SafariPlannerPageProps) {
  const [safariEvents, setSafariEvents] = useState<SafariEvent[]>(initialSafariEvents);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const maxPrice = useMemo(() => Math.max(...initialSafariEvents.map(e => e.price), 5000), [initialSafariEvents]);
  const [priceRange, setPriceRange] = useState([0, maxPrice]);

  const handleReviewAdded = useCallback((safariId: string, review: Review) => {
    setSafariEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === safariId
          ? { ...event, reviews: [...event.reviews, review] }
          : event
      )
    );
  }, []);
  
  const filteredEvents = useMemo(() => {
    return safariEvents.filter(event => {
      const searchMatch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.location.toLowerCase().includes(searchTerm.toLowerCase());
      const categoryMatch = categoryFilter === 'all' || event.category === categoryFilter;
      const priceMatch = event.price >= priceRange[0] && event.price <= priceRange[1];
      return searchMatch && categoryMatch && priceMatch;
    });
  }, [safariEvents, searchTerm, categoryFilter, priceRange]);

  const categories = useMemo(() => ['all', ...Array.from(new Set(initialSafariEvents.map(e => e.category)))], [initialSafariEvents]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <section id="converter" className="bg-gradient-to-b from-background via-background to-secondary py-20">
            <div className="container mx-auto px-4 text-center">
                <h1 className="font-headline text-4xl font-extrabold tracking-tight lg:text-6xl">
                    Currency Exchange
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Plan your budget with real-time exchange rates. Simple, fast, and accurate for all your travel needs.
                </p>
                <div className="mt-12">
                    <CurrencyConverter />
                </div>
            </div>
        </section>

        <section id="safaris" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Discover Your Next Adventure
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Explore breathtaking safaris, vibrant cultural events, and thrilling adventures tailored for you.
                </p>
            </div>
            
            <div className="mb-8 rounded-2xl border bg-card/80 p-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 items-center">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by name or location..." 
                            className="pl-10 h-12 rounded-lg"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="h-12 rounded-lg">
                                <SelectValue placeholder="Filter by category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(cat => (
                                     <SelectItem key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="col-span-1 space-y-2 lg:col-span-2">
                        <div className="flex justify-between text-sm px-1">
                            <label className="font-medium">Price Range</label>
                            <span className="font-mono text-muted-foreground">Up to ${priceRange[1] === maxPrice ? `${maxPrice.toLocaleString()}+` : priceRange[1].toLocaleString()}</span>
                        </div>
                        <Slider 
                            min={0}
                            max={maxPrice}
                            step={100}
                            value={[priceRange[1]]}
                            onValueChange={(value) => setPriceRange([0, value[0]])}
                        />
                    </div>
                </div>
            </div>

            {filteredEvents.length > 0 ? (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredEvents.map(item => (
                        <SafariCard key={item.id} item={item} onReviewAdded={handleReviewAdded} />
                    ))}
                </div>
            ) : (
                <div className="py-20 text-center text-muted-foreground">
                    <h3 className="text-xl font-semibold">No results found</h3>
                    <p>Try adjusting your search or filters.</p>
                </div>
            )}
            </div>
        </section>

        <section id="calendar" className="bg-secondary py-24">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="font-headline text-4xl font-extrabold tracking-tight lg:text-5xl">
                        Upcoming Events
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                       Never miss an adventure. Plan your trip around these amazing events.
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <EventCalendar events={safariEvents} />
                </div>
            </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Safari Planner Pro. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
