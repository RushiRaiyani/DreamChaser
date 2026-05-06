import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useBuckets } from '../context/BucketContext';
import { BucketCard } from '../components/BucketCard';
import { Layout } from '../components/Layout';
import { Search, Filter, Plus, X } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export const AllBuckets = () => {
  const { buckets, setBuckets, loading, error } = useBuckets();
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();


  const [modalOpen, setModalOpen] = useState(false);
  const [newBucketName, setNewBucketName] = useState('');
  const [newBucketDesc, setNewBucketDesc] = useState('');
  const [creating, setCreating] = useState(false);
  const [editingBucket, setEditingBucket] = useState(null);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
const [groupCode, setGroupCode] = useState('');
const [joining, setJoining] = useState(false);

  // Filtered buckets based on search term
  const filteredBuckets = buckets.filter(bucket =>
    bucket.collectionName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmitBucket = async () => {
  if (!newBucketName.trim()) return;

  try {
    setCreating(true);

    if (editingBucket) {
      // UPDATE
      const res = await axios.put(
        `http://localhost:8000/api/bucket-collections/${editingBucket._id}`,
        {
          collectionName: newBucketName,
          description: newBucketDesc
        },
        { withCredentials: true }
      );

      const updated = res.data.bucketCollection;

      setBuckets(prev =>
  prev.map(b =>
    b._id === updated._id
      ? { ...b, ...updated } // keep old tasks
      : b
  )
);

    } else {
      // CREATE
      const res = await axios.post(
        'http://localhost:8000/api/bucket-collections',
        {
          collectionName: newBucketName,
          description: newBucketDesc
        },
        { withCredentials: true }
      );

      setBuckets(prev => [res.data, ...prev]);
    }

    setModalOpen(false);
    setEditingBucket(null);
    setNewBucketName('');
    setNewBucketDesc('');
  } catch (e) {
    console.error(e);
    alert(e.response?.data?.error || e.message);
  } finally {
    setCreating(false);
  }
};

  if (loading) return <Layout><div>Loading buckets...</div></Layout>;
  if (error) return <Layout><div className="text-red-500">Error: {error}</div></Layout>;

  return (
    <Layout>
      <header className="mb-12">
        <h1 className="font-display text-4xl font-bold tracking-tight">All Buckets</h1>
        <p className="mt-4 text-lg text-gray-400">Explore all your collections of dreams and goals.</p>
      </header>

      {/* Search + Filter + Add */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search buckets..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-border bg-white/5 py-3 pl-12 pr-6 text-sm text-white outline-none focus:border-teal-500/50 focus:bg-white/10 transition-all"
          />
        </div>

        <div className="flex gap-2">  
  {/* Add bucket button */}
  <button
    onClick={() => {
      setEditingBucket(null);
      setNewBucketName('');
      setNewBucketDesc('');
      setModalOpen(true);
    }}
    className="flex items-center gap-2 rounded-full border border-border bg-teal-500 px-4 py-2 text-sm font-medium text-white hover:bg-teal-400 transition-all"
  >
    <Plus size={16} /> Add
  </button>

  {/* Join with group code */}
  <button
    onClick={() => setJoinModalOpen(true)}
    className="flex items-center gap-2 rounded-full border border-border bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-400 transition-all"
  >
    Join with Code
  </button>
</div>

      </div>

      {/* Bucket grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredBuckets.map((bucket, index) => {
  const isOwner = bucket.created_by === user._id;

  return (
    <motion.div
      key={bucket._id || bucket.id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
    >
      <BucketCard
  bucket={bucket}
  isOwner={isOwner}
  onEdit={() => {
    setEditingBucket(bucket);
    setNewBucketName(bucket.collectionName);
    setNewBucketDesc(bucket.description || '');
    setModalOpen(true);
  }}
/>

    </motion.div>
  );
})}
      </div>
{/* Show this ONLY if there are no buckets */}
{buckets.length === 0 && (
  <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
    <Plus size={48} className="text-teal-500" />

    <h3 className="text-2xl font-bold text-white">No Buckets Yet</h3>
    <p className="text-gray-400 max-w-md">
      You haven’t created any bucket collections yet. Start your adventure by creating your first bucket!
    </p>

    <button
      onClick={() => {
        setEditingBucket(null);
        setNewBucketName('');
        setNewBucketDesc('');
        setModalOpen(true);
      }}
      className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-white font-medium hover:bg-teal-400 transition-all"
    >
      <Plus size={16} /> Create Your First Bucket
    </button>
  </div>
)}

      {/* Modal for new bucket */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative w-full max-w-md rounded-xl bg-gray-800 p-6">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setModalOpen(false)}
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold mb-4">
  {editingBucket ? 'Edit Bucket' : 'Create New Bucket'}
</h2>

            <input
              type="text"
              placeholder="Bucket Name"
              value={newBucketName}
              onChange={e => setNewBucketName(e.target.value)}
              className="w-full rounded-md border border-gray-600 bg-gray-700 px-3 py-2 mb-3 text-white outline-none focus:border-teal-500"
            />
            <textarea
              placeholder="Description"
              value={newBucketDesc}
              onChange={e => setNewBucketDesc(e.target.value)}
              className="w-full rounded-md border border-gray-600 bg-gray-700 px-3 py-2 mb-3 text-white outline-none focus:border-teal-500 resize-none"
            />
            <button
  onClick={handleSubmitBucket}
  disabled={creating}
  className="w-full rounded-full bg-teal-500 px-6 py-2 font-medium text-white hover:bg-teal-400 transition-all disabled:opacity-50"
>
  {creating
    ? editingBucket
      ? 'Updating...'
      : 'Creating...'
    : editingBucket
    ? 'Update Bucket'
    : 'Create Bucket'}
</button>

          </div>
        </div>
      )}
      {joinModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
    <div className="relative w-full max-w-md rounded-xl bg-gray-800 p-6">
      <button
        className="absolute top-3 right-3 text-gray-400 hover:text-white"
        onClick={() => setJoinModalOpen(false)}
      >
        <X size={20} />
      </button>
      <h2 className="text-xl font-bold mb-4">Join Bucket with Code</h2>

      <input
        type="text"
        placeholder="Enter Group Code"
        value={groupCode}
        onChange={e => setGroupCode(e.target.value)}
        className="w-full rounded-md border border-gray-600 bg-gray-700 px-3 py-2 mb-3 text-white outline-none focus:border-teal-500"
      />

      <button
        onClick={async () => {
          if (!groupCode.trim()) return;
          try {
            setJoining(true);
            const res = await axios.post(
              `http://localhost:8000/api/bucket-collections/join`,
               { code: groupCode },
              { withCredentials: true }
            );
            setBuckets(prev => [res.data.bucket, ...prev]);
            alert('Joined successfully!');
            setJoinModalOpen(false);
            setGroupCode('');
          } catch (err) {
            console.error(err);
            alert(err.response?.data?.error || 'Failed to join bucket');
          } finally {
            setJoining(false);
          }
        }}
        disabled={joining}
        className="w-full rounded-full bg-blue-500 px-6 py-2 font-medium text-white hover:bg-blue-400 transition-all disabled:opacity-50"
      >
        {joining ? 'Joining...' : 'Join Bucket'}
      </button>
    </div>
  </div>
)}

    </Layout>
  );
};
