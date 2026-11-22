import React, { useEffect, useState } from "react";
import { apiRequest, getImageUrl } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";

export default function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function loadClaims() {
    setLoading(true);
    apiRequest("/api/claims/mine")
      .then((res) => setClaims(res.claims))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadClaims();
  }, []);

  async function handleCollect(claimId) {
    try {
      await apiRequest("/api/claims/" + claimId + "/collect", { method: "PATCH" });
      loadClaims();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRelease(claimId) {
    try {
      await apiRequest("/api/claims/" + claimId + "/release", { method: "DELETE" });
      loadClaims();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-forest-900">My Claimed Donations</h1>
        <p className="text-stone-600 text-sm mt-1">
          Coordinate pickup using donor contact details and mark donations collected once received.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
      )}

      {loading ? (
        <p className="text-stone-500">Loading your claims...</p>
      ) : claims.length === 0 ? (
        <div className="bg-white rounded-3xl border border-harvest-200 p-10 text-center text-stone-600">
          You have not claimed any donations yet.
        </div>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => {
            const d = claim.donation;
            return (
              <div
                key={claim.id}
                className="bg-white rounded-2xl border border-harvest-200 p-5 shadow-sm flex flex-col md:flex-row gap-5"
              >
                <div className="w-full md:w-44 h-36 rounded-xl bg-harvest-50 overflow-hidden shrink-0">
                  {d.imageUrl ? (
                    <img src={getImageUrl(d.imageUrl)} alt={d.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-stone-500">No Photo</div>
                  )}
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-forest-900">{d.title}</h2>
                    <StatusBadge status={d.status} />
                  </div>

                  <p className="text-xs text-stone-500">
                    {d.quantityServings} servings | Pickup by {new Date(d.pickupBy).toLocaleString()}
                  </p>

                  <div className="p-3.5 rounded-xl bg-harvest-50 border border-harvest-200 text-sm space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-forest-900">{d.donor.organisationName}</span>
                      <VerifiedBadge isVerified={d.donor.isVerified} />
                    </div>
                    <p className="text-xs text-stone-700">Contact: {d.donor.name} ({d.donor.phone})</p>
                    <p className="text-xs text-stone-700">Pickup Address: {d.pickupAddress}</p>
                  </div>

                  {d.status === "claimed" && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        onClick={() => handleCollect(claim.id)}
                        className="px-4 py-2 rounded-xl bg-forest-700 text-white text-sm font-bold hover:bg-forest-800 transition"
                      >
                        Mark Collected
                      </button>
                      <button
                        onClick={() => handleRelease(claim.id)}
                        className="px-4 py-2 rounded-xl bg-stone-100 text-stone-700 text-sm font-semibold hover:bg-stone-200 transition"
                      >
                        Release Claim
                      </button>
                    </div>
                  )}

                  {claim.collectedAt && (
                    <p className="text-xs text-emerald-800 font-semibold">
                      Collected on {new Date(claim.collectedAt).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
