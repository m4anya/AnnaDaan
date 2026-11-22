import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";

export default function DonorDashboard() {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    available: 0,
    claimed: 0,
    collected: 0,
    mealsShared: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/donations/mine")
      .then((res) => {
        setDonations(res.donations);
        setSummary(res.summary);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-3xl font-bold text-forest-900">Donor Dashboard</h1>
            <VerifiedBadge isVerified={user.isVerified} />
          </div>
          <p className="text-espresso-700 mt-1">{user.organisationName} ({user.area}, {user.city})</p>
        </div>
        <Link
          to="/donor/post"
          className="px-6 py-3 rounded-full bg-gold-400 text-forest-900 font-bold hover:bg-gold-300 transition shadow-sm border border-gold-500/40"
        >
          Post a New Donation
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-parchment-300 border-t-4 border-t-forest-700 p-5">
          <p className="text-xs text-espresso-700 font-bold uppercase tracking-wider">Total Listed</p>
          <p className="font-display text-3xl font-bold text-forest-900 mt-1 tabular-nums">{summary.total}</p>
        </div>
        <div className="bg-sage-50 rounded-2xl border border-sage-200 border-t-4 border-t-sage-600 p-5">
          <p className="text-xs text-sage-700 font-bold uppercase tracking-wider">Available</p>
          <p className="font-display text-3xl font-bold text-forest-800 mt-1 tabular-nums">{summary.available}</p>
        </div>
        <div className="bg-terracotta-50 rounded-2xl border border-terracotta-200 border-t-4 border-t-terracotta-500 p-5">
          <p className="text-xs text-terracotta-700 font-bold uppercase tracking-wider">Claimed</p>
          <p className="font-display text-3xl font-bold text-terracotta-700 mt-1 tabular-nums">{summary.claimed}</p>
        </div>
        <div className="bg-white rounded-2xl border border-parchment-300 border-t-4 border-t-forest-600 p-5">
          <p className="text-xs text-forest-700 font-bold uppercase tracking-wider">Collected</p>
          <p className="font-display text-3xl font-bold text-forest-800 mt-1 tabular-nums">{summary.collected}</p>
        </div>
        <div className="bg-gold-100 rounded-2xl border border-gold-300 border-t-4 border-t-gold-500 p-5">
          <p className="text-xs text-gold-700 font-bold uppercase tracking-wider">Meals Shared</p>
          <p className="font-display text-3xl font-bold text-forest-900 mt-1 tabular-nums">{summary.mealsShared}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-parchment-300 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-forest-900">Recent Donations</h2>
          <Link to="/donor/donations" className="text-sm font-bold text-terracotta-600 hover:underline">
            Manage All
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-espresso-700 py-6">Loading donations...</p>
        ) : donations.length === 0 ? (
          <p className="text-sm text-espresso-700 py-6">You have not posted any food donations yet.</p>
        ) : (
          <div className="divide-y divide-parchment-200">
            {donations.slice(0, 5).map((item) => (
              <div key={item.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-forest-900">{item.title}</h3>
                  <p className="text-xs text-espresso-700 mt-0.5">
                    {item.quantityServings} servings · Pickup by {new Date(item.pickupBy).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <Link
                    to={"/donations/" + item.id}
                    className="text-sm font-bold text-forest-800 hover:text-terracotta-600 transition"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
