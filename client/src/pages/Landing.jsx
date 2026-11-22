import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";

const STEPS = [
  { number: "1", actor: "Donor", title: "Post Surplus Food", desc: "Share meal details, servings, pickup deadline, area, and a quick photo in minutes." },
  { number: "2", actor: "Receiver", title: "Browse and Filter", desc: "Shelters and NGOs filter nearby food by area, food category, diet, quantity, and time left." },
  { number: "3", actor: "Receiver", title: "Claim Exclusively", desc: "A database transaction locks the donation so only one organisation can claim it." },
  { number: "4", actor: "Platform", title: "Share Pickup Details", desc: "Once claimed, donor phone number and exact pickup address become visible to the claimer." },
  { number: "5", actor: "Receiver", title: "Collect on Time", desc: "The organisation picks up the food before the deadline and marks it collected." },
  { number: "6", actor: "Platform", title: "Track Real Impact", desc: "Meals shared and completed donations update automatically across the platform." }
];

export default function Landing() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    mealsShared: 0,
    completedDonations: 0,
    activeDonors: 0,
    activeReceivers: 0,
    availableNow: 0
  });

  useEffect(() => {
    apiRequest("/api/stats")
      .then((data) => setStats(data))
      .catch(() => {});
  }, []);

  function getPrimaryCta() {
    if (!user) return { to: "/auth", label: "Join AnnaDaan Today" };
    if (user.role === "donor") return { to: "/donor/post", label: "Post a Donation" };
    if (user.role === "receiver") return { to: "/browse", label: "Browse Available Food" };
    return { to: "/admin/dashboard", label: "Open Admin Panel" };
  }

  const cta = getPrimaryCta();

  return (
    <div>
      <section className="bg-gradient-to-br from-forest-800 via-forest-700 to-forest-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3.5 py-1 rounded-full bg-harvest-400/20 text-harvest-200 border border-harvest-400/40 text-xs font-semibold tracking-wide uppercase mb-4">
              Surplus Food Redistribution Across Delhi NCR
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              AnnaDaan: Turning Surplus Food Into Shared Meals
            </h1>
            <p className="mt-5 text-lg text-forest-100 max-w-2xl leading-relaxed">
              Somewhere a kitchen is throwing fresh food away, and somewhere a table sits empty. AnnaDaan connects restaurants, caterers, and hostels with shelters and community kitchens before good food spoils.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={cta.to}
                className="px-6 py-3.5 rounded-xl bg-harvest-400 text-forest-900 font-bold text-base hover:bg-harvest-500 transition shadow"
              >
                {cta.label}
              </Link>
              <Link
                to="/about"
                className="px-6 py-3.5 rounded-xl bg-white/10 text-white border border-white/25 font-semibold text-base hover:bg-white/20 transition"
              >
                Read Food Safety Guidelines
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-6 sm:p-8">
              <h2 className="text-sm font-bold uppercase tracking-wider text-harvest-200 mb-5">
                Live Platform Impact
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-forest-900/60 rounded-2xl p-4 border border-forest-600">
                  <p className="text-3xl font-extrabold text-harvest-400">{stats.mealsShared}</p>
                  <p className="text-xs text-forest-100 mt-1">Meals Shared</p>
                </div>
                <div className="bg-forest-900/60 rounded-2xl p-4 border border-forest-600">
                  <p className="text-3xl font-extrabold text-harvest-400">{stats.completedDonations}</p>
                  <p className="text-xs text-forest-100 mt-1">Completed Donations</p>
                </div>
                <div className="bg-forest-900/60 rounded-2xl p-4 border border-forest-600">
                  <p className="text-3xl font-extrabold text-white">{stats.activeDonors}</p>
                  <p className="text-xs text-forest-100 mt-1">Active Donors</p>
                </div>
                <div className="bg-forest-900/60 rounded-2xl p-4 border border-forest-600">
                  <p className="text-3xl font-extrabold text-white">{stats.activeReceivers}</p>
                  <p className="text-xs text-forest-100 mt-1">Active Receivers</p>
                </div>
              </div>
              <p className="text-xs text-harvest-200 mt-5">
                Currently {stats.availableNow} active food listing(s) ready for immediate pickup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">How It Works</span>
          <h2 className="text-3xl font-extrabold text-forest-900 mt-2">
            Six Simple Steps From Kitchen to Community
          </h2>
          <p className="text-stone-600 mt-3">
            Designed for speed, food safety, and zero duplicate pickups so perishable meals reach people on time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div key={step.number} className="bg-white rounded-2xl border border-harvest-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-xl bg-harvest-100 text-amber-900 font-extrabold flex items-center justify-center">
                  {step.number}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-forest-50 text-forest-700">
                  {step.actor}
                </span>
              </div>
              <h3 className="text-lg font-bold text-forest-900 mb-2">{step.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-harvest-100 border border-harvest-200 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold text-forest-900">
              Supporting UN Sustainable Development Goals
            </h2>
            <p className="text-stone-700 mt-2 max-w-2xl">
              AnnaDaan directly supports Goal 2 (Zero Hunger) and Goal 12 (Responsible Consumption and Production) using a fully open source software stack.
            </p>
          </div>
          <Link
            to="/auth"
            className="px-6 py-3 rounded-xl bg-forest-700 text-white font-bold hover:bg-forest-800 transition whitespace-nowrap"
          >
            Create an Account
          </Link>
        </div>
      </section>
    </div>
  );
}
