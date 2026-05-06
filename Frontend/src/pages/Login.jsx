import { useState } from "react";
import { loginUser, forgotPassword } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { setUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [forgotEmail, setForgotEmail] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      setUser(res.data);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col p-4 md:p-8">
      
      {/* HEADER / BACK BUTTON */}
      <div className="flex justify-between items-center mb-12">
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
        >
          <span>←</span> Back
        </button>
        <div className="text-right">
          <h1 className="text-xl font-bold tracking-tighter uppercase italic">Dream Chaser</h1>
          <p className="text-[10px] text-teal-500 uppercase tracking-widest">Est. 2024</p>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md border border-white/10 bg-[#111] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          
          {/* DECORATIVE ACCENT LINE */}
          <div className="absolute top-0 left-0 w-full h-1 bg-teal-500"></div>

          {!showForgot ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-4xl font-light tracking-tight">Welcome back.</h2>
                <p className="text-gray-500 text-sm">Please enter your credentials to access your dreams.</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400">Identity</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-white/5 p-4 outline-none focus:border-teal-500/50 transition-all text-sm"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400">Security</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-white/5 p-4 outline-none focus:border-teal-500/50 transition-all text-sm"
                    required
                  />
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <button className="w-full py-4 bg-teal-500 text-black font-black uppercase tracking-widest text-xs hover:bg-white transition-colors">
                  Authenticate
                </button>
                
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowForgot(true)}
                    className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-teal-400 transition-colors"
                  >
                    Forgot Credentials?
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* FORGOT PASSWORD VIEW - Clean & Minimal */
            <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
              <div className="space-y-2">
                <h2 className="text-4xl font-light tracking-tight">Recovery.</h2>
                <p className="text-gray-500 text-sm">We'll send a reset link to your registered email.</p>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-white/5 p-4 outline-none focus:border-orange-500/50 transition-all text-sm"
                />
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => {/* handleForgotSubmit */}}
                  className="w-full py-4 border border-teal-500 text-teal-500 font-black uppercase tracking-widest text-xs hover:bg-teal-500 hover:text-black transition-all"
                >
                  Request Reset
                </button>
                <button
                  onClick={() => setShowForgot(false)}
                  className="w-full text-[10px] uppercase tracking-widest text-gray-500"
                >
                  Return to Sign In
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER BAR */}
      <div className="mt-auto pt-8 flex justify-between items-end border-t border-white/5">
        <div className="text-[10px] text-gray-600 space-y-1">
          <p>© 2026 DREAM CHASER LTD.</p>
          <p>BUILT FOR THE AMBITIOUS</p>
        </div>
        <div className="flex gap-4 opacity-30 grayscale hover:grayscale-0 transition-all">
          <div className="h-8 w-8 bg-white/10 rounded-full" />
          <div className="h-8 w-8 bg-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
}