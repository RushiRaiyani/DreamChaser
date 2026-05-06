import React from 'react';
import { Layout } from '../components/Layout';
import { 
  Sparkles, Target, CheckCircle2, Clock, Calendar, 
  Map, ShieldCheck, Zap, Globe, Heart, Award, ChevronRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ShootingStar } from '../components/ShootingStar'; 

export function DashboardGuest() {
  return (
    <Layout>
      <ShootingStar />
      {/* Hero Section */}
      <header className="mb-12 text-center pt-10">
        <div className="flex justify-center gap-3 text-teal-400 mb-4 animate-pulse">
          <Sparkles size={20} />
          <span className="text-sm font-semibold uppercase tracking-[0.3em]">Design a Life Worth Remembering</span>
        </div>
        <h1 className="font-display text-5xl font-bold tracking-tight md:text-6xl bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
          Stop Existing. <br /> Start Becoming.
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-xl text-gray-400 leading-relaxed">
          A sophisticated workspace to curate your bucket list, track your deepest ambitions, 
          and organize the steps to get there. 
        </p>
      </header>

      {/* Call-to-Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
        <Link
          to="/signup"
          className="group relative flex items-center justify-center rounded-full bg-teal-500 px-10 py-4 font-bold text-black hover:bg-teal-400 transition-all overflow-hidden"
        >
          <span className="relative z-10">Begin Your Legacy</span>
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-teal-400 to-emerald-400 transition-transform duration-300" />
        </Link>
        <Link
          to="/login"
          className="rounded-full border border-gray-700 px-10 py-4 font-bold text-white hover:border-teal-500 hover:text-teal-400 transition-all"
        >
          Member Login
        </Link>
      </div>

      {/* The Bucket Philosophy Section */}
      <section className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">The "Bucket" Philosophy</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Goals shouldn't be stressful. We help you categorize your dreams into thematic pillars 
            to ensure you aren't just succeeding in one area, but thriving in all.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Venture", icon: <Globe />, desc: "Travel, adrenaline, and cultural immersion.", color: "text-blue-400" },
            { title: "Vitality", icon: <Heart />, desc: "Fitness, wellness, and mental longevity.", color: "text-rose-400" },
            { title: "Legacy", icon: <Award />, desc: "Career, impact, and personal growth.", color: "text-amber-400" }
          ].map((item, i) => (
            <div key={i} className="glass-panel p-8 group hover:border-teal-500/50 transition-all cursor-default">
              <div className={`${item.color} mb-4 transform group-hover:scale-110 transition-transform`}>
                {React.cloneElement(item.icon, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Quote Break */}
      <section className="mb-24 py-20 border-y border-white/5 relative bg-white/[0.01]">
  {/* The container width is reduced to 2xl for a tighter, more poetic look */}
  <div className="max-w-2xl mx-auto text-center px-8">
    
    {/* Animated Decorative Quotation Mark */}
    <div className="text-teal-500/20 font-serif text-8xl absolute top-10 left-1/2 -translate-x-1/2 select-none pointer-events-none">
      “
    </div>

    <h2 className="relative z-10 text-2xl md:text-4xl font-serif italic leading-snug text-gray-200">
      "The tragedy of life is not that it ends so soon, 
      <br className="hidden md:block" /> 
      but that we wait so long to <span className="text-teal-400 drop-shadow-[0_0_15px_rgba(20,184,166,0.3)]">begin it</span>."
    </h2>   

    <div className="mt-8 flex items-center justify-center gap-4">
      <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-teal-500/50" />
      <cite className="text-teal-500 font-bold tracking-[0.2em] text-xs uppercase not-italic">
        W.M. Lewis
      </cite>
      <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-teal-500/50" />
    </div>
  </div>
</section>
      {/* Feature Highlights Grid */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-24">
        <div className="glass-panel p-6 hover:bg-white/5 transition-colors">
          <ShieldCheck size={24} className="text-teal-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Private by Design</h3>
          <p className="text-gray-400 text-sm">End-to-end privacy for your personal dreams. Your data is yours alone.</p>
        </div>
        <div className="glass-panel p-6 hover:bg-white/5 transition-colors">
          <Zap size={24} className="text-emerald-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Instant Sync</h3>
          <p className="text-gray-400 text-sm">From your morning commute to your midnight brainstorms. Always in sync.</p>
        </div>
        <div className="glass-panel p-6 hover:bg-white/5 transition-colors">
          <Map size={24} className="text-violet-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Visual Milestones</h3>
          <p className="text-gray-400 text-sm">Turn vague desires into actionable roadmaps with automated rewards.</p>
        </div>
        <div className="glass-panel p-6 hover:bg-white/5 transition-colors">
          <Target size={24} className="text-amber-500 mb-4" />
          <h3 className="font-bold text-lg mb-2">Deep Ambitions</h3>
          <p className="text-gray-400 text-sm">Advanced logic to help you break down 10-year goals into daily habits.</p>
        </div>
      </section>

      {/* Hero Call-to-Action */}
      <section className="glass-panel relative overflow-hidden p-16 text-center border-teal-500/20">
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-bold mb-4 text-white">Your Best Chapter Starts Today</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Join thousands of curators who are transforming their "someday" into "right now." 
            Create your first bucket and see where it takes you.
          </p>
          <Link
            to="/signup"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-bold text-black hover:bg-teal-400 transition-all"
          >
            Get Started Free
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent" />
      </section>

      <footer className="mt-20 pb-10 text-center text-gray-500 text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} Legacy Planner — Curating Human Potential
      </footer>
    </Layout>
  );
}