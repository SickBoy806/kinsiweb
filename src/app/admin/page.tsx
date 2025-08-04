
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AdminLayout } from './layout.client';
import { getSafariEvents } from '@/lib/safari-service';
import { getNewsArticles } from '@/lib/news-service';
import type { SafariEvent } from '@/lib/types';
import type { NewsArticle } from '@/lib/types';
import { Newspaper, Package, Star } from 'lucide-react';

function AdminDashboardContent() {
    const [stats, setStats] = useState({
        totalSafaris: 0,
        upcomingEvents: 0,
        newsArticles: 0,
        totalReviews: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                const safariEventsData = await getSafariEvents();
                const newsArticlesData = await getNewsArticles();

                const now = new Date();
                const upcomingEvents = safariEventsData.filter(e => new Date(e.date) > now).length;
                const totalSafaris = safariEventsData.length;
                const totalReviews = safariEventsData.reduce((acc, curr) => acc + (curr.reviews?.length || 0), 0);
                const newsArticles = newsArticlesData.length;

                setStats({
                    totalSafaris,
                    upcomingEvents,
                    newsArticles,
                    totalReviews
                });
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchStats();
    }, []);

  if (isLoading) {
    return <div className="flex h-48 items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }

  return (
     <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total Safaris
          </CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalSafaris}</div>
          <p className="text-xs text-muted-foreground">
            All safaris and events
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Upcoming Events
          </CardTitle>
           <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.upcomingEvents}</div>
          <p className="text-xs text-muted-foreground">
            Events scheduled in the future
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">News Articles</CardTitle>
          <Newspaper className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.newsArticles}</div>
          <p className="text-xs text-muted-foreground">
            Published articles
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total Reviews
          </CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalReviews}</div>
           <p className="text-xs text-muted-foreground">
            Across all safaris
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/admin/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AdminLayout>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            <h1 className="font-semibold text-lg md:text-2xl">Dashboard</h1>
            <AdminDashboardContent />
        </main>
    </AdminLayout>
  );
}
