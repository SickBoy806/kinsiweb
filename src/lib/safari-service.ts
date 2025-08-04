import { db, storage } from './firebase';
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  arrayUnion,
  getDoc,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import type { SafariEvent, Review } from './types';

export async function uploadImage(file: File, safariName: string): Promise<string> {
  const storageRef = ref(storage, `safari-images/${safariName}-${Date.now()}-${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}

export async function getSafariEvents(): Promise<SafariEvent[]> {
  const eventsCollection = collection(db, 'safariEvents');
  const snapshot = await getDocs(eventsCollection);
  if (snapshot.empty) {
    return [];
  }
  return snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as SafariEvent)
  );
}

export async function getSafariEvent(id: string): Promise<SafariEvent | null> {
  const docRef = doc(db, 'safariEvents', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as SafariEvent;
  } else {
    return null;
  }
}

export async function addSafariEventWithImage(
  data: Omit<SafariEvent, 'id' | 'reviews' | 'image'>,
  imageFile: File
): Promise<string> {
  const imageUrl = await uploadImage(imageFile, data.name);
  const eventData = {
    ...data,
    image: imageUrl,
    reviews: [],
    date: new Date(data.date).toISOString(),
  };
  const docRef = await addDoc(collection(db, 'safariEvents'), eventData);
  return docRef.id;
}

export async function updateSafariEventWithImage(
  id: string,
  data: Partial<Omit<SafariEvent, 'id' | 'reviews' | 'image'>>,
  imageFile?: File
): Promise<void> {
  let imageUrl = data.imageUrl;
  if (imageFile) {
    imageUrl = await uploadImage(imageFile, data.name!);
  }
  
  const eventData: Partial<SafariEvent> = {
    ...data,
    image: imageUrl!,
    date: new Date(data.date!).toISOString(),
  };
  delete (eventData as any).imageUrl; // remove temporary field

  const eventRef = doc(db, 'safariEvents', id);
  await updateDoc(eventRef, eventData);
}

// Keeping old functions for compatibility if needed, but they are deprecated by the new `WithImage` versions
export async function addSafariEvent(event: Omit<SafariEvent, 'id' | 'reviews'>): Promise<string> {
  const eventsCollection = collection(db, 'safariEvents');
  const docRef = await addDoc(eventsCollection, {
    ...event,
    reviews: [],
  });
  return docRef.id;
}

export async function updateSafariEvent(id: string, event: Partial<Omit<SafariEvent, 'id' | 'reviews'>>): Promise<void> {
  const eventRef = doc(db, 'safariEvents', id);
  await updateDoc(eventRef, event);
}


export async function deleteSafariEvent(id: string): Promise<void> {
  const eventRef = doc(db, 'safariEvents', id);
  await deleteDoc(eventRef);
}

export async function addReview(
  safariId: string,
  review: Omit<Review, 'id' | 'date'> & { date: Date }
): Promise<Review> {
  const newReview: Review = {
    ...review,
    id: `r${Date.now()}`,
    date: review.date.toISOString(),
  };

  const eventRef = doc(db, 'safariEvents', safariId);
  await updateDoc(eventRef, {
    reviews: arrayUnion(newReview),
  });
  return newReview;
}
