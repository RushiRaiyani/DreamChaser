import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { LiquidProgress } from './LiquidProgress';
import { Users, Edit2, Trash2 } from 'lucide-react';
import axios from 'axios';
import { useBuckets } from '../context/BucketContext';
import { ConfirmModal } from './ConfirmModal';
import React, { useState } from 'react';


export const BucketCard = ({ bucket, isOwner, onEdit }) => {
  const navigate = useNavigate();
  const { setBuckets } = useBuckets();

  const members = bucket.users || [];
  const [confirmOpen, setConfirmOpen] = useState(false);
  const getCartoonAvatar = (seed) => {
    // Styles: 'adventurer', 'fun-emoji', 'bottts', 'avataaars', 'big-smile'
    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
  };

  function calculateProgress(bucket) {
    const total = bucket.tasks?.length || 0;
    if (total === 0) return 0;
    const completed = bucket.tasks.filter(task => task.isCompleted).length;
    return Math.round((completed / total) * 100);
  }

  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://localhost:8000/api/bucket-collections/${bucket._id}`,
        { withCredentials: true }
      );
      setBuckets(prev => prev.filter(b => b._id !== bucket._id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Delete failed");
    } finally {
      setConfirmOpen(false);
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        onClick={() => navigate(`/bucket/${bucket._id}`)}
        className="group relative cursor-pointer glass-panel p-6 transition-all border border-white/5 hover:border-teal-500/30"
      >
        {isOwner && (
          <div
            className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onEdit}
              className="p-1.5 rounded-full bg-black/40 backdrop-blur border border-white/10 hover:bg-white/10 transition"
            >
              <Edit2 size={14} className="text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setConfirmOpen(true);
              }}
              className="p-1.5 rounded-full bg-black/40 backdrop-blur border border-white/10 hover:bg-red-500/20 transition"
            >
              <Trash2 size={14} className="text-red-400" />
            </button>
          </div>
        )}

        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-display text-xl font-bold text-white group-hover:text-teal-500 transition-colors">
              {bucket.collectionName || 'Untitled Bucket'}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
              {bucket.description || 'No description provided.'}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex -space-x-2">
                {members.slice(0, 3).map((member, index) => (
                  <img
                    key={member._id || index}
                    // 🔥 Using the ID or Name as a seed for the random cartoon
                    src={getCartoonAvatar(member._id || member.name || index)}
                    alt={member.name || 'User'}
                    className="h-8 w-8 rounded-full border-2 border-[#1a1a1a] bg-gray-800 object-cover"
                  />
                ))}
                {members.length > 3 && (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1a1a1a] bg-gray-800 text-[10px] font-bold text-white">
                    +{members.length - 3}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Users size={14} />
                <span>{members.length} {members.length === 1 ? 'Curator' : 'Curators'}</span>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0">
            <LiquidProgress
              progress={calculateProgress(bucket)}
              color={bucket.accentColor || '#14b8a6'}
              size="md"
            />
          </div>
        </div>
      </motion.div>

      <ConfirmModal
        open={confirmOpen}
        message={`Delete "${bucket.collectionName}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
};
