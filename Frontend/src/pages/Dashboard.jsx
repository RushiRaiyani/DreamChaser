import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion'; // Assuming framer-motion based on 'motion/react'
import { useBuckets } from '../context/BucketContext';
import { BucketCard } from '../components/BucketCard';
import { Layout } from '../components/Layout';
import { 
  ArrowRight, Sparkles, CheckCircle2, Clock, Target, Calendar, 
  Globe, Heart, Award, ShieldCheck, Zap, Map, ChevronRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import { ShootingStar } from '../components/ShootingStar'; 

export function Dashboard() {
  const { user, setUser } = useAuth();
  const { buckets } = useBuckets();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState(user?.name || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Helper logic for stats
  const stats = useMemo(() => {
    const totalBuckets = buckets.length;
    const completedTasks = buckets.reduce((total, b) => total + (b.tasks?.filter(t => t.isCompleted).length || 0), 0);
    const finishedBuckets = buckets.filter(b => b.tasks?.length > 0 && b.tasks?.every(t => t.isCompleted)).length;
    const activeTasks = buckets.reduce((total, b) => total + (b.tasks?.filter(t => !t.isCompleted).length || 0), 0);

    return [
      { label: 'Total Buckets', value: totalBuckets, icon: Target, color: 'text-teal-500' },
      { label: 'Tasks Completed', value: completedTasks, icon: CheckCircle2, color: 'text-emerald-500' },
      { label: 'Buckets Finished', value: finishedBuckets, icon: Sparkles, color: 'text-amber-500' },
      { label: 'Active Tasks', value: activeTasks, icon: Clock, color: 'text-violet-500' }
    ];
  }, [buckets]);

  const upcomingDeadlines = useMemo(() => {
    return buckets
      .flatMap(b => (b.tasks || []).map(t => ({ ...t, bucketName: b.name, bucketId: b._id })))
      .filter(t => !t.isCompleted && t.dateOfCompletion)
      .sort((a, b) => new Date(a.dateOfCompletion).getTime() - new Date(b.dateOfCompletion).getTime())
      .slice(0, 3);
  }, [buckets]);

  if (!user || !buckets) return <div className="min-h-screen flex items-center justify-center text-teal-500">Loading Your Legacy...</div>;

  return (
    <Layout>
      <ShootingStar />
      {/* Hero Header - Refined with Guest Page Style */}
      <header className="mb-12 pt-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 text-teal-400 mb-4"
        >
          <Sparkles size={18} className="animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em]">Design a Life Worth Remembering</span>
        </motion.div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              Welcome back, <span className="text-white">{user.name}</span>
              <button
                onClick={() => setIsModalOpen(true)}
                className="ml-4 inline-block text-gray-500 hover:text-teal-400 transition-colors"
                title="Edit Name"
              >
                <span className="text-xl">✏️</span>
              </button>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-gray-400 leading-relaxed">
              The tragedy of life is not that it ends so soon, but that we wait so long to begin it. 
              Today is your "right now."
            </p>
          </div>
        </div>
      </header>

      {/* Stats Grid - Enhanced glass effect */}
      <div className="grid grid-cols-2 gap-4 mb-16 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 border-white/5 hover:border-teal-500/30 transition-all group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`${stat.color} p-2 rounded-lg bg-white/5 group-hover:scale-110 transition-transform`}>
                <stat.icon size={20} />
              </div>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="text-4xl font-display font-bold text-gray-100">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_350px]">
        {/* Main Content Area */}
        <section>
          <div className="mb-8 flex items-end justify-between border-b border-white/5 pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold">Featured Buckets</h2>
              <p className="text-sm text-gray-500">Your core pillars of evolution</p>
            </div>
            <Link 
              to="/buckets" 
              className="flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-teal-300 transition-colors group"
            >
              Manage All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {buckets.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {buckets.slice(0, 4).map((bucket, index) => (
                <motion.div
                  key={bucket._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <BucketCard bucket={bucket} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-6 p-16 glass-panel border-dashed border-white/10 text-center">
              <div className="p-4 rounded-full bg-teal-500/10">
                <Target size={48} className="text-teal-500 animate-pulse" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-white">Your Legacy is a Blank Page</h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                  Transform your "someday" into "right now." Create your first bucket to begin.
                </p>
              </div>
              <Link 
                to="/buckets" 
                className="rounded-full bg-teal-500 px-8 py-3 font-bold text-black hover:bg-teal-400 transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)]"
              >
                Begin Your Legacy
              </Link>
            </div>
          )}
        </section>

        {/* Sidebar - Integrated Features & Deadlines */}
        <aside className="space-y-10">
          <section>
            <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-teal-500" />
              Upcoming Milestones
            </h3>
            <div className="space-y-4">
              {upcomingDeadlines.length > 0 ? upcomingDeadlines.map((task, index) => (
                <motion.div
                  key={task._id || index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="glass-panel p-4 border-l-2 border-l-teal-500/50 hover:bg-white/5 transition-colors"
                >
                  <div className="text-[10px] text-teal-500 font-bold uppercase tracking-wider mb-1">{task.bucketName}</div>
                  <h4 className="font-bold text-sm mb-2 text-gray-200">{task.title}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
                    <Clock size={12} />
                    <span>DUE {new Date(task.dateOfCompletion).toLocaleDateString()}</span>
                  </div>
                </motion.div>
              )) : (
                <div className="glass-panel p-6 text-center text-sm text-gray-500 italic">
                  No deadlines set. Living in the moment?
                </div>
              )}
            </div>
          </section>

          {/* New "System Health" inspired by features */}
          <section className="glass-panel p-6 bg-teal-500/5 border-teal-500/20">
            <h4 className="font-bold text-sm mb-4 flex items-center gap-2 uppercase tracking-widest text-teal-400">
              <ShieldCheck size={16} /> Privacy Status
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Your data is end-to-end encrypted. Only you can view your deepest ambitions.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-500">
              <Zap size={14} /> 
              <span>Cloud Sync Active</span>
            </div>
          </section>
        </aside>
      </div>

      {/* The Pillars Philosophy - Integrated from Guest Page */}
      <section className="my-24 py-16 border-y border-white/5 relative bg-white/[0.01]">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">The "Bucket" Philosophy</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Maintain balance across your life's thematic pillars to ensure holistic growth.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Venture", icon: <Globe />, desc: "Travel, adrenaline, and cultural immersion.", color: "text-blue-400" },
            { title: "Vitality", icon: <Heart />, desc: "Fitness, wellness, and mental longevity.", color: "text-rose-400" },
            { title: "Legacy", icon: <Award />, desc: "Career, impact, and personal growth.", color: "text-amber-400" }
          ].map((item, i) => (
            <div key={i} className="glass-panel p-8 text-center group hover:border-white/20 transition-all">
              <div className={`${item.color} mb-4 flex justify-center transform group-hover:scale-110 transition-transform`}>
                {React.cloneElement(item.icon, { size: 32 })}
              </div>
              <h3 className="text-lg font-bold mb-2 uppercase tracking-widest">{item.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Action - Integrated from Guest Page */}
      <section className="glass-panel relative overflow-hidden p-12 text-center border-teal-500/20 bg-gradient-to-b from-transparent to-teal-500/5">
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-bold mb-4">Your Best Chapter Starts Today</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto leading-relaxed">
            Continue curating your journey. Every small task completed is a brick laid in the foundation of your legacy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/buckets" 
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-bold text-black hover:bg-teal-400 transition-all"
            >
              Explore My Buckets
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Decorative Orbs */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
      </section>

      <footer className="mt-20 pb-10 text-center text-gray-600 text-[10px] tracking-[0.4em] uppercase">
        © {new Date().getFullYear()} Legacy Planner — Curating Human Potential
      </footer>

      {/* Modal remains the same but with refined glass-panel styling */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-panel p-8 rounded-2xl max-w-sm w-full border-white/10 shadow-2xl"
          >
            <h2 className="text-2xl font-display font-bold mb-6 text-white">Refine Your Identity</h2>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Enter name..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 mb-4 text-white focus:outline-none focus:border-teal-500 transition-colors"
            />
            {error && <p className="text-red-400 text-xs mb-4">{error}</p>}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-full text-gray-400 hover:text-white transition-colors text-sm font-bold"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  try {
                    setLoading(true);
                    const res = await fetch(`http://localhost:8000/api/users/${user._id}`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ name: newName }),
                    });
                    if (!res.ok) throw new Error("Failed to update");
                    const updatedUser = await res.json();
                    setUser(updatedUser);
                    setIsModalOpen(false);
                    setError("");
                  } catch (err) {
                    setError(err.message);
                  } finally {
                    setLoading(false);
                  }
                }}
                className="px-6 py-2 rounded-full bg-teal-500 text-black font-bold hover:bg-teal-400 disabled:opacity-50 transition-all text-sm"
                disabled={loading}
              >
                {loading ? "Updating..." : "Save Identity"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </Layout>
  );
}