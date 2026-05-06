import { motion } from 'motion/react';
import React from 'react';

export function ConfirmModal({ open, message, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={(e) => e.stopPropagation()}   // 🔥 ADD THIS
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}  // 🔥 ADD THIS
        className="glass-panel p-6 w-[350px]"
      >
        <p className="mb-6 text-sm">{message}</p>

        <div className="flex justify-end gap-4">
          <button
            onClick={(e) => {
              e.stopPropagation();   // 🔥 ADD THIS
              onCancel();
            }}
            className="px-4 py-2 bg-gray-600 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();   // 🔥 ADD THIS
              onConfirm();
            }}
            className="px-4 py-2 bg-red-500 rounded-lg"
          >
            Confirm
          </button>
        </div>
      </motion.div>
    </div>
  );
}
