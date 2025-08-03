import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { AiRecommendationsDialog } from '@/components/safari/ai-recommendations-dialog';
import { Sparkles } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="border-b border-white/10 bg-background/30 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">
            Safari Planner Pro
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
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
            <Link
              href="#converter"
              className="transition-colors hover:text-primary"
            >
              Converter
            </Link>
          </nav>
          <AiRecommendationsDialog>
            <Button>
              <Sparkles className="mr-2 h-4 w-4" />
              AI Recommendations
            </Button>
          </AiRecommendationsDialog>
        </div>
      </div>
    </header>
  );
}
