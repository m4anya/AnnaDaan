import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import { ArrowRightIcon } from "../components/Icons";

export default function ManageDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadDonations() {
    setLoading(true);
    apiRequest("/api/admin/donations")
      .then((res) => setDonations(res.donations || []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDonations();
  }, []);

  async function handleRemove(id) {
    if (!window.confirm("Are you sure you want to remove and cancel this donation?")) {
      return;
    }
    await apiRequest("/api/admin/donations/" + id + "/remove", { method: "PATCH" });
    loadDonations();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            Administrative Moderation
          </span>
          <h1 className="font-display text-3xl font-bold text-forest-900 mt-1">
            Manage Surplus Donations
          </h1>
          <p className="text-sm text-espresso-700 mt-1">
            Inspect all listings across Delhi NCR and remove inappropriate or expired batches.
          </p>
        </div>
        <Link
          to="/admin/dashboard"
          className="text-xs font-bold text-forest-800 hover:text-terracotta-600 transition inline-flex items-center gap-1"
        >
          <span>&larr; Admin Overview</span>
        </Link>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-12 text-center text-espresso-700">
          Loading donations...
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-parchment-300 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-900 text-gold-200 text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-5 py-4">Donation</th>
                <th className="px-5 py-4">Donor</th>
                <th className="px-5 py-4">Servings</th>
                <th className="px-5 py-4">Claimed By</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment-200">
              {donations.map((d) => (
                <tr key={d.id} className="hover:bg-gold-50/40 transition">
                  <td className="px-5 py-4">
                    <p className="font-bold text-forest-900">{d.title}</p>
                    <p className="text-xs text-espresso-700">{d.area}, {d.city}</p>
                  </td>
                  <td className="px-5 py-4 text-espresso-800 font-medium">
                    {d.donor.organisationName}
                  </td>
                  <td className="px-5 py-4 font-bold text-forest-800 tabular-nums">
                    {d.quantityServings}
                  </td>
                  <td className="px-5 py-4 text-espresso-700 text-xs font-medium">
                    {d.claim && d.claim.receiver ? (
                      <span className="font-bold text-forest-900">
                        {d.claim.receiver.organisationName}
                      </span>
                    ) : (
                      <span className="text-gray-400">Unclaimed</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={d.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    {d.status !== "cancelled" && d.status !== "collected" ? (
                      <button
                        onClick={() => handleRemove(d.id)}
                        className="px-3.5 py-1.5 rounded-full bg-terracotta-50 text-terracotta-700 border border-terracotta-200 text-xs font-bold hover:bg-terracotta-100 transition"
                      >
                        Remove Listing
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400 font-medium">Archived</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
