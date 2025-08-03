export type Review = {
  id: string;
  author: string;
  comment: string;
  rating: number;
  date: Date;
};

export type SafariEvent = {
  id: string;
  name: string;
  description: string;
  location: string;
  price: number;
  category: 'Safari' | 'Event' | 'Cultural' | 'Adventure';
  image: string;
  dataAiHint: string;
  reviews: Review[];
  date: Date;
};
