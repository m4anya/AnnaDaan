import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BrandMark, CloseIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleLogout() {
    logout();
    setMobileOpen(false);
    navigate("/");
  }

  function linkClass({ isActive }) {
    return (
      "px-3.5 py-1.5 rounded-full text-sm font-semibold transition " +
      (isActive
        ? "bg-forest-800 text-gold-100 border border-gold-500 shadow-sm"
        : "text-espresso-800 hover:bg-gold-50 hover:text-forest-900")
    );
  }

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gold-500/40 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <BrandMark className="w-10 h-10 transition-transform group-hover:scale-105" />
          <div>
            <span className="font-display font-bold text-xl text-forest-900 tracking-tight block leading-none">
              AnnaDaan
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 block mt-0.5">
              The Gift of Food
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1.5">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About &amp; Safety
          </NavLink>

          {user && user.role === "donor" && (
            <>
              <NavLink to="/donor/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/donor/post" className={linkClass}>
                Post Food
              </NavLink>
              <NavLink to="/donor/donations" className={linkClass}>
                My Donations
              </NavLink>
            </>
          )}

          {user && user.role === "receiver" && (
            <>
              <NavLink to="/browse" className={linkClass}>
                Browse Food
              </NavLink>
              <NavLink to="/receiver/claims" className={linkClass}>
                My Claims
              </NavLink>
            </>
          )}

          {user && user.role === "admin" && (
            <>
              <NavLink to="/admin/dashboard" className={linkClass}>
                Admin
              </NavLink>
              <NavLink to="/admin/users" className={linkClass}>
                Users
              </NavLink>
              <NavLink to="/admin/donations" className={linkClass}>
                Donations
              </NavLink>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-2 pl-3 ml-2 border-l border-gold-500/30">
              <NavLink to="/profile" className={linkClass}>
                Profile
              </NavLink>
              <button
                onClick={handleLogout}
                className="px-4 py-1.5 rounded-full bg-gold-200 text-forest-900 border border-gold-500 text-sm font-bold hover:bg-gold-300 transition shadow-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="ml-2 px-5 py-2 rounded-full bg-gold-100 text-forest-900 text-sm font-bold hover:bg-gold-200 transition shadow-sm border border-gold-500"
            >
              Sign In / Join
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl text-forest-900 hover:bg-forest-50 transition"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gold-500/30 bg-white px-4 py-4 space-y-2">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">
            Home
          </Link>
          <Link to="/about" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">
            About &amp; Safety
          </Link>
          {user && user.role === "donor" && (
            <>
              <Link to="/donor/dashboard" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Dashboard</Link>
              <Link to="/donor/post" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Post Food</Link>
              <Link to="/donor/donations" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">My Donations</Link>
            </>
          )}
          {user && user.role === "receiver" && (
            <>
              <Link to="/browse" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Browse Food</Link>
              <Link to="/receiver/claims" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">My Claims</Link>
            </>
          )}
          {user && user.role === "admin" && (
            <>
              <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Admin Dashboard</Link>
              <Link to="/admin/users" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Manage Users</Link>
              <Link to="/admin/donations" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Manage Donations</Link>
            </>
          )}
          {user ? (
            <div className="pt-2 border-t border-parchment-200 flex items-center justify-between gap-2">
              <Link to="/profile" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl text-sm font-semibold text-forest-900 hover:bg-forest-50">Profile</Link>
              <button onClick={handleLogout} className="px-4 py-2 rounded-xl bg-gold-200 border border-gold-500 text-forest-900 text-sm font-bold">Logout</button>
            </div>
          ) : (
            <Link to="/auth" onClick={() => setMobileOpen(false)} className="block text-center px-4 py-2.5 rounded-xl bg-gold-100 border border-gold-500 text-forest-900 text-sm font-bold">
              Sign In / Join
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
