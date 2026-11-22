import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-forest-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-bold text-harvest-400 text-base">AnnaDaan: The Gift of Food</p>
          <p className="text-forest-200 text-xs mt-1">
            Open Source Technologies (BIT203) Course Project, Indira Gandhi Delhi Technical University for Women
          </p>
        </div>
        <div className="flex items-center gap-5 text-xs">
          <Link to="/" className="hover:text-harvest-400 transition">Home</Link>
          <Link to="/about" className="hover:text-harvest-400 transition">Food Safety Guidelines</Link>
          <Link to="/auth" className="hover:text-harvest-400 transition">Get Started</Link>
        </div>
      </div>
    </footer>
  );
}
