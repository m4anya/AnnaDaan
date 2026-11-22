import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import StatusBadge from "../components/StatusBadge";

export default function ManageDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadDonations() {
    setLoading(true);
    apiRequest("/api/admin/donations")
      .then((res) => setDonations(res.donations))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDonations();
  }, []);

  async function handleRemove(id) {
    await apiRequest("/api/admin/donations/" + id + "/remove", { method: "PATCH" });
    loadDonations();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-forest-900">Manage Donations</h1>
        <p className="text-stone-600 text-sm mt-1">Inspect all listings across the platform and remove inappropriate items.</p>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading donations...</p>
      ) : (
        <div className="bg-white rounded-3xl border border-harvest-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-800 text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3.5">Donation</th>
                <th className="px-4 py-3.5">Donor</th>
                <th className="px-4 py-3.5">Servings</th>
                <th className="px-4 py-3.5">Claimed By</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {donations.map((d) => (
                <tr key={d.id} className="hover:bg-harvest-50/50">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-forest-900">{d.title}</p>
                    <p className="text-xs text-stone-500">{d.area}, {d.city}</p>
                  </td>
                  <td className="px-4 py-3.5">{d.donor.organisationName}</td>
                  <td className="px-4 py-3.5 font-semibold">{d.quantityServings}</td>
                  <td className="px-4 py-3.5 text-stone-600">
                    {d.claim && d.claim.receiver ? d.claim.receiver.organisationName : "None"}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={d.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    {d.status !== "cancelled" && d.status !== "collected" ? (
                      <button
                        onClick={() => handleRemove(d.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 border border-red-200 text-xs font-bold hover:bg-red-100"
                      >
                        Remove
                      </button>
                    ) : (
                      <span className="text-xs text-stone-400">No Action</span>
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
