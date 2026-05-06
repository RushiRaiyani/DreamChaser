import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext'; // import your auth context

const BucketContext = createContext(undefined);

export const BucketProvider = ({ children }) => {
  const [buckets, setBuckets] = useState([]);
  const { user } = useAuth();
  useEffect(() => {
    const fetchBuckets = async () => {
      if (!user) return;

      try {
        console.log('Fetching buckets for user:', user);

        const res = await axios.get('http://localhost:8000/api/bucket-collections', {
          withCredentials: true
        });

        // collections from backend
        const collections = res.data;

let filteredBuckets = [];

if (user?.role === 'admin') {
  // Admin sees everything
  filteredBuckets = collections;
} else {
  // Normal user: created + member buckets

  const myBuckets = collections.filter(
    c => c.created_by === user?._id
  );

  const memberBuckets = collections.filter(
    c => c.users?.some(u => u.user_id === user?._id)
  );

  // merge + remove duplicates
  const combined = [...myBuckets, ...memberBuckets];

  filteredBuckets = combined.filter(
    (bucket, index, self) =>
      index === self.findIndex(b => b._id === bucket._id)
  );
}

setBuckets(filteredBuckets);
      } catch (e) {
        console.error('Failed to fetch buckets:', e);
      }
    };

    fetchBuckets();
  }, [user]);

  const updateUser = updates => setUser(prev => ({ ...prev, ...updates }));

  return (
    <BucketContext.Provider value={{ buckets, setBuckets, user, updateUser }}>
      {children}
    </BucketContext.Provider>
  );
};

export const useBuckets = () => {
  const context = useContext(BucketContext);
  if (!context) throw new Error('useBuckets must be used within BucketProvider');
  return context;
};
