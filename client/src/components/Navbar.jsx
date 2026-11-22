import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="bg-forest-800 text-white shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-harvest-400 text-forest-900 font-extrabold text-lg flex items-center justify-center shadow">
            A
          </span>
          <div>
            <span className="font-extrabold text-lg tracking-tight block leading-none">AnnaDaan</span>
            <span className="text-xs text-harvest-200 block">The Gift of Food</span>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm font-medium">
          <Link to="/" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
            Home
          </Link>
          <Link to="/about" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
            About and Guidelines
          </Link>

          {user && user.role === "donor" && (
            <>
              <Link to="/donor/dashboard" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Dashboard
              </Link>
              <Link to="/donor/post" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Post Food
              </Link>
              <Link to="/donor/donations" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                My Donations
              </Link>
            </>
          )}

          {user && user.role === "receiver" && (
            <>
              <Link to="/browse" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Browse Food
              </Link>
              <Link to="/receiver/claims" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                My Claims
              </Link>
            </>
          )}

          {user && user.role === "admin" && (
            <>
              <Link to="/admin/dashboard" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Admin Dashboard
              </Link>
              <Link to="/admin/users" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Manage Users
              </Link>
              <Link to="/admin/donations" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Manage Donations
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-forest-600">
              <Link to="/profile" className="px-2.5 py-1.5 rounded-lg hover:bg-forest-700 transition">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-xl bg-harvest-400 text-forest-900 font-bold hover:bg-harvest-500 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 rounded-xl bg-harvest-400 text-forest-900 font-bold hover:bg-harvest-500 transition"
            >
              Login or Sign Up
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
