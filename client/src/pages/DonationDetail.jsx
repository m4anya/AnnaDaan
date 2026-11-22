import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest, getImageUrl } from "../api/client";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";
import { FOOD_TYPE_LABELS, formatTimeLeft } from "../components/DonationCard";

export default function DonationDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [claiming, setClaiming] = useState(false);

  function loadDetail() {
    setLoading(true);
    apiRequest("/api/donations/" + id)
      .then((res) => setDonation(res.donation))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDetail();
  }, [id]);

  async function handleClaim() {
    setError("");
    setClaiming(true);
    try {
      await apiRequest("/api/claims/" + id, { method: "POST" });
      loadDetail();
    } catch (err) {
      setError(err.message);
    } finally {
      setClaiming(false);
    }
  }

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-12 text-stone-500">Loading donation details...</div>;
  }

  if (!donation) {
    return <div className="max-w-4xl mx-auto px-4 py-12 text-red-700">{error || "Donation not found."}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-semibold text-forest-700 hover:underline mb-4 inline-block"
      >
        Back
      </button>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
      )}

      <div className="bg-white rounded-3xl border border-harvest-200 overflow-hidden shadow-sm">
        {donation.imageUrl && (
          <div className="h-72 bg-harvest-50">
            <img src={getImageUrl(donation.imageUrl)} alt={donation.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <StatusBadge status={donation.status} />
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-harvest-100 text-amber-900">
                  {donation.diet === "veg" ? "Vegetarian" : "Non Vegetarian"}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-stone-100 text-stone-700">
                  {FOOD_TYPE_LABELS[donation.foodType]}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-forest-900">{donation.title}</h1>
            </div>

            <div className="bg-harvest-50 border border-harvest-200 rounded-2xl px-4 py-3 text-right">
              <p className="text-2xl font-extrabold text-forest-800">{donation.quantityServings}</p>
              <p className="text-xs text-stone-600">Estimated Servings</p>
            </div>
          </div>

          <p className="text-stone-700 leading-relaxed">{donation.description}</p>

          <div className="grid sm:grid-cols-3 gap-4 bg-forest-50/70 rounded-2xl p-4 text-sm">
            <div>
              <span className="text-xs text-stone-500 block">Prepared At</span>
              <span className="font-semibold text-forest-900">{new Date(donation.preparedAt).toLocaleString()}</span>
            </div>
            <div>
              <span className="text-xs text-stone-500 block">Pickup Deadline</span>
              <span className="font-semibold text-amber-800">
                {new Date(donation.pickupBy).toLocaleString()} ({formatTimeLeft(donation.pickupBy)})
              </span>
            </div>
            <div>
              <span className="text-xs text-stone-500 block">Locality</span>
              <span className="font-semibold text-forest-900">{donation.area}, {donation.city}</span>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-stone-500 uppercase font-semibold">Donated By</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="font-bold text-forest-900">{donation.donor.organisationName}</p>
                <VerifiedBadge isVerified={donation.donor.isVerified} />
              </div>
              <p className="text-sm text-stone-600">{donation.donor.name}</p>
            </div>

            {user.role === "receiver" && donation.status === "available" && (
              <button
                onClick={handleClaim}
                disabled={claiming}
                className="px-6 py-3 rounded-xl bg-harvest-400 text-forest-900 font-extrabold hover:bg-harvest-500 transition shadow"
              >
                {claiming ? "Locking Donation..." : "Claim This Donation"}
              </button>
            )}
          </div>

          {donation.pickupAddress && (
            <div className="p-5 rounded-2xl bg-harvest-100 border border-harvest-200 space-y-1">
              <p className="text-sm font-bold text-forest-900">Unlocked Pickup Contact Details</p>
              <p className="text-sm text-stone-800">Phone: {donation.donor.phone}</p>
              <p className="text-sm text-stone-800">Pickup Address: {donation.pickupAddress}</p>
            </div>
          )}

          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-700 space-y-1">
            <p className="font-bold text-forest-900 text-sm">Food Safety Reminder</p>
            <p>Check food aroma, container seal, and temperature before serving. Always collect before the pickup deadline.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
