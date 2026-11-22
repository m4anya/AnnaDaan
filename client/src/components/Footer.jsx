import React from "react";
import { Link } from "react-router-dom";
import { BrandMark } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-forest-100 mt-20 border-t-4 border-gold-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center gap-3">
            <BrandMark className="w-9 h-9" />
            <div>
              <p className="font-display font-bold text-gold-300 text-lg leading-none">
                AnnaDaan: The Gift of Food
              </p>
              <p className="text-xs text-forest-200 mt-1">
                Surplus Food Redistribution Platform for Delhi NCR
              </p>
            </div>
          </div>
          <p className="text-xs text-forest-200/90 max-w-md leading-relaxed">
            Built by <span className="text-gold-200 font-semibold">Maanya Upmanyu Bajpai</span> and{" "}
            <span className="text-gold-200 font-semibold">Anushka Singh Jaat</span> for Open Source Technologies (BIT203), Indira Gandhi Delhi Technical University for Women.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2 text-xs">
          <p className="font-bold uppercase tracking-wider text-gold-300">Platform</p>
          <ul className="space-y-1.5 text-forest-200">
            <li><Link to="/" className="hover:text-gold-300 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold-300 transition">About &amp; Food Safety</Link></li>
            <li><Link to="/auth" className="hover:text-gold-300 transition">Sign In or Register</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2 text-xs">
          <p className="font-bold uppercase tracking-wider text-gold-300">Alignment &amp; License</p>
          <p className="text-forest-200 leading-relaxed">
            Supports UN SDG 2 (Zero Hunger) and SDG 12 (Responsible Consumption). Released under the MIT Open Source License.
          </p>
        </div>
      </div>
    </footer>
  );
}
