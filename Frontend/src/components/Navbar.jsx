import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutDashboard, Grid, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logo from "../../public/assets/logo2.png";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-charcoal/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        {/* LEFT SIDE */}
<div className="flex items-center gap-8">
  <NavLink to="/" className="flex items-center gap-4">
    
    {/* Logo Icon - Bigger */}
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black">
      <img
        src={logo}
        alt="Dream Chaser Logo"
        className="h-11 w-11 object-contain"
      />
    </div>

    {/* Brand Name */}
    <span className="text-2xl font-bold tracking-wide text-white">
      Dream Chaser
    </span>

  </NavLink>
</div>


        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 relative">
          {user ? (
            <>
              {/* Profile Circle */}
              <button
                onClick={() => setOpen(!open)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 text-white font-bold"
              >
                {user.name?.charAt(0).toUpperCase()}
              </button>

              {/* Dropdown */}
              {open && (
                <div className="absolute right-0 top-12 w-40 rounded-md bg-white text-black shadow-lg">
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/login")}
                className="rounded bg-white px-4 py-2 text-sm font-semibold text-charcoal shadow transition-colors hover:bg-gray-100"
              >
                Login
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/signup")}
                className="rounded bg-teal-500 px-4 py-2 text-sm font-semibold text-white shadow transition-colors hover:bg-teal-600"
              >
                Sign Up
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="flex items-center justify-center border-t border-border py-2 md:hidden">
        <NavItems />
      </div>
    </nav>
  );
};

const NavItems = () => (
  <>
    <NavLink
      to="/"
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
          isActive ? "text-white" : "text-gray-400 hover:text-white"
        }`
      }
    >
      <LayoutDashboard size={18} />
      <span>Dashboard</span>
    </NavLink>

    <NavLink
      to="/buckets"
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
          isActive ? "text-white" : "text-gray-400 hover:text-white"
        }`
      }
    >
      <Grid size={18} />
      <span>All Buckets</span>
    </NavLink>
  </>
);
