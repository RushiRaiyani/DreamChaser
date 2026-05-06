import { CheckCircle2, Circle, Trash2, Calendar, User, Pencil } from 'lucide-react';
import { motion } from 'motion/react';

export const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`group relative flex items-start gap-4 rounded-xl border p-4 transition-all ${
        task.isCompleted
          ? 'border-teal-500/20 bg-teal-500/5'
          : 'border-border bg-white/5 hover:border-white/10'
      }`}
    >
      <button
        onClick={() => onToggle(task)}
        className={`mt-1 flex-shrink-0 transition-colors ${
          task.isCompleted
            ? 'text-teal-500'
            : 'text-gray-500 hover:text-white'
        }`}
      >
        {task.isCompleted ? (
          <CheckCircle2 size={24} />
        ) : (
          <Circle size={24} />
        )}
      </button>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4
            className={`font-medium transition-all ${
              task.isCompleted
                ? 'text-gray-500 line-through'
                : 'text-white'
            }`}
          >
            {task.title}
          </h4>

          <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            {/* EDIT BUTTON */}
            <button
              onClick={() => onEdit(task)}
              className="text-gray-500 hover:text-blue-400"
            >
              <Pencil size={18} />
            </button>

            {/* DELETE BUTTON */}
            <button
              onClick={() => onDelete(task)}
              className="text-gray-500 hover:text-red-400"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <p
          className={`mt-1 text-sm ${
            task.isCompleted ? 'text-gray-600' : 'text-gray-500'
          }`}
        >
          {task.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-gray-500">
          {task.dateOfCompletion && (
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>Due {task.dateOfCompletion}</span>
            </div>
          )}

          <div className="flex items-center gap-1">
            <User size={12} />
            <span>By {task.user_id.name}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
