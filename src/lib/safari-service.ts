import { db } from './firebase';
import { collection, getDocs, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import type { SafariEvent, Review } from './types';

export async function getSafariEvents(): Promise<SafariEvent[]> {
  const eventsCollection = collection(db, 'safariEvents');
  const snapshot = await getDocs(eventsCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SafariEvent));
}

export async function addReview(safariId: string, review: Omit<Review, 'id' | 'date'> & { date: Date }): Promise<Review> {
    const newReview: Review = {
        ...review,
        id: `r${Date.now()}`,
        date: review.date.toISOString(),
    };

    const eventRef = doc(db, 'safariEvents', safariId);
    await updateDoc(eventRef, {
        reviews: arrayUnion(newReview)
    });
    return newReview;
}
