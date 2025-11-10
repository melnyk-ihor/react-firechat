import { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot, limit, type DocumentData, type Timestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

export interface Message {
  id: string;
  text: string;
  createdAt: Timestamp;
  uid: string;
  displayName: string | null;
  photoURL: string | null;
}

export const useMessages = (limitCount: number = 100) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const messagesRef = collection(db, 'messages');
    const q = query(
      messagesRef,
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messagesData: Message[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data() as DocumentData;
        messagesData.push({
          id: doc.id,
          text: data.text,
          createdAt: data.createdAt,
          uid: data.uid,
          displayName: data.displayName,
          photoURL: data.photoURL
        });
      });

      setMessages(messagesData.reverse());
      setLoading(false);
    });

    return unsubscribe;
  }, [limitCount]);

  return { messages, loading };
};
