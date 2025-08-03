'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import type { SafariEvent } from '@/lib/types';
import { format } from 'date-fns';
import { Badge } from '../ui/badge';

interface EventCalendarProps {
  events: SafariEvent[];
}

export function EventCalendar({ events }: EventCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const eventDates = events.map((event) => event.date);
  const eventsByDate = events.reduce((acc, event) => {
    const dateKey = format(event.date, 'yyyy-MM-dd');
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(event);
    return acc;
  }, {} as Record<string, SafariEvent[]>);

  return (
    <Card className="shadow-xl rounded-2xl">
      <CardContent className="p-4 sm:p-6">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          modifiers={{
            event: eventDates,
          }}
          modifiersClassNames={{
            event: 'bg-primary/20 text-primary rounded-full',
          }}
          components={{
            DayContent: ({ date }) => {
              const dateKey = format(date, 'yyyy-MM-dd');
              const dayEvents = eventsByDate[dateKey];
              if (dayEvents) {
                return (
                    <Popover>
                        <PopoverTrigger asChild>
                            <div className="relative flex h-10 w-10 items-center justify-center p-0 rounded-full cursor-pointer hover:bg-secondary">
                                {date.getDate()}
                                <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-primary ring-2 ring-background"></span>
                            </div>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 rounded-xl">
                            <div className="grid gap-4">
                                <div className="space-y-2">
                                    <h4 className="font-medium leading-none">Events on {format(date, 'PPP')}</h4>
                                </div>
                                <div className="grid gap-2">
                                    {dayEvents.map(event => (
                                        <div key={event.id} className="grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0">
                                            <span className="flex h-2 w-2 translate-y-1 rounded-full bg-primary" />
                                            <div className="grid gap-1">
                                                <p className="text-sm font-medium leading-none">{event.name}</p>
                                                <p className="text-sm text-muted-foreground">{event.location}</p>
                                                <Badge variant="secondary" className='w-fit'>{event.category}</Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                );
              }
              return <div className="h-10 w-10 p-0 flex items-center justify-center rounded-full hover:bg-secondary">{date.getDate()}</div>;
            },
          }}
          className="rounded-md"
        />
      </CardContent>
    </Card>
  );
}
