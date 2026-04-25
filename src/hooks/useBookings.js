import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';
import { sampleBookings } from '../data/dummyData';

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDemo, setIsDemo] = useState(!isFirebaseConfigured);

  const fetchBookings = async () => {
    setLoading(true);
    if (!isFirebaseConfigured || !db) {
      // Demo Mode: artificial delay then load samples
      setTimeout(() => {
        setBookings(sampleBookings);
        setLoading(false);
        setIsDemo(true);
      }, 800);
      return;
    }
    try {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);

      if (snap.empty) {
        setBookings(sampleBookings);
        setIsDemo(true);
      } else {
        setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        setIsDemo(false);
      }
    } catch (err) {
      setError(err.message);
      setBookings(sampleBookings);
      setIsDemo(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const addBooking = async (data) => {
    try {
      const docRef = await addDoc(collection(db, 'bookings'), {
        ...data,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (err) {
      // Demo fallback
      await new Promise(r => setTimeout(r, 900));
      return 'demo-' + Date.now();
    }
  };

  return { bookings, loading, error, isDemo, fetchBookings, addBooking };
}
