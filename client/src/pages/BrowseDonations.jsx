import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import DonationCard from "../components/DonationCard";
import { VegIcon } from "../components/Icons";

export default function BrowseDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: "",
    area: "",
    foodType: "all",
    diet: "all",
    minQuantity: "",
    maxHoursLeft: "",
    verifiedOnly: false,
    sortBy: "newest"
  });

  function loadDonations(currentFilters) {
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(currentFilters).forEach(([key, value]) => {
      if (value !== "" && value !== false && value !== "all") {
        params.append(key, String(value));
      }
    });

    apiRequest("/api/donations?" + params.toString())
      .then((res) => setDonations(res.donations))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadDonations(filters);
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function applyQuickPreset(patch) {
    const next = { ...filters, ...patch };
    setFilters(next);
    loadDonations(next);
  }

  function handleApply(e) {
    e.preventDefault();
    loadDonations(filters);
  }

  function handleReset() {
    const clean = {
      city: "",
      area: "",
      foodType: "all",
      diet: "all",
      minQuantity: "",
      maxHoursLeft: "",
      verifiedOnly: false,
      sortBy: "newest"
    };
    setFilters(clean);
    loadDonations(clean);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            Live Receiver Discovery
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-1">
            Browse Available Food
          </h1>
          <p className="text-espresso-700 text-sm mt-1">
            Filter live surplus donations across Delhi NCR by area, category, diet, servings, and pickup urgency.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyQuickPreset({ diet: filters.diet === "veg" ? "all" : "veg" })}
            className={
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition " +
              (filters.diet === "veg"
                ? "bg-forest-800 text-gold-100 border-forest-800"
                : "bg-white text-espresso-800 border-parchment-300 hover:border-gold-400")
            }
          >
            <VegIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Vegetarian Only</span>
          </button>
          <button
            type="button"
            onClick={() =>
              applyQuickPreset({
                maxHoursLeft: filters.maxHoursLeft === "3" ? "" : "3",
                sortBy: "expiring"
              })
            }
            className={
              "px-3.5 py-1.5 rounded-full text-xs font-bold border transition " +
              (filters.maxHoursLeft === "3"
                ? "bg-terracotta-600 text-white border-terracotta-600"
                : "bg-white text-espresso-800 border-parchment-300 hover:border-terracotta-500")
            }
          >
            Expiring Within 3h
          </button>
          <button
            type="button"
            onClick={() => applyQuickPreset({ verifiedOnly: !filters.verifiedOnly })}
            className={
              "px-3.5 py-1.5 rounded-full text-xs font-bold border transition " +
              (filters.verifiedOnly
                ? "bg-gold-400 text-forest-900 border-gold-500"
                : "bg-white text-espresso-800 border-parchment-300 hover:border-gold-400")
            }
          >
            Verified Donors
          </button>
        </div>
      </div>

      <form
        onSubmit={handleApply}
        className="bg-white rounded-3xl border border-parchment-300 p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            name="city"
            value={filters.city}
            onChange={handleChange}
            placeholder="City (New Delhi, Noida, Gurugram)"
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          />
          <input
            name="area"
            value={filters.area}
            onChange={handleChange}
            placeholder="Area (Saket, Connaught Place)"
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          />
          <select
            name="foodType"
            value={filters.foodType}
            onChange={handleChange}
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          >
            <option value="all">All Food Types</option>
            <option value="cooked_meals">Cooked Meals</option>
            <option value="packaged_food">Packaged Food</option>
            <option value="raw_ingredients">Raw Ingredients</option>
            <option value="bakery_items">Bakery Items</option>
            <option value="fruits_vegetables">Fruits and Vegetables</option>
          </select>
          <select
            name="diet"
            value={filters.diet}
            onChange={handleChange}
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          >
            <option value="all">All Diets</option>
            <option value="veg">Vegetarian Only</option>
            <option value="non_veg">Non Vegetarian</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          <input
            type="number"
            min={1}
            name="minQuantity"
            value={filters.minQuantity}
            onChange={handleChange}
            placeholder="Minimum Servings"
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          />
          <input
            type="number"
            min={1}
            name="maxHoursLeft"
            value={filters.maxHoursLeft}
            onChange={handleChange}
            placeholder="Pickup Within (Hours)"
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          />
          <select
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
            className="rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="expiring">Sort: Expiring Soonest</option>
            <option value="quantity">Sort: Largest Quantity</option>
          </select>
          <label className="flex items-center gap-2 text-sm font-medium text-espresso-800 cursor-pointer">
            <input
              type="checkbox"
              name="verifiedOnly"
              checked={filters.verifiedOnly}
              onChange={handleChange}
              className="rounded text-forest-700"
            />
            Verified Donors Only
          </label>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-forest-800 text-gold-100 text-sm font-bold hover:bg-forest-900 transition border border-gold-500/30"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-full bg-gold-100 text-gold-700 text-sm font-semibold hover:bg-gold-200 transition"
          >
            Reset
          </button>
        </div>
      </form>

      {loading ? (
        <p className="text-espresso-700">Searching available donations...</p>
      ) : donations.length === 0 ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-10 text-center">
          <p className="text-espresso-700">No available donations match these filters right now.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {donations.map((donation) => (
            <DonationCard key={donation.id} donation={donation} />
          ))}
        </div>
      )}
    </div>
  );
}
