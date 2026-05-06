import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useBuckets } from '../context/BucketContext';
import { Layout } from '../components/Layout';
import { TaskItem } from '../components/TaskItem';
import { TaskMapView } from '../components/TaskMapView';
import { LiquidProgress } from '../components/LiquidProgress';
import { ArrowLeft, Plus, X, ChevronRight } from 'lucide-react';
import axios from 'axios';
import {ConfirmModal} from '../components/ConfirmModal'

export function SingleBucket() {
  const navigate = useNavigate();
  const { buckets, setBuckets } = useBuckets();
  const { bucketId } = useParams();

  const bucket = buckets.find(b => b._id === bucketId);

  const [isAddingTask, setIsAddingTask] = useState(false);
  const [showMembers, setShowMembers] = useState(true);
  const [viewMode, setViewMode] = useState('list');

  const [isEditing, setIsEditing] = useState(false);
const [editingTaskId, setEditingTaskId] = useState(null);


  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newDate, setNewDate] = useState('');

const [confirmOpen, setConfirmOpen] = useState(false);
const [deleteTarget, setDeleteTarget] = useState(null);

  const [members, setMembers] = useState([]);
 const [memberToRemove, setMemberToRemove] = useState(null);

  const handleRemoveMember = (member) => {
  setMemberToRemove(member);
  setConfirmOpen(true);
  };
  
