import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest, getImageUrl } from "../api/client";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";
import { FOOD_TYPE_LABELS, formatTimeLeft } from "../components/DonationCard";
import { ExternalLinkIcon, MapPinIcon, NonVegIcon, PhoneIcon, VegIcon, WhatsAppIcon } from "../components/Icons";

const FALLBACK_IMAGE =
  "https://media.istockphoto.com/id/1320781421/photo/assorted-of-indian-food-top-view.jpg?s=612x612&w=0&k=20&c=x1d2ceCwEGn2TdJlrOM1Pw7T9_88I2ZienqfMwwdjDQ=";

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
    return <div className="max-w-4xl mx-auto px-4 py-12 text-espresso-700">Loading donation details...</div>;
  }

  if (!donation) {
    return <div className="max-w-4xl mx-auto px-4 py-12 text-terracotta-700">{error || "Donation not found."}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-bold text-forest-800 hover:text-terracotta-600 mb-4 inline-block transition"
      >
        &larr; Back
      </button>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-sm">{error}</div>
      )}

      <div className="bg-white rounded-3xl border border-parchment-300 overflow-hidden shadow-sm">
        <div className="h-72 bg-parchment-200">
          <img
            src={donation.imageUrl ? getImageUrl(donation.imageUrl) : FALLBACK_IMAGE}
            alt={donation.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <StatusBadge status={donation.status} />
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white text-espresso-900 border border-parchment-300 shadow-sm">
                  {donation.diet === "veg" ? (
                    <VegIcon className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <NonVegIcon className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{donation.diet === "veg" ? "Vegetarian" : "Non Vegetarian"}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-parchment-100 text-espresso-800 border border-parchment-300">
                  {FOOD_TYPE_LABELS[donation.foodType]}
                </span>
              </div>
              <h1 className="font-display text-3xl font-bold text-forest-900">{donation.title}</h1>
            </div>

            <div className="bg-gold-50 border border-gold-300 rounded-2xl px-5 py-3 text-right">
              <p className="font-display text-2xl font-bold text-forest-900 tabular-nums">{donation.quantityServings}</p>
              <p className="text-xs font-semibold text-gold-700">Estimated Servings</p>
            </div>
          </div>

          <p className="text-espresso-700 leading-relaxed">{donation.description}</p>

          <div className="grid sm:grid-cols-3 gap-4 bg-sage-50 border border-sage-200 rounded-2xl p-4 text-sm">
            <div>
              <span className="text-xs text-espresso-700 block">Prepared At</span>
              <span className="font-semibold text-forest-900">{new Date(donation.preparedAt).toLocaleString()}</span>
            </div>
            <div>
              <span className="text-xs text-espresso-700 block">Pickup Deadline</span>
              <span className="font-semibold text-terracotta-700">
                {new Date(donation.pickupBy).toLocaleString()} ({formatTimeLeft(donation.pickupBy)})
              </span>
            </div>
            <div>
              <span className="text-xs text-espresso-700 block">Locality</span>
              <span className="font-semibold text-forest-900">{donation.area}, {donation.city}</span>
            </div>
          </div>

          <div className="border-t border-parchment-200 pt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-espresso-700 uppercase font-bold tracking-wider">Donated By</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="font-bold text-forest-900">{donation.donor.organisationName}</p>
                <VerifiedBadge isVerified={donation.donor.isVerified} />
              </div>
              <p className="text-sm text-espresso-700">{donation.donor.name}</p>
            </div>

            {user.role === "receiver" && donation.status === "available" && (
              <button
                onClick={handleClaim}
                disabled={claiming}
                className="px-6 py-3 rounded-full bg-gold-400 text-forest-900 font-bold hover:bg-gold-300 transition shadow-sm border border-gold-500/40"
              >
                {claiming ? "Locking Donation..." : "Claim This Donation"}
              </button>
            )}
          </div>

          {donation.pickupAddress && (
            <div className="p-5 rounded-3xl bg-gold-50 border-2 border-gold-400/80 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                    Live Pickup Handoff
                  </span>
                  <p className="text-base font-bold text-forest-900">Unlocked Donor Contact Details</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-200 text-forest-900 border border-gold-400">
                  Exclusive Lock Active
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-sm bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gold-200">
                <div>
                  <span className="text-xs font-bold text-espresso-700 block uppercase tracking-wide">Donor Contact</span>
                  <p className="font-bold text-forest-900 mt-0.5">{donation.donor.name}</p>
                  <p className="text-espresso-800 text-xs mt-0.5 font-medium">{donation.donor.phone}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-espresso-700 block uppercase tracking-wide">Pickup Location</span>
                  <p className="font-semibold text-forest-900 mt-0.5">{donation.pickupAddress}</p>
                  <p className="text-xs text-espresso-700">{donation.area}, {donation.city}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`tel:${donation.donor.phone}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition shadow-sm"
                >
                  <PhoneIcon className="w-3.5 h-3.5" />
                  <span>Call {donation.donor.phone}</span>
                </a>
                <a
                  href={`https://wa.me/91${donation.donor.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi, this is regarding the surplus food pickup for "${donation.title}" on AnnaDaan.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition shadow-sm"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp Donor</span>
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(donation.pickupAddress + ", " + donation.area + ", " + donation.city)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-forest-900 border border-gold-400 text-xs font-bold hover:bg-gold-50 transition shadow-sm"
                >
                  <MapPinIcon className="w-3.5 h-3.5 text-terracotta-600" />
                  <span>Open Directions</span>
                  <ExternalLinkIcon className="w-3 h-3 text-gold-600" />
                </a>
              </div>
            </div>
          )}

          <div className="p-5 rounded-2xl bg-parchment-100 border border-parchment-300 text-xs text-espresso-700 space-y-1">
            <p className="font-bold text-forest-900 text-sm">Food Safety Reminder</p>
            <p>Check food aroma, container seal, and temperature before serving. Always collect before the pickup deadline.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
