import { db } from './firebase';
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  getDoc,
  serverTimestamp,
  orderBy,
  query
} from 'firebase/firestore';
import type { NewsArticle } from './types';

const newsCollection = collection(db, 'newsArticles');

export async function getNewsArticles(): Promise<NewsArticle[]> {
  const q = query(newsCollection, orderBy('date', 'desc'));
  const snapshot = await getDocs(q);
  if (snapshot.empty) {
    return [];
  }
  return snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as NewsArticle)
  );
}

export async function getNewsArticle(id: string): Promise<NewsArticle | null> {
  const docRef = doc(db, 'newsArticles', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as NewsArticle;
  } else {
    return null;
  }
}

export async function addNewsArticle(article: Omit<NewsArticle, 'id' | 'date'>): Promise<string> {
  const docRef = await addDoc(newsCollection, {
    ...article,
    date: new Date().toISOString(),
  });
  return docRef.id;
}

export async function updateNewsArticle(id:string, article: Partial<Omit<NewsArticle, 'id' | 'date'>>): Promise<void> {
  const eventRef = doc(db, 'newsArticles', id);
  await updateDoc(eventRef, {
      ...article,
      date: new Date().toISOString()
  });
}

export async function deleteNewsArticle(id: string): Promise<void> {
  const eventRef = doc(db, 'newsArticles', id);
  await deleteDoc(eventRef);
}
