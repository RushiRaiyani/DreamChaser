import { useState } from "react";
import { registerUser } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      alert("Signup successful");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col p-4 md:p-8">
      
      {/* HEADER / BACK BUTTON */}
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
        >
          <span>←</span> Back
        </button>
        <div className="text-right">
          <h1 className="text-xl font-bold tracking-tighter uppercase italic">Dream Chaser</h1>
          <p className="text-[10px] text-teal-500 uppercase tracking-widest">New Identity</p>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md border border-white/10 bg-[#111] p-8 md:p-12 shadow-2xl relative">
          
          {/* THE "CRAZY" BRAND ACCENT - A vertical sidebar indicator */}
          <div className="absolute top-0 right-0 w-1 h-full bg-teal-500"></div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-light tracking-tight uppercase">Join the <br/>Pursuit.</h2>
              <p className="text-gray-500 text-xs tracking-wide">Establish your credentials to begin chasing.</p>
            </div>

            <div className="space-y-4">
              {/* NAME INPUT */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-white/5 p-4 outline-none focus:border-teal-500/50 transition-all text-sm"
                  required
                />
              </div>

              {/* EMAIL INPUT */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Electronic Mail</label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@domain.com"
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-white/5 p-4 outline-none focus:border-teal-500/50 transition-all text-sm"
                  required
                />
              </div>

              {/* PASSWORD INPUT */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Passphrase</label>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-white/5 p-4 outline-none focus:border-teal-500/50 transition-all text-sm"
                  required
                />
              </div>
            </div>

            <div className="pt-6">
              <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-teal-500 transition-colors shadow-[0_0_20px_rgba(20,184,166,0.2)]">
                Create Account
              </button>
              
              <p className="mt-6 text-center text-[10px] text-gray-500 uppercase tracking-widest">
                Already a chaser? 
                <button 
                  type="button"
                  onClick={() => navigate("/login")}
                  className="ml-2 text-teal-500 hover:text-white transition-colors underline underline-offset-4"
                >
                  Sign In
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* SYSTEM STATUS FOOTER */}
      <div className="mt-auto pt-8 flex flex-wrap gap-8 justify-between items-end border-t border-white/5">
        <div className="text-[9px] text-gray-600 space-y-1">
          <p>STATUS: OPERATIONAL</p>
          <p>ENCRYPTION: AES-256</p>
        </div>
        <div className="text-[9px] text-gray-600 text-right space-y-1">
          <p>01 // REGISTER</p>
          <p>02 // DEFINE DREAMS</p>
          <p>03 // EXECUTE</p>
        </div>
      </div>
    </div>
  );
}