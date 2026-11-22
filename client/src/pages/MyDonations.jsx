import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, getImageUrl } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";

export default function MyDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function loadDonations() {
    setLoading(true);
    apiRequest("/api/donations/mine")
      .then((res) => setDonations(res.donations))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDonations();
  }, []);

  async function handleCancel(id) {
    try {
      await apiRequest("/api/donations/" + id + "/cancel", { method: "PATCH" });
      loadDonations();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-forest-900">My Donations</h1>
          <p className="text-stone-600 text-sm mt-1">Track live claim status, edit open listings, or cancel when needed.</p>
        </div>
        <Link
          to="/donor/post"
          className="px-5 py-2.5 rounded-xl bg-harvest-400 text-forest-900 font-bold hover:bg-harvest-500 transition"
        >
          Post Food
        </Link>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
      )}

      {loading ? (
        <p className="text-stone-500">Loading your donations...</p>
      ) : donations.length === 0 ? (
        <div className="bg-white rounded-3xl border border-harvest-200 p-10 text-center">
          <p className="text-stone-600">No donations listed yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {donations.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-harvest-200 p-5 shadow-sm flex flex-col md:flex-row gap-5"
            >
              <div className="w-full md:w-44 h-36 rounded-xl bg-harvest-50 overflow-hidden shrink-0">
                {item.imageUrl ? (
                  <img src={getImageUrl(item.imageUrl)} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-stone-500">No Photo</div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-forest-900">{item.title}</h2>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="text-sm text-stone-600 mt-1">{item.description}</p>
                  <p className="text-xs text-stone-500 mt-2">
                    {item.quantityServings} servings | {item.area}, {item.city} | Pickup by {new Date(item.pickupBy).toLocaleString()}
                  </p>
                </div>

                {item.claim && item.claim.receiver && (
                  <div className="mt-3 p-3 rounded-xl bg-forest-50 border border-forest-200 text-xs text-forest-900 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold">Claimed by: </span>
                      <span>{item.claim.receiver.organisationName} ({item.claim.receiver.name}, {item.claim.receiver.phone})</span>
                    </div>
                    <VerifiedBadge isVerified={item.claim.receiver.isVerified} />
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-3">
                  {item.status === "available" && (
                    <Link
                      to={"/donor/post?edit=" + item.id}
                      className="px-4 py-2 rounded-xl bg-harvest-100 text-amber-900 text-sm font-semibold hover:bg-harvest-200 transition"
                    >
                      Edit Listing
                    </Link>
                  )}
                  {(item.status === "available" || item.status === "claimed") && (
                    <button
                      onClick={() => handleCancel(item.id)}
                      className="px-4 py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm font-semibold hover:bg-red-100 transition"
                    >
                      Cancel Donation
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
