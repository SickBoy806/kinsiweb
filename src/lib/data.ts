import type { SafariEvent } from './types';
import { db } from './firebase';
import { collection, getDocs, writeBatch, doc } from 'firebase/firestore';

const initialSafariEvents: Omit<SafariEvent, 'id'>[] = [
  {
    name: 'Serengeti Grand Safari',
    description: 'Experience the Great Migration in the vast plains of the Serengeti.',
    location: 'Tanzania',
    price: 3500,
    category: 'Safari',
    image: 'https://placehold.co/600x400',
    dataAiHint: 'safari savanna',
    date: new Date('2024-08-15').toISOString(),
    reviews: [
      { id: 'r1', author: 'Jane Doe', rating: 5, comment: 'Absolutely breathtaking! A once in a lifetime experience.', date: new Date('2023-08-20').toISOString() },
      { id: 'r2', author: 'John Smith', rating: 4, comment: 'Great guides and amazing wildlife sightings.', date: new Date('2023-08-22').toISOString() },
    ],
  },
  {
    name: 'Masai Mara Cultural Tour',
    description: 'Immerse yourself in the rich culture of the Maasai people.',
    location: 'Kenya',
    price: 1200,
    category: 'Cultural',
    image: 'https://placehold.co/600x400',
    dataAiHint: 'maasai village',
    date: new Date('2024-09-05').toISOString(),
    reviews: [
      { id: 'r3', author: 'Emily White', rating: 5, comment: 'Learned so much and the people were so welcoming.', date: new Date('2023-09-10').toISOString() },
    ],
  },
  {
    name: 'Mount Kilimanjaro Climb',
    description: 'Conquer the highest peak in Africa with our expert guides.',
    location: 'Tanzania',
    price: 2800,
    category: 'Adventure',
    image: 'https://placehold.co/600x400',
    dataAiHint: 'kilimanjaro mountain',
    date: new Date('2024-07-20').toISOString(),
    reviews: [
       { id: 'r4', author: 'Mike Brown', rating: 5, comment: 'Tough but rewarding. The view from the top is unreal.', date: new Date('2023-07-28').toISOString() },
    ],
  },
  {
    name: 'Zanzibar Spice Festival',
    description: 'A vibrant celebration of spices, food, and music on the beautiful island of Zanzibar.',
    location: 'Tanzania',
    price: 800,
    category: 'Event',
    image: 'https://placehold.co/600x400',
    dataAiHint: 'spice market',
    date: new Date('2024-10-10').toISOString(),
    reviews: [],
  },
  {
    name: 'Gorilla Trekking in Uganda',
    description: 'An unforgettable encounter with mountain gorillas in Bwindi Impenetrable Forest.',
    location: 'Uganda',
    price: 4500,
    category: 'Safari',
    image: 'https://placehold.co/600x400',
    dataAiHint: 'mountain gorilla',
    date: new Date('2024-11-01').toISOString(),
    reviews: [
       { id: 'r5', author: 'Chris Green', rating: 5, comment: 'Magical experience. Seeing the gorillas up close was humbling.', date: new Date('2023-11-08').toISOString() },
    ],
  },
  {
    name: 'Victoria Falls Adventure',
    description: 'Witness the smoke that thunders and enjoy thrilling activities like bungee jumping.',
    location: 'Zambia/Zimbabwe',
    price: 1800,
    category: 'Adventure',
    image: 'https://placehold.co/600x400',
    dataAiHint: 'victoria falls',
    date: new Date('2024-06-25').toISOString(),
    reviews: [],
  },
];

export async function seedInitialData() {
  const eventsCollection = collection(db, 'safariEvents');
  const snapshot = await getDocs(eventsCollection);
  if (snapshot.empty) {
    console.log('Seeding initial data...');
    const batch = writeBatch(db);
    initialSafariEvents.forEach(eventData => {
      const docRef = doc(collection(db, 'safariEvents'));
      batch.set(docRef, eventData);
    });
    await batch.commit();
    console.log('Initial data seeded.');
  }
}

export const currencies = {
  USD: { name: 'United States Dollar', symbol: '$', rate: 1 },
  EUR: { name: 'Euro', symbol: '€', rate: 0.93 },
  GBP: { name: 'British Pound', symbol: '£', rate: 0.79 },
  JPY: { name: 'Japanese Yen', symbol: '¥', rate: 157.24 },
  KES: { name: 'Kenyan Shilling', symbol: 'KSh', rate: 130.50 },
  TZS: { name: 'Tanzanian Shilling', symbol: 'TSh', rate: 2580.00 },
};
