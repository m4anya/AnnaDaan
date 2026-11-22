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
    return <div className="max-w-7xl mx-auto px-4 py-12 text-stone-500">Loading admin statistics...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-forest-900">Admin Dashboard</h1>
          <p className="text-stone-600 text-sm mt-1">Monitor platform impact, verify organisations, and moderate listings.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/users" className="px-4 py-2.5 rounded-xl bg-forest-700 text-white text-sm font-bold">
            Manage Users
          </Link>
          <Link to="/admin/donations" className="px-4 py-2.5 rounded-xl bg-harvest-400 text-forest-900 text-sm font-bold">
            Manage Donations
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Meals Shared</p>
          <p className="text-3xl font-extrabold text-forest-800 mt-1">{stats.mealsShared}</p>
        </div>
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Collected Donations</p>
          <p className="text-3xl font-extrabold text-emerald-700 mt-1">{stats.collectedDonations}</p>
        </div>
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Active Donors / Receivers</p>
          <p className="text-3xl font-extrabold text-forest-900 mt-1">{stats.activeDonors} / {stats.activeReceivers}</p>
        </div>
        <div className="bg-harvest-100 rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-amber-900 font-semibold uppercase">Pending Verifications</p>
          <p className="text-3xl font-extrabold text-amber-900 mt-1">{stats.pendingCount}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-harvest-200 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-forest-900 mb-4">Pending Organisation Verifications</h2>
        {pending.length === 0 ? (
          <p className="text-sm text-stone-500">All active organisations have been verified.</p>
        ) : (
          <div className="divide-y divide-stone-100">
            {pending.map((u) => (
              <div key={u.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-forest-900">
                    {u.organisationName} ({u.role})
                  </p>
                  <p className="text-xs text-stone-600">
                    {u.name} | {u.email} | {u.phone} | {u.area}, {u.city}
                  </p>
                </div>
                <button
                  onClick={() => approveUser(u.id)}
                  className="px-4 py-2 rounded-xl bg-forest-700 text-white text-sm font-bold hover:bg-forest-800 transition"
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
