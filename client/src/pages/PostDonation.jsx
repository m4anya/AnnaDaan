import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";

function toLocalDateTimeInput(dateValue) {
  const d = new Date(dateValue);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function PostDonation() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");

  const now = new Date();
  const defaultPickup = new Date(now.getTime() + 4 * 60 * 60 * 1000);

  const [form, setForm] = useState({
    title: "",
    description: "",
    foodType: "cooked_meals",
    diet: "veg",
    quantityServings: 20,
    pickupAddress: user.address || "",
    city: user.city || "New Delhi",
    area: user.area || "",
    preparedAt: toLocalDateTimeInput(now),
    pickupBy: toLocalDateTimeInput(defaultPickup)
  });
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!editId) return;
    apiRequest("/api/donations/" + editId)
      .then((res) => {
        const d = res.donation;
        setForm({
          title: d.title,
          description: d.description,
          foodType: d.foodType,
          diet: d.diet,
          quantityServings: d.quantityServings,
          pickupAddress: d.pickupAddress || user.address || "",
          city: d.city,
          area: d.area,
          preparedAt: toLocalDateTimeInput(d.preparedAt),
          pickupBy: toLocalDateTimeInput(d.pickupBy)
        });
      })
      .catch((err) => setError(err.message));
  }, [editId, user.address]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (editId) {
        await apiRequest("/api/donations/" + editId, {
          method: "PUT",
          body: formData
        });
      } else {
        await apiRequest("/api/donations", {
          method: "POST",
          body: formData
        });
      }

      navigate("/donor/donations");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl border border-harvest-200 p-6 sm:p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-forest-900">
          {editId ? "Edit Food Donation" : "Post Surplus Food Donation"}
        </h1>
        <p className="text-sm text-stone-600 mt-1 mb-6">
          Provide accurate food details and pickup window so nearby NGOs and shelters can collect safely.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Food Title</label>
            <input
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="Example: Dal Makhani, Rice and Roti Trays"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Description and Packaging Notes</label>
            <textarea
              name="description"
              required
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Mention container type, freshness, and allergen notes"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Food Type</label>
              <select
                name="foodType"
                value={form.foodType}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              >
                <option value="cooked_meals">Cooked Meals</option>
                <option value="packaged_food">Packaged Food</option>
                <option value="raw_ingredients">Raw Ingredients</option>
                <option value="bakery_items">Bakery Items</option>
                <option value="fruits_vegetables">Fruits and Vegetables</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Diet</label>
              <select
                name="diet"
                value={form.diet}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              >
                <option value="veg">Vegetarian</option>
                <option value="non_veg">Non Vegetarian</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Quantity (Servings)</label>
              <input
                type="number"
                name="quantityServings"
                min={1}
                required
                value={form.quantityServings}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Prepared At</label>
              <input
                type="datetime-local"
                name="preparedAt"
                required
                value={form.preparedAt}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Pickup By Deadline</label>
              <input
                type="datetime-local"
                name="pickupBy"
                required
                value={form.pickupBy}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">City</label>
              <input
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1">Area or Locality</label>
              <input
                name="area"
                required
                value={form.area}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Pickup Address</label>
            <input
              name="pickupAddress"
              required
              value={form.pickupAddress}
              onChange={handleChange}
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Food Photo (JPG, PNG, WEBP)</label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(e) => setImageFile(e.target.files[0] || null)}
              className="w-full text-sm text-stone-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-harvest-100 file:text-amber-900 file:font-semibold"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-forest-700 text-white font-bold hover:bg-forest-800 transition"
          >
            {submitting ? "Saving Donation..." : editId ? "Update Donation" : "Publish Donation"}
          </button>
        </form>
      </div>
    </div>
  );
}
