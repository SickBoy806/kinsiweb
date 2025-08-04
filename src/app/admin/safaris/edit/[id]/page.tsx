
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  getSafariEvent,
  addSafariEventWithImage,
  updateSafariEventWithImage
} from '@/lib/safari-service';
import type { SafariEvent } from '@/lib/types';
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
import { Loader2, ArrowLeft, Upload } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const imageSchema = z.custom<FileList>((v) => v instanceof FileList, {
  message: 'Image is required.',
}).optional();

const safariSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long.'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters long.'),
  location: z.string().min(2, 'Location is required.'),
  price: z.coerce.number().min(0, 'Price must be a positive number.'),
  category: z.enum(['Safari', 'Event', 'Cultural', 'Adventure']),
  image: imageSchema,
  imageUrl: z.string().url('Must be a valid URL.').optional(),
  dataAiHint: z.string().optional(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid date format',
  }),
});

type SafariFormValues = z.infer<typeof safariSchema>;

export default function SafariEditPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const id = params.id as string;
  const isNew = id === 'new';

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SafariFormValues>({
    resolver: zodResolver(safariSchema),
    defaultValues: {
      category: 'Safari',
    },
  });

  const imageFile = watch("image");

  useEffect(() => {
    if (imageFile && imageFile.length > 0) {
      const file = imageFile[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [imageFile]);


  useEffect(() => {
    if (!isNew) {
      const fetchEvent = async () => {
        try {
          const eventData = await getSafariEvent(id);
          if (eventData) {
            const formData = {
              ...eventData,
              imageUrl: eventData.image,
              date: new Date(eventData.date).toISOString().substring(0, 10)
            }
            reset(formData);
            setPreviewImage(eventData.image);
          } else {
            toast({ title: 'Error', description: 'Safari not found.', variant: 'destructive' });
            router.push('/admin/safaris');
          }
        } catch (error) {
          toast({ title: 'Error', description: 'Failed to fetch safari data.', variant: 'destructive' });
        } finally {
          setIsFetching(false);
        }
      };
      fetchEvent();
    } else {
      setIsFetching(false);
    }
  }, [id, isNew, reset, router, toast]);

  const onSubmit: SubmitHandler<SafariFormValues> = async (data) => {
    setIsLoading(true);
    try {
        const imageFile = data.image?.[0];
        
        if (isNew) {
            if (!imageFile) {
                toast({ title: 'Error', description: 'Please select an image to upload.', variant: 'destructive' });
                setIsLoading(false);
                return;
            }
            await addSafariEventWithImage(data, imageFile);
            toast({ title: 'Success', description: 'Safari created successfully.' });
        } else {
            await updateSafariEventWithImage(id, data, imageFile);
            toast({ title: 'Success', description: 'Safari updated successfully.' });
        }
        
        router.push('/admin/safaris');
        router.refresh();

    } catch (error) {
      toast({
        title: 'Error',
        description: `Failed to ${isNew ? 'create' : 'update'} safari.`,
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
                <Link href="/admin/safaris"><ArrowLeft className="h-4 w-4" /></Link>
            </Button>
            <div>
                <CardTitle>{isNew ? 'Add New Safari/Event' : 'Edit Safari/Event'}</CardTitle>
                <CardDescription>
                Fill in the details below to {isNew ? 'add a new item' : 'update the item'}.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 grid gap-6">
                <div className="grid gap-3">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" {...register('name')} />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
                <div className="grid gap-3">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" {...register('description')} rows={5} />
                    {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="grid gap-3">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" {...register('location')} />
                        {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="price">Price (USD)</Label>
                        <Input id="price" type="number" {...register('price')} />
                        {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="date">Date</Label>
                        <Input id="date" type="date" {...register('date')} />
                        {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="category">Category</Label>
                        <Select onValueChange={(value) => setValue('category', value as any)} defaultValue={control._defaultValues.category}>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                            <SelectItem value="Safari">Safari</SelectItem>
                            <SelectItem value="Event">Event</SelectItem>
                            <SelectItem value="Cultural">Cultural</SelectItem>
                            <SelectItem value="Adventure">Adventure</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
                    </div>
                </div>
                 <div className="grid gap-3">
                    <Label htmlFor="dataAiHint">AI Image Hint</Label>
                    <Input id="dataAiHint" {...register('dataAiHint')} placeholder="e.g. safari savanna" />
                    {errors.dataAiHint && <p className="text-sm text-destructive">{errors.dataAiHint.message}</p>}
                </div>
            </div>
            <div className="space-y-4">
                <Label>Image</Label>
                <div className="w-full aspect-video rounded-lg border-2 border-dashed border-muted-foreground flex items-center justify-center relative overflow-hidden">
                    {previewImage ? (
                        <Image src={previewImage} alt="Preview" layout="fill" objectFit="cover" />
                    ) : (
                        <div className="text-center text-muted-foreground">
                            <Upload className="mx-auto h-12 w-12" />
                            <p className="mt-2">Image Preview</p>
                        </div>
                    )}
                </div>
                <Input id="image" type="file" {...register('image')} accept="image/*" />
                {errors.image && <p className="text-sm text-destructive">{errors.image.message}</p>}
                <Input type="hidden" {...register('imageUrl')} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
             <Button variant="outline" type="button" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isNew ? 'Create Safari' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
