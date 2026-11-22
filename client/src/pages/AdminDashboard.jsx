import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadDashboard() {
    setLoading(true);
    apiRequest("/api/admin/dashboard")
      .then((res) => {
        setStats(res.stats);
        setPending(res.pendingVerifications);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function approveUser(userId) {
    await apiRequest("/api/admin/users/" + userId + "/verify", {
      method: "PATCH",
      body: JSON.stringify({ isVerified: true })
    });
    loadDashboard();
  }

  if (loading || !stats) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-espresso-700">Loading admin statistics...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-forest-900">Admin Dashboard</h1>
          <p className="text-espresso-700 text-sm mt-1">Monitor platform impact, verify organisations, and moderate listings.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/users" className="px-5 py-2.5 rounded-full bg-forest-800 text-gold-100 text-sm font-bold">
            Manage Users
          </Link>
          <Link to="/admin/donations" className="px-5 py-2.5 rounded-full bg-gold-400 text-forest-900 text-sm font-bold">
            Manage Donations
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-parchment-300 border-t-4 border-t-forest-700 p-5">
          <p className="text-xs text-espresso-700 font-bold uppercase tracking-wider">Meals Shared</p>
          <p className="font-display text-3xl font-bold text-forest-900 mt-1 tabular-nums">{stats.mealsShared}</p>
        </div>
        <div className="bg-sage-50 rounded-2xl border border-sage-200 border-t-4 border-t-sage-600 p-5">
          <p className="text-xs text-sage-700 font-bold uppercase tracking-wider">Collected Donations</p>
          <p className="font-display text-3xl font-bold text-forest-800 mt-1 tabular-nums">{stats.collectedDonations}</p>
        </div>
        <div className="bg-white rounded-2xl border border-parchment-300 border-t-4 border-t-terracotta-500 p-5">
          <p className="text-xs text-terracotta-700 font-bold uppercase tracking-wider">Active Donors / Receivers</p>
          <p className="font-display text-3xl font-bold text-forest-900 mt-1 tabular-nums">{stats.activeDonors} / {stats.activeReceivers}</p>
        </div>
        <div className="bg-gold-100 rounded-2xl border border-gold-300 border-t-4 border-t-gold-500 p-5">
          <p className="text-xs text-gold-700 font-bold uppercase tracking-wider">Pending Verifications</p>
          <p className="font-display text-3xl font-bold text-forest-900 mt-1 tabular-nums">{stats.pendingCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-parchment-300 p-6 shadow-sm">
        <h2 className="font-display text-xl font-bold text-forest-900 mb-4">Pending Organisation Verifications</h2>
        {pending.length === 0 ? (
          <p className="text-sm text-espresso-700">All active organisations have been verified.</p>
        ) : (
          <div className="divide-y divide-parchment-200">
            {pending.map((u) => (
              <div key={u.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-forest-900">
                    {u.organisationName} ({u.role})
                  </p>
                  <p className="text-xs text-espresso-700">
                    {u.name} · {u.email} · {u.phone} · {u.area}, {u.city}
                  </p>
                </div>
                <button
                  onClick={() => approveUser(u.id)}
                  className="px-4 py-2 rounded-full bg-forest-800 text-gold-100 text-sm font-bold hover:bg-forest-900 transition"
                >
                  Approve Verification
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
