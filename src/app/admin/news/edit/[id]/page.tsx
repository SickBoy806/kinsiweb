'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  getNewsArticle,
  addNewsArticle,
  updateNewsArticle,
} from '@/lib/news-service';
import type { NewsArticle } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const articleSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters long.'),
  content: z
    .string()
    .min(10, 'Content must be at least 10 characters long.'),
  status: z.enum(['Published', 'Draft']),
  category: z.enum(['News', 'Announcement']),
});

type ArticleFormValues = z.infer<typeof articleSchema>;

export default function ArticleEditPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const id = params.id as string;
  const isNew = id === 'new';

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      status: 'Draft',
      category: 'News',
    },
  });

  useEffect(() => {
    if (!isNew) {
      const fetchArticle = async () => {
        try {
          const articleData = await getNewsArticle(id);
          if (articleData) {
            reset(articleData);
          } else {
            toast({ title: 'Error', description: 'Article not found.', variant: 'destructive' });
            router.push('/admin/news');
          }
        } catch (error) {
          toast({ title: 'Error', description: 'Failed to fetch article data.', variant: 'destructive' });
        } finally {
          setIsFetching(false);
        }
      };
      fetchArticle();
    } else {
      setIsFetching(false);
    }
  }, [id, isNew, reset, router, toast]);

  const onSubmit: SubmitHandler<ArticleFormValues> = async (data) => {
    setIsLoading(true);
    try {
      if (isNew) {
        await addNewsArticle(data);
        toast({ title: 'Success', description: 'Article created successfully.' });
      } else {
        await updateNewsArticle(id, data);
        toast({ title: 'Success', description: 'Article updated successfully.' });
      }
      router.push('/admin/news');
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: `Failed to ${isNew ? 'create' : 'update'} article.`,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isFetching) {
    return <div className="flex h-48 items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className='flex items-center gap-4'>
            <Button variant="outline" size="icon" asChild>
                <Link href="/admin/news"><ArrowLeft className="h-4 w-4" /></Link>
            </Button>
            <div>
                <CardTitle>{isNew ? 'Add New Article' : 'Edit Article'}</CardTitle>
                <CardDescription>
                Fill in the details below to {isNew ? 'add a new article' : 'update the article'}.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...register('title')} />
            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
          </div>
          <div className="grid gap-3">
            <Label htmlFor="content">Content</Label>
            <Textarea id="content" {...register('content')} rows={10} />
            {errors.content && <p className="text-sm text-destructive">{errors.content.message}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <div className="grid gap-3">
                <Label htmlFor="category">Category</Label>
                <Select onValueChange={(value) => setValue('category', value as any)} defaultValue={control._defaultValues.category}>
                    <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="News">News</SelectItem>
                    <SelectItem value="Announcement">Announcement</SelectItem>
                    </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
            </div>
            <div className="grid gap-3">
              <Label htmlFor="status">Status</Label>
               <Select onValueChange={(value) => setValue('status', value as any)} defaultValue={control._defaultValues.status}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Published">Published</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && <p className="text-sm text-destructive">{errors.status.message}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-2">
             <Button variant="outline" type="button" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isNew ? 'Create Article' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
