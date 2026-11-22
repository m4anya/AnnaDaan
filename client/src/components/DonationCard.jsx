import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../api/client";
import StatusBadge from "./StatusBadge";
import VerifiedBadge from "./VerifiedBadge";
import { ArrowRightIcon, ClockIcon, MapPinIcon, NonVegIcon, UtensilsIcon, VegIcon } from "./Icons";

export const FOOD_TYPE_LABELS = {
  cooked_meals: "Cooked Meals",
  packaged_food: "Packaged Food",
  raw_ingredients: "Raw Ingredients",
  bakery_items: "Bakery Items",
  fruits_vegetables: "Fruits and Vegetables"
};

const FALLBACK_IMAGE =
  "https://media.istockphoto.com/id/1320781421/photo/assorted-of-indian-food-top-view.jpg?s=612x612&w=0&k=20&c=x1d2ceCwEGn2TdJlrOM1Pw7T9_88I2ZienqfMwwdjDQ=";

export function formatTimeLeft(pickupBy) {
  const diffMs = new Date(pickupBy).getTime() - Date.now();
  if (diffMs <= 0) return "Expired";
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return days + "d " + (hours % 24) + "h left";
  }
  if (hours > 0) {
    return hours + "h " + minutes + "m left";
  }
  return minutes + "m left";
}

function isUrgent(pickupBy) {
  const diffMs = new Date(pickupBy).getTime() - Date.now();
  return diffMs > 0 && diffMs <= 3 * 60 * 60 * 1000;
}

export default function DonationCard({ donation }) {
  const urgent = isUrgent(donation.pickupBy);
  const isVeg = donation.diet === "veg";

  return (
    <article className="group bg-white rounded-2xl border border-parchment-300 shadow-sm hover:shadow-xl hover:border-gold-400 transition-all duration-200 overflow-hidden flex flex-col">
      <div className="h-48 bg-forest-50 relative overflow-hidden">
        <img
          src={donation.imageUrl ? getImageUrl(donation.imageUrl) : FALLBACK_IMAGE}
          alt={donation.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/55 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <StatusBadge status={donation.status} />
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-espresso-900 border border-parchment-300 shadow-sm">
              {isVeg ? (
                <VegIcon className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <NonVegIcon className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{isVeg ? "Veg" : "Non-Veg"}</span>
            </span>
          </div>

          {urgent && donation.status === "available" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-terracotta-600 text-white shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>Urgent</span>
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
          <span className="inline-flex items-center gap-1 bg-espresso-900/75 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <UtensilsIcon className="w-3.5 h-3.5 text-gold-300" />
            {donation.quantityServings} meals
          </span>
          <span className="inline-flex items-center gap-1 bg-espresso-900/75 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <ClockIcon className="w-3.5 h-3.5 text-gold-300" />
            {formatTimeLeft(donation.pickupBy)}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600 mb-1">
          {FOOD_TYPE_LABELS[donation.foodType] || donation.foodType}
        </span>

        <h3 className="font-display text-lg font-bold text-forest-900 leading-snug mb-1.5">
          {donation.title}
        </h3>

        <p className="text-sm text-espresso-700 line-clamp-2 mb-4 leading-relaxed">
          {donation.description}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-espresso-700 bg-forest-50 border border-forest-100 rounded-xl px-3 py-2 mb-4">
          <MapPinIcon className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
          <span className="font-medium truncate">{donation.area}, {donation.city}</span>
        </div>

        <div className="mt-auto pt-3 border-t border-parchment-200 flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="text-xs font-bold text-espresso-900 truncate">
              {donation.donor ? donation.donor.organisationName : "Donor"}
            </span>
            {donation.donor && <VerifiedBadge isVerified={donation.donor.isVerified} />}
          </div>
          <Link
            to={"/donations/" + donation.id}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition shrink-0"
          >
            <span>Details</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
