import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { AiRecommendationsDialog } from '@/components/safari/ai-recommendations-dialog';
import { Sparkles, User } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-primary rounded-lg p-2">
            <Logo className="h-8 w-8 text-primary-foreground" />
          </div>
          <span className="font-headline text-2xl font-bold text-foreground">
            Safari Planner Pro
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="#converter"
              className="transition-colors hover:text-primary"
            >
              Exchange
            </Link>
            <Link
              href="#safaris"
              className="transition-colors hover:text-primary"
            >
              Safaris & Events
            </Link>
            <Link
              href="#calendar"
              className="transition-colors hover:text-primary"
            >
              Calendar
            </Link>
          </nav>
          <AiRecommendationsDialog>
            <Button size="lg" className="rounded-full font-bold">
              <Sparkles className="mr-2 h-5 w-5" />
              AI Planner
            </Button>
          </AiRecommendationsDialog>
          <Button variant="outline" size="icon" asChild>
            <Link href="/admin">
              <User className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
