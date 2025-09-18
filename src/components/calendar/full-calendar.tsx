
'use client';

import { useState } from 'react';
import { eachDayOfInterval, endOfMonth, endOfWeek, format, startOfMonth, startOfWeek, isSameMonth, isToday, add, getDay } from 'date-fns';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Badge } from '../ui/badge';
import Link from 'next/link';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  projectId: string;
}

interface FullCalendarProps {
  events: CalendarEvent[];
}

export function FullCalendar({ events }: FullCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const firstDayOfMonth = startOfMonth(currentDate);
  const lastDayOfMonth = endOfMonth(currentDate);

  const daysInMonth = eachDayOfInterval({
    start: firstDayOfMonth,
    end: lastDayOfMonth,
  });

  const changeMonth = (amount: number) => {
    setCurrentDate(add(currentDate, { months: amount }));
  };
  
  const getEventsForDay = (day: Date) => {
    return events.filter(event => format(event.date, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'));
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => changeMonth(-1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-xl font-semibold">
            {format(currentDate, 'MMMM yyyy')}
          </h1>
          <Button variant="outline" size="icon" onClick={() => changeMonth(1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Event
        </Button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r p-6">
          <h2 className="text-lg font-semibold">Active Milestones</h2>
          <div className="mt-4 space-y-2">
            {/* Milestone placeholders */}
            <div className="rounded-md bg-muted p-3 text-sm">
              <p className="font-semibold">Website Redesign Launch</p>
              <p className="text-xs text-muted-foreground">Due in 5 days</p>
            </div>
             <div className="rounded-md bg-muted p-3 text-sm">
              <p className="font-semibold">Q3 Marketing Campaign</p>
              <p className="text-xs text-muted-foreground">Due in 12 days</p>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto">
          <div className="divide-y">
            {daysInMonth.map(day => (
              <div key={day.toString()} className="flex min-h-[120px] p-4">
                <div className="w-24 text-right">
                  <p className="text-sm text-muted-foreground">{format(day, 'EEE')}</p>
                  <p className={`text-2xl font-bold ${isToday(day) ? 'text-primary' : ''}`}>
                    {format(day, 'd')}
                  </p>
                </div>
                <div className="ml-4 flex-1 border-l pl-4">
                    <div className="space-y-2">
                        {getEventsForDay(day).map(event => (
                             <Link key={event.id} href={`/projects/${event.projectId}`}>
                                <div className="rounded-md border bg-card p-2 text-sm hover:bg-muted/50 cursor-pointer">
                                    <p className="font-semibold">{event.title}</p>
                                    <Badge variant="secondary" className="mt-1">{event.projectId}</Badge>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
