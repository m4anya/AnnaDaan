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
            <h1 className="text-3xl font-extrabold text-forest-900">Donor Dashboard</h1>
            <VerifiedBadge isVerified={user.isVerified} />
          </div>
          <p className="text-stone-600 mt-1">{user.organisationName} ({user.area}, {user.city})</p>
        </div>
        <Link
          to="/donor/post"
          className="px-5 py-3 rounded-xl bg-harvest-400 text-forest-900 font-bold hover:bg-harvest-500 transition shadow-sm"
        >
          Post a New Donation
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Total Listed</p>
          <p className="text-3xl font-extrabold text-forest-900 mt-1">{summary.total}</p>
        </div>
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Available</p>
          <p className="text-3xl font-extrabold text-forest-700 mt-1">{summary.available}</p>
        </div>
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Claimed</p>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">{summary.claimed}</p>
        </div>
        <div className="bg-white rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-stone-500 font-semibold uppercase">Collected</p>
          <p className="text-3xl font-extrabold text-emerald-700 mt-1">{summary.collected}</p>
        </div>
        <div className="bg-harvest-100 rounded-2xl border border-harvest-200 p-5">
          <p className="text-xs text-amber-900 font-semibold uppercase">Meals Shared</p>
          <p className="text-3xl font-extrabold text-forest-900 mt-1">{summary.mealsShared}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-harvest-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-forest-900">Recent Donations</h2>
          <Link to="/donor/donations" className="text-sm font-semibold text-forest-700 hover:underline">
            Manage All
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-stone-500 py-6">Loading donations...</p>
        ) : donations.length === 0 ? (
          <p className="text-sm text-stone-500 py-6">You have not posted any food donations yet.</p>
        ) : (
          <div className="divide-y divide-stone-100">
            {donations.slice(0, 5).map((item) => (
              <div key={item.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-forest-900">{item.title}</h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {item.quantityServings} servings | Pickup by {new Date(item.pickupBy).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <Link
                    to={"/donations/" + item.id}
                    className="text-sm font-semibold text-forest-700 hover:underline"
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