useEffect(() => {
  if (!buckets || !buckets.length) return;

  const formattedBuckets = buckets.map(bucket => ({
    ...bucket,
    tasks: (bucket.tasks || []).map(task => ({
      ...task,
      dateOfCompletion: task.dateOfCompletion
        ? new Date(task.dateOfCompletion).toISOString().split('T')[0]
        : ''
    }))
  }));

  setBuckets(formattedBuckets);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []); // <-- run only once



  // ✅ Fetch members from bucket.users
  useEffect(() => {
    const fetchMembers = async () => {
      if (!bucket?.users?.length) return;

      try {
        const userIds = bucket.users.map(u => u.user_id);

        const res = await axios.post(
          'http://localhost:8000/api/users/by-ids',
          { ids: userIds },
          { withCredentials: true }
        );

        setMembers(res.data);
      } catch (err) {
        console.error('Failed to fetch members', err);
      }
    };

    fetchMembers();
  }, [bucket]);

  if (!buckets.length) {
    return (
      <Layout>
        <div className="py-20 text-center">Loading...</div>
      </Layout>
    );
  }

  if (!bucket) {
    return (
      <Layout>
        <div className="py-20 text-center">Bucket not found</div>
      </Layout>
    );
  }

  const completedTasks =
    bucket.tasks?.filter(t => t.isCompleted).length || 0;

  const progress =
    bucket.tasks?.length > 0
      ? (completedTasks / bucket.tasks.length) * 100
      : 0;

  const handleAddEditTask = async (e) => {
    e.preventDefault();

    if (!newTitle.trim() || !newDescription.trim()) {
      alert('Title and Description are required');
      return;
    }

    try {
      setIsAddingTask(true);

      let res;

if (isEditing) {
  res = await axios.put(
    `http://localhost:8000/api/collections/${bucket.collectionId}/buckets/${editingTaskId}`,
    {
      title: newTitle,
      description: newDescription,
      dateOfCompletion: newDate || null
    },
    { withCredentials: true }
  );

  setBuckets(prev =>
    prev.map(b =>
      b._id === bucket._id
        ? {
            ...b,
            tasks: (b.tasks || []).map(t =>
  t._id === editingTaskId ? res.data : t
)
          }
        : b
    )
  );

} else {
  res = await axios.post(
    `http://localhost:8000/api/collections/${bucket._id}/buckets`,
    {
      title: newTitle,
      description: newDescription,
      dateOfCompletion: newDate || null,
      isCompleted: false
    },
    { withCredentials: true }
  );

  setBuckets(prev =>
    prev.map(b =>
      b._id === bucket._id
        ? { ...b, tasks: [...(b.tasks || []), res.data]
 }
        : b
    )
  );
}

      setNewTitle('');
      setNewDescription('');
      setNewDate('');
      setIsAddingTask(false);
    } catch (error) {
      console.error('Failed to add task:', error);
      alert(error.response?.data?.error || error.message);
      setIsAddingTask(false);
    }
  };

  const handleEditTask = (task) => {
  setIsAddingTask(true);
  setIsEditing(true);
  setEditingTaskId(task._id);

  setNewTitle(task.title);
  setNewDescription(task.description);
  setNewDate(task.dateOfCompletion || '');
};

const handleDeleteTask = (task) => {
  setDeleteTarget(task);
  setConfirmOpen(true);
};

  const confirmDeleteTask = async () => {

  // REMOVE MEMBER
  if (memberToRemove) {
  try {
    await axios.delete(
      `http://localhost:8000/api/bucket-collections/${bucket._id}/remove-user/${memberToRemove._id}`,
      { withCredentials: true }
    );

    setMembers(prev =>
      prev.filter(m => m._id !== memberToRemove._id)
    );

  } catch (err) {
    console.error(err);
  }

  setMemberToRemove(null);
  setConfirmOpen(false);
  return;
}

  // DELETE TASK
  if (!deleteTarget) return;

  try {
    await axios.delete(
      `http://localhost:8000/api/collections/${bucket.collectionId}/buckets/${deleteTarget._id}`,
      { withCredentials: true }
    );

    setBuckets(prev =>
      prev.map(b =>
        b._id === bucket._id
          ? {
              ...b,
              tasks: b.tasks.filter(t => t._id !== deleteTarget._id)
            }
          : b
      )
    );

  } catch (err) {
    console.error(err);
  }

  setDeleteTarget(null);
  setConfirmOpen(false);
};


const handleToggleTask = async (task) => {
  try {
    const res = await axios.put(
      `http://localhost:8000/api/collections/${bucket.collectionId}/buckets/${task._id}`,
      { isCompleted: !task.isCompleted },
      { withCredentials: true }
    );

    setBuckets(prev =>
      prev.map(b =>
        b._id === bucket._id
          ? {
              ...b,
              tasks: b.tasks.map(t =>
                t._id === task._id ? res.data : t
              )
            }
          : b
      )
    );
  } catch (err) {
    console.error(err);
  }
};

 


  return (
    
    <Layout>
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="grid gap-12 lg:grid-cols-[1fr_350px]">

        {/* LEFT SIDE */}
        <div>
          <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
  <div>
    <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
      {bucket.collectionName}
    </h1>
    <p className="mt-2 text-gray-400 text-sm">Group Code: <span className="font-bold text-teal-400">{bucket.groupCode}</span></p>
    <p className="mt-4 max-w-xl text-lg text-gray-500">
      {bucket.description}
    </p>
  </div>

  <LiquidProgress
    progress={progress}
    color={bucket.accentColor}
    size="lg"
  />
</header>
          <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <h2 className="font-display text-2xl font-bold">Tasks</h2>

                <div className="flex rounded-lg bg-white/5 p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition-all ${
                      viewMode === 'list'
                        ? 'bg-white/10 text-white'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    List
                  </button>

                  <button
                    onClick={() => setViewMode('map')}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition-all ${
                      viewMode === 'map'
                        ? 'bg-white/10 text-white'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    Softboard
                  </button>
                </div>
              </div>

              <button
                onClick={() => setIsAddingTask(true)}
                className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-all"
              >
                <Plus size={18} />
                Add Task
              </button>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {isAddingTask && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="glass-panel p-6 mb-6"
                  >
                    <form onSubmit={handleAddEditTask} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold">New Task</h3>
                        <button type="button" onClick={() => setIsAddingTask(false)}>
                          <X size={18} className="text-gray-500 hover:text-white" />
                        </button>
                      </div>

                      <input
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        required
                        placeholder="Task title..."
                        className="w-full rounded-lg border border-border bg-charcoal p-3 outline-none"
                      />

                      <textarea
                        value={newDescription}
                        onChange={e => setNewDescription(e.target.value)}
                        required
                        placeholder="Description..."
                        className="w-full rounded-lg border border-border bg-charcoal p-3 outline-none"
                      />

                      <div className="flex gap-4">
                        <input
                          type="date"
                          value={newDate}
                          onChange={e => setNewDate(e.target.value)}
                          className="flex-1 rounded-lg border border-border bg-charcoal p-3 outline-none"
                        />

                        <button
                          type="submit"
                          className="rounded-lg bg-teal-500 px-6 font-bold text-charcoal hover:bg-teal-400"
                        >
                          Add
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {viewMode === 'list' ? (
  bucket.tasks && bucket.tasks.length > 0 ? (
    bucket.tasks.map(task => (
      <TaskItem
        key={task._id}
        task={task}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        onToggle={handleToggleTask}
      />
    ))
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel flex flex-col items-center justify-center py-16 text-center"
    >
      <h3 className="font-display text-xl font-bold mb-2">
        Ready to start?
      </h3>
      <p className="text-gray-400 max-w-sm mb-6">
        This bucket is waiting for its first task.  
        Add something meaningful and start making progress.
      </p>

      <button
        onClick={() => setIsAddingTask(true)}
        className="rounded-full bg-teal-500 px-6 py-2 font-bold text-charcoal hover:bg-teal-400 transition"
      >
        Create First Task
      </button>
    </motion.div>
  )
) : (
  <TaskMapView
    bucketId={bucket._id}
    tasks={bucket.tasks}
  />
)}

            </div>
          </section>
        </div>

        {/* RIGHT SIDE (ASIDE) */}
        <aside className="space-y-8">

          {/* Members */}
          <section className="glass-panel p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Members</h3>
              <button
                onClick={() => setShowMembers(!showMembers)}
                className="text-teal-400"
              >
                <ChevronRight
                  className={`transition-transform ${
                    showMembers ? 'rotate-90' : ''
                  }`}
                />
              </button>
            </div>

            {showMembers && members.map(m => (
  <div key={m._id} className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
        {m.name?.charAt(0)}
      </div>
      <div>
        <p className="text-sm font-medium">{m.name}</p>
        <p className="text-xs text-gray-500">{m.email}</p>
      </div>
    </div>

    {/* Show Remove only if member is NOT the creator */}
    {m._id !== bucket.created_by && (
      <button
        onClick={() => handleRemoveMember(m)}
        className="text-xs text-red-400 hover:text-red-300"
      >
        Remove
      </button>
    )}
  </div>
))}


          </section>

          {/* Stats */}
          <section className="glass-panel p-6">
            <h3 className="font-display text-lg font-bold mb-4">Stats</h3>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Completion</span>
                <span className="font-bold text-teal-400">
                  {Math.round(progress)}%
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg bg-white/5 p-3 text-center">
                  <p className="text-xs text-gray-500 uppercase font-bold">Total</p>
                  <p className="text-xl font-bold">{bucket.tasks?.length}</p>
                </div>

                <div className="rounded-lg bg-white/5 p-3 text-center">
                  <p className="text-xs text-gray-500 uppercase font-bold">Done</p>
                  <p className="text-xl font-bold text-teal-400">
                    {completedTasks}
                  </p>
                </div>
              </div>
            </div>
          </section>

        </aside>

      </div>
      <ConfirmModal
  open={confirmOpen}
  message="Are you sure you want to delete this task?"
  onConfirm={confirmDeleteTask}
  onCancel={() => setConfirmOpen(false)}
/>

    </Layout>
  );
}
