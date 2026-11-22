import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, getImageUrl } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import VerifiedBadge from "../components/VerifiedBadge";
import {
  ArrowRightIcon,
  ClockIcon,
  MapPinIcon,
  NonVegIcon,
  PhoneIcon,
  VegIcon,
  WhatsAppIcon
} from "../components/Icons";
import { formatTimeLeft } from "../components/DonationCard";

const FALLBACK_IMAGE =
  "https://media.istockphoto.com/id/1320781421/photo/assorted-of-indian-food-top-view.jpg?s=612x612&w=0&k=20&c=x1d2ceCwEGn2TdJlrOM1Pw7T9_88I2ZienqfMwwdjDQ=";

export default function MyDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function loadDonations() {
    setLoading(true);
    apiRequest("/api/donations/mine")
      .then((res) => setDonations(res.donations || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDonations();
  }, []);

  async function handleCancel(id) {
    if (!window.confirm("Are you sure you want to cancel this surplus donation?")) {
      return;
    }
    try {
      await apiRequest("/api/donations/" + id + "/cancel", { method: "PATCH" });
      loadDonations();
    } catch (err) {
      setError(err.message);
    }
  }

  const availableCount = donations.filter((d) => d.status === "available").length;
  const claimedCount = donations.filter((d) => d.status === "claimed").length;
  const collectedCount = donations.filter((d) => d.status === "collected").length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            Donor Dashboard
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-1">
            My Food Donations
          </h1>
          <p className="text-sm text-espresso-700 mt-1">
            Track live claim progress, view claiming organisation details, and manage open listings.
          </p>
        </div>
        <Link
          to="/donor/post"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-800 text-gold-200 text-sm font-bold hover:bg-forest-900 transition shadow-sm border border-gold-400/40"
        >
          <span>Post New Surplus</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-parchment-300 border-t-4 border-t-forest-700 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-espresso-700">Available Now</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-forest-900 mt-1 tabular-nums">
            {availableCount}
          </p>
        </div>
        <div className="bg-gold-50 rounded-2xl border border-gold-300 border-t-4 border-t-gold-500 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-gold-700">Claimed &amp; Locked</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-gold-700 mt-1 tabular-nums">
            {claimedCount}
          </p>
        </div>
        <div className="bg-sage-50 rounded-2xl border border-sage-200 border-t-4 border-t-sage-600 p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-sage-700">Collected Pickups</p>
          <p className="font-display text-2xl sm:text-3xl font-bold text-forest-800 mt-1 tabular-nums">
            {collectedCount}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-12 text-center text-espresso-700">
          Loading your donations...
        </div>
      ) : donations.length === 0 ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-12 text-center space-y-4 shadow-sm">
          <p className="text-base font-bold text-forest-900">No surplus food listings posted yet.</p>
          <p className="text-xs text-espresso-700">Share your extra meals with verified shelters in your neighbourhood.</p>
          <Link
            to="/donor/post"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition"
          >
            Post Your First Batch
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {donations.map((item) => {
            const isVeg = item.diet === "veg";
            const receiver = item.claim?.receiver;
            const receiverPhone = (receiver?.phone || "").replace(/\D/g, "");

            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-parchment-300 shadow-sm overflow-hidden flex flex-col md:flex-row gap-6 p-6 sm:p-7 transition hover:shadow-md hover:border-gold-400"
              >
                <div className="w-full md:w-52 h-44 rounded-2xl bg-forest-50 overflow-hidden relative shrink-0">
                  <img
                    src={item.imageUrl ? getImageUrl(item.imageUrl) : FALLBACK_IMAGE}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/60 via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5">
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
                      {item.quantityServings} servings
                    </span>
                    <span className="bg-espresso-900/75 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
                      {formatTimeLeft(item.pickupBy)}
                    </span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={item.status} />
                        <span className="text-xs text-espresso-700 font-semibold">
                          Created {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <Link
                        to={"/donations/" + item.id}
                        className="text-xs font-bold text-forest-800 hover:text-terracotta-600 transition inline-flex items-center gap-1"
                      >
                        <span>Public View</span>
                        <ArrowRightIcon className="w-3 h-3" />
                      </Link>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-forest-900 leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-espresso-700 mt-1 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs text-espresso-700">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <MapPinIcon className="w-3.5 h-3.5 text-terracotta-600" />
                        {item.area}, {item.city}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <ClockIcon className="w-3.5 h-3.5 text-gold-600" />
                        Deadline: {new Date(item.pickupBy).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Claimer Information & Quick Call */}
                  {receiver && (
                    <div className="p-3.5 rounded-2xl bg-forest-50 border border-forest-200 text-xs flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-forest-900">Claimed by {receiver.organisationName}</span>
                          <VerifiedBadge isVerified={receiver.isVerified} />
                        </div>
                        <p className="text-espresso-700 mt-0.5">
                          Contact: {receiver.name} ({receiver.phone})
                        </p>
                      </div>

                      {receiver.phone && (
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${receiver.phone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition"
                          >
                            <PhoneIcon className="w-3 h-3" />
                            <span>Call</span>
                          </a>
                          <a
                            href={`https://wa.me/91${receiverPhone}?text=${encodeURIComponent(
                              `Hello, this is regarding the surplus food pickup for "${item.title}" via AnnaDaan.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition"
                          >
                            <WhatsAppIcon className="w-3 h-3" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-parchment-200">
                    {item.status === "available" && (
                      <Link
                        to={"/donor/post?edit=" + item.id}
                        className="px-4 py-2 rounded-full bg-gold-100 text-gold-700 border border-gold-300 text-xs font-bold hover:bg-gold-200 transition"
                      >
                        Edit Batch Details
                      </Link>
                    )}
                    {(item.status === "available" || item.status === "claimed") && (
                      <button
                        type="button"
                        onClick={() => handleCancel(item.id)}
                        className="px-4 py-2 rounded-full bg-terracotta-50 text-terracotta-700 border border-terracotta-200 text-xs font-bold hover:bg-terracotta-100 transition"
                      >
                        Cancel Listing
                      </button>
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
