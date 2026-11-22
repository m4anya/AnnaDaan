import React from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../api/client";
import StatusBadge from "./StatusBadge";
import VerifiedBadge from "./VerifiedBadge";

export const FOOD_TYPE_LABELS = {
  cooked_meals: "Cooked Meals",
  packaged_food: "Packaged Food",
  raw_ingredients: "Raw Ingredients",
  bakery_items: "Bakery Items",
  fruits_vegetables: "Fruits and Vegetables"
};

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

export default function DonationCard({ donation }) {
  return (
    <div className="bg-white rounded-2xl border border-harvest-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
      <div className="h-44 bg-harvest-50 relative overflow-hidden">
        {donation.imageUrl ? (
          <img
            src={getImageUrl(donation.imageUrl)}
            alt={donation.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-forest-700 font-semibold text-sm bg-forest-50">
            No Photo Provided
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <StatusBadge status={donation.status} />
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/95 text-forest-800 border border-forest-200">
            {donation.diet === "veg" ? "Vegetarian" : "Non Vegetarian"}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-lg font-bold text-forest-900 leading-snug">{donation.title}</h3>
        </div>

        <p className="text-sm text-stone-600 line-clamp-2 mb-3">{donation.description}</p>

        <div className="grid grid-cols-2 gap-2 text-xs text-stone-700 bg-harvest-50/70 rounded-xl p-3 mb-4">
          <div>
            <span className="text-stone-500 block">Servings</span>
            <span className="font-bold text-forest-800">{donation.quantityServings} meals</span>
          </div>
          <div>
            <span className="text-stone-500 block">Time Left</span>
            <span className="font-bold text-amber-800">{formatTimeLeft(donation.pickupBy)}</span>
          </div>
          <div>
            <span className="text-stone-500 block">Category</span>
            <span className="font-semibold">{FOOD_TYPE_LABELS[donation.foodType] || donation.foodType}</span>
          </div>
          <div>
            <span className="text-stone-500 block">Location</span>
            <span className="font-semibold">{donation.area}, {donation.city}</span>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-stone-800">
              {donation.donor ? donation.donor.organisationName : "Donor"}
            </span>
            {donation.donor && <VerifiedBadge isVerified={donation.donor.isVerified} />}
          </div>
          <Link
            to={"/donations/" + donation.id}
            className="px-4 py-2 rounded-xl bg-forest-700 text-white text-sm font-semibold hover:bg-forest-800 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
