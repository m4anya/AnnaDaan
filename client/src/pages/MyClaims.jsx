import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, getImageUrl } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  CheckIcon,
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  NonVegIcon,
  PhoneIcon,
  UtensilsIcon,
  VegIcon,
  WhatsAppIcon
} from "../components/Icons";
import { formatTimeLeft } from "../components/DonationCard";

const FALLBACK_IMAGE =
  "https://media.istockphoto.com/id/1320781421/photo/assorted-of-indian-food-top-view.jpg?s=612x612&w=0&k=20&c=x1d2ceCwEGn2TdJlrOM1Pw7T9_88I2ZienqfMwwdjDQ=";

export default function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  function loadClaims() {
    setLoading(true);
    apiRequest("/api/claims/mine")
      .then((res) => setClaims(res.claims || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadClaims();
  }, []);

  async function handleCollect(claimId) {
    if (!window.confirm("Confirm that this surplus food batch has been picked up and inspected?")) {
      return;
    }
    setActionLoading(claimId);
    try {
      await apiRequest("/api/claims/" + claimId + "/collect", { method: "PATCH" });
      loadClaims();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(null);
    }
  }

  async function handleRelease(claimId) {
    if (!window.confirm("Are you sure you want to release this claim? The batch will immediately become available to other NGOs.")) {
      return;
    }
    setActionLoading(claimId);
    try {
      await apiRequest("/api/claims/" + claimId + "/release", { method: "DELETE" });
      loadClaims();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(null);
    }
  }

  const activeClaims = claims.filter((c) => c.donation.status === "claimed");
  const collectedClaims = claims.filter((c) => c.donation.status === "collected");
  const totalMealsRescued = collectedClaims.reduce(
    (sum, c) => sum + (c.donation.quantityServings || 0),
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header & Impact Summary */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            Shelter &amp; NGO Operations
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-1">
            My Claimed Food Batches
          </h1>
          <p className="text-sm text-espresso-700 mt-1">
            Manage your claimed batches, coordinate immediate collection via direct contact, and mark food collected to log impact.
          </p>
        </div>

        <Link
          to="/browse"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition shadow-sm border border-gold-400/40"
        >
          <span>Find More Food</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-parchment-300 border-t-4 border-t-forest-700 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-espresso-700">Pending Pickups</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-terracotta-700 mt-1 tabular-nums">
            {activeClaims.length}
          </p>
        </div>
        <div className="bg-sage-50 rounded-2xl border border-sage-200 border-t-4 border-t-sage-600 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-sage-700">Completed Collections</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-forest-800 mt-1 tabular-nums">
            {collectedClaims.length}
          </p>
        </div>
        <div className="bg-gold-50 rounded-2xl border border-gold-300 border-t-4 border-t-gold-500 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-gold-700">Total Meals Rescued</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-forest-900 mt-1 tabular-nums">
            {totalMealsRescued}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-12 text-center text-espresso-700">
          Loading your claimed donations...
        </div>
      ) : claims.length === 0 ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-gold-100 border-2 border-gold-400 text-forest-900 mx-auto flex items-center justify-center">
            <UtensilsIcon className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-forest-900">No Active Claims</h2>
            <p className="text-sm text-espresso-700 max-w-md mx-auto mt-1">
              You haven&apos;t claimed any food donations yet. Browse live listings from local Delhi NCR kitchens and lock a batch before it expires.
            </p>
          </div>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-800 text-gold-200 font-bold text-sm hover:bg-forest-900 transition shadow-sm border border-gold-400/40"
          >
            <span>Browse Available Food</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {claims.map((claim) => {
            const d = claim.donation;
            const isVeg = d.diet === "veg";
            const isClaimed = d.status === "claimed";
            const isCollected = d.status === "collected";
            const cleanPhone = (d.donor?.phone || "").replace(/\D/g, "");

            return (
              <article
                key={claim.id}
                className="bg-white rounded-3xl border border-parchment-300 shadow-sm overflow-hidden flex flex-col lg:flex-row gap-6 p-6 sm:p-7 transition hover:shadow-md hover:border-gold-400"
              >
                {/* Photo & Badges */}
                <div className="w-full lg:w-60 h-48 lg:h-auto rounded-2xl bg-forest-50 overflow-hidden relative shrink-0">
                  <img
                    src={d.imageUrl ? getImageUrl(d.imageUrl) : FALLBACK_IMAGE}
                    alt={d.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/60 via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-espresso-900 border border-parchment-300 shadow-sm">
                      {isVeg ? (
                        <VegIcon className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <NonVegIcon className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{isVeg ? "Veg" : "Non-Veg"}</span>
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-between text-white text-[11px] font-semibold">
                    <span className="bg-espresso-900/75 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
                      {d.quantityServings} servings
                    </span>
                    <span className="bg-espresso-900/75 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
                      {formatTimeLeft(d.pickupBy)}
                    </span>
                  </div>
                </div>

                {/* Content & Action Center */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={d.status} />
                        <span className="text-xs text-espresso-700 font-semibold">
                          Claimed {new Date(claim.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <Link
                        to={"/donations/" + d.id}
                        className="text-xs font-bold text-forest-800 hover:text-terracotta-600 transition inline-flex items-center gap-1"
                      >
                        <span>Full Listing</span>
                        <ArrowRightIcon className="w-3 h-3" />
                      </Link>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900 leading-snug">
                      {d.title}
                    </h2>
                    <p className="text-xs text-espresso-700 mt-1 line-clamp-2">
                      {d.description}
                    </p>

                    <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-terracotta-700">
                      <ClockIcon className="w-4 h-4 shrink-0" />
                      <span>Pickup Deadline: {new Date(d.pickupBy).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Unlocked Contact & Routing Actions */}
                  <div className="bg-gold-50/70 rounded-2xl p-4 border border-gold-200/80 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-forest-900">
                          {d.donor ? d.donor.organisationName : "Donor"}
                        </span>
                        {d.donor && <VerifiedBadge isVerified={d.donor.isVerified} />}
                      </div>
                      <span className="text-[11px] font-bold text-gold-700 uppercase tracking-wider">
                        Donor Contact Handoff
                      </span>
                    </div>

                    <div className="text-xs text-espresso-800 space-y-1">
                      <p>
                        <strong className="text-forest-900">Contact Person:</strong> {d.donor?.name || "N/A"} ({d.donor?.phone || "N/A"})
                      </p>
                      <p className="flex items-start gap-1">
                        <MapPinIcon className="w-3.5 h-3.5 text-terracotta-600 shrink-0 mt-0.5" />
                        <span><strong>Pickup Address:</strong> {d.pickupAddress}, {d.area}, {d.city}</span>
                      </p>
                    </div>

                    {/* Quick Contact Buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gold-200/60">
                      {d.donor?.phone && (
                        <>
                          <a
                            href={`tel:${d.donor.phone}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition shadow-sm"
                          >
                            <PhoneIcon className="w-3.5 h-3.5" />
                            <span>Call {d.donor.phone}</span>
                          </a>
                          <a
                            href={`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
                              `Hello, this is regarding the surplus food pickup for "${d.title}" via AnnaDaan.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition shadow-sm"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </>
                      )}
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${d.pickupAddress}, ${d.area}, ${d.city}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-forest-900 border border-gold-400 text-xs font-bold hover:bg-gold-50 transition shadow-sm"
                      >
                        <MapPinIcon className="w-3.5 h-3.5 text-terracotta-600" />
                        <span>Google Maps</span>
                        <ExternalLinkIcon className="w-3 h-3 text-gold-600" />
                      </a>
                    </div>
                  </div>

                  {/* Claim Status Handoff Bar & Actions */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-parchment-200">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {isClaimed && (
                        <span className="inline-flex items-center gap-1.5 text-gold-700 bg-gold-100 px-3 py-1 rounded-full border border-gold-300">
                          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                          <span>Pickup in progress</span>
                        </span>
                      )}
                      {isCollected && (
                        <span className="inline-flex items-center gap-1.5 text-forest-800 bg-sage-100 px-3 py-1 rounded-full border border-sage-200">
                          <CheckBadgeIcon className="w-3.5 h-3.5 text-forest-700" />
                          <span>Collected &amp; Rescued on {new Date(claim.collectedAt).toLocaleDateString()}</span>
                        </span>
                      )}
                    </div>

                    {isClaimed && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRelease(claim.id)}
                          disabled={actionLoading === claim.id}
                          className="px-4 py-2 rounded-full text-xs font-bold text-terracotta-700 bg-terracotta-50 border border-terracotta-200 hover:bg-terracotta-100 transition disabled:opacity-50"
                        >
                          Release Claim
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCollect(claim.id)}
                          disabled={actionLoading === claim.id}
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition shadow-sm border border-gold-400/40 disabled:opacity-50"
                        >
                          <CheckIcon className="w-3.5 h-3.5" />
                          <span>{actionLoading === claim.id ? "Updating..." : "Mark as Collected"}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
