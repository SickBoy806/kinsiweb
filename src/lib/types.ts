export type Review = {
  id: string;
  author: string;
  comment: string;
  rating: number;
  date: string;
};

export type SafariEvent = {
  id:string;
  name: string;
  description: string;
  location: string;
  price: number;
  category: 'Safari' | 'Event' | 'Cultural' | 'Adventure';
  image: string;
  dataAiHint: string;
  reviews: Review[];
  date: string;
};

export type NewsArticle = {
    id: string;
    title: string;
    content: string;
    status: 'Published' | 'Draft';
    category: 'News' | 'Announcement';
    date: string;
};
