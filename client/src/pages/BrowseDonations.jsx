import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import DonationCard from "../components/DonationCard";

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
      <div>
        <h1 className="text-3xl font-extrabold text-forest-900">Browse Available Food</h1>
        <p className="text-stone-600 text-sm mt-1">
          Filter live surplus donations across Delhi NCR by area, category, diet, servings, and pickup urgency.
        </p>
      </div>

      <form
        onSubmit={handleApply}
        className="bg-white rounded-3xl border border-harvest-200 p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            name="city"
            value={filters.city}
            onChange={handleChange}
            placeholder="City (New Delhi, Noida, Gurugram)"
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
          />
          <input
            name="area"
            value={filters.area}
            onChange={handleChange}
            placeholder="Area (Saket, Connaught Place)"
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
          />
          <select
            name="foodType"
            value={filters.foodType}
            onChange={handleChange}
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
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
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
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
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="number"
            min={1}
            name="maxHoursLeft"
            value={filters.maxHoursLeft}
            onChange={handleChange}
            placeholder="Pickup Within (Hours)"
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
          />
          <select
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
            className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="expiring">Sort: Expiring Soonest</option>
            <option value="quantity">Sort: Largest Quantity</option>
          </select>
          <label className="flex items-center gap-2 text-sm font-medium text-stone-700 cursor-pointer">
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
            className="px-5 py-2.5 rounded-xl bg-forest-700 text-white text-sm font-bold hover:bg-forest-800 transition"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-harvest-100 text-amber-900 text-sm font-semibold hover:bg-harvest-200 transition"
          >
            Reset
          </button>
        </div>
      </form>

      {loading ? (
        <p className="text-stone-500">Searching available donations...</p>
      ) : donations.length === 0 ? (
        <div className="bg-white rounded-3xl border border-harvest-200 p-10 text-center">
          <p className="text-stone-600">No available donations match these filters right now.</p>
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
