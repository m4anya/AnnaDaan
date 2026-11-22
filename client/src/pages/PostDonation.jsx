import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiRequest, getImageUrl } from "../api/client";
import { useAuth } from "../context/AuthContext";
import {
  ClockIcon,
  MapPinIcon,
  NonVegIcon,
  UploadIcon,
  UtensilsIcon,
  VegIcon
} from "../components/Icons";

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
  const [previewUrl, setPreviewUrl] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState("");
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
        if (d.imageUrl) {
          setExistingImageUrl(d.imageUrl);
        }
      })
      .catch((err) => setError(err.message));
  }, [editId, user.address]);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(imageFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleDietSelect(diet) {
    setForm((prev) => ({ ...prev, diet }));
  }

  function calculateWindowHours() {
    try {
      const p = new Date(form.preparedAt).getTime();
      const b = new Date(form.pickupBy).getTime();
      const diffHours = (b - p) / (1000 * 60 * 60);
      return diffHours > 0 ? diffHours.toFixed(1) : 0;
    } catch {
      return 0;
    }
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

  const windowHours = calculateWindowHours();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
          Surplus Food Dispatch
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-1">
          {editId ? "Edit Food Donation" : "Post Surplus Food Donation"}
        </h1>
        <p className="text-sm text-espresso-700 mt-1">
          List surplus meals accurately so nearby verified NGOs and shelters can arrange immediate, single-trip collection.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Food Details & Dietary Classification */}
        <section className="bg-white rounded-3xl border border-parchment-300 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 pb-3 border-b border-parchment-200">
            <span className="w-7 h-7 rounded-full bg-forest-800 text-gold-200 text-xs font-bold flex items-center justify-center shrink-0 border border-gold-400/40">
              1
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-forest-900 leading-snug">
                Food Details &amp; Dietary Category
              </h2>
              <p className="text-xs text-espresso-700">Specify meal description, diet, and estimated portions.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Food Title <span className="text-terracotta-600">*</span>
              </label>
              <input
                name="title"
                required
                value={form.title}
                onChange={handleChange}
                placeholder="e.g., Dal Makhani, Jeera Rice and Butter Naan Trays"
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Description &amp; Packaging Notes <span className="text-terracotta-600">*</span>
              </label>
              <textarea
                name="description"
                required
                rows={3}
                value={form.description}
                onChange={handleChange}
                placeholder="Mention containers (sealed trays, foil boxes), allergen info, and storage condition (warm, refrigerated)."
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                  Food Category
                </label>
                <select
                  name="foodType"
                  value={form.foodType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
                >
                  <option value="cooked_meals">Cooked Meals</option>
                  <option value="packaged_food">Packaged Food</option>
                  <option value="raw_ingredients">Raw Ingredients</option>
                  <option value="bakery_items">Bakery Items</option>
                  <option value="fruits_vegetables">Fruits and Vegetables</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                  FSSAI Dietary Label
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDietSelect("veg")}
                    className={
                      "flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition " +
                      (form.diet === "veg"
                        ? "bg-forest-50 border-forest-600 text-forest-800 ring-2 ring-forest-600/20"
                        : "bg-white border-parchment-300 text-espresso-700 hover:border-forest-300")
                    }
                  >
                    <VegIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Veg</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDietSelect("non_veg")}
                    className={
                      "flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition " +
                      (form.diet === "non_veg"
                        ? "bg-terracotta-50 border-terracotta-600 text-terracotta-700 ring-2 ring-terracotta-600/20"
                        : "bg-white border-parchment-300 text-espresso-700 hover:border-terracotta-300")
                    }
                  >
                    <NonVegIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Non-Veg</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                  Estimated Servings <span className="text-terracotta-600">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="quantityServings"
                    min={1}
                    required
                    value={form.quantityServings}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-parchment-300 pl-3.5 pr-14 py-2.5 text-sm focus:outline-none focus:border-gold-500 tabular-nums font-semibold"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-espresso-700 font-semibold pointer-events-none">
                    meals
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Step 2: Freshness Window & Pickup Logistics */}
        <section className="bg-white rounded-3xl border border-parchment-300 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3 pb-3 border-b border-parchment-200">
            <span className="w-7 h-7 rounded-full bg-forest-800 text-gold-200 text-xs font-bold flex items-center justify-center shrink-0 border border-gold-400/40">
              2
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-forest-900 leading-snug">
                Freshness Window &amp; Pickup Logistics
              </h2>
              <p className="text-xs text-espresso-700">Set safe pickup deadlines and collection location.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                  Prepared At
                </label>
                <input
                  type="datetime-local"
                  name="preparedAt"
                  required
                  value={form.preparedAt}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-espresso-700">
                    Pickup Deadline <span className="text-terracotta-600">*</span>
                  </label>
                  {windowHours > 0 && (
                    <span className="text-[11px] font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded-full border border-gold-300">
                      {windowHours}h pickup window
                    </span>
                  )}
                </div>
                <input
                  type="datetime-local"
                  name="pickupBy"
                  required
                  value={form.pickupBy}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500 font-semibold text-terracotta-700"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                  City <span className="text-terracotta-600">*</span>
                </label>
                <input
                  name="city"
                  required
                  value={form.city}
                  onChange={handleChange}
                  placeholder="New Delhi, Noida, Gurugram"
                  className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                  Area or Locality <span className="text-terracotta-600">*</span>
                </label>
                <input
                  name="area"
                  required
                  value={form.area}
                  onChange={handleChange}
                  placeholder="Saket, Connaught Place, Sector 18"
                  className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Exact Pickup Address (Revealed Only to Verified Claimer) <span className="text-terracotta-600">*</span>
              </label>
              <input
                name="pickupAddress"
                required
                value={form.pickupAddress}
                onChange={handleChange}
                placeholder="Kitchen door, gate number, basement bay, or street address"
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>

            {/* Food Photo Upload Dropzone with Live Preview */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Food Photo (JPG, PNG, WEBP)
              </label>
              <div className="rounded-2xl border-2 border-dashed border-gold-300 bg-gold-50/40 p-4 transition hover:border-gold-500">
                {previewUrl || existingImageUrl ? (
                  <div className="flex flex-wrap items-center gap-4">
                    <img
                      src={previewUrl || getImageUrl(existingImageUrl)}
                      alt="Food preview"
                      className="w-24 h-24 rounded-2xl object-cover border-2 border-gold-400 shadow-sm"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-forest-900">
                        {imageFile ? imageFile.name : "Current Photo"}
                      </p>
                      <p className="text-[11px] text-espresso-700">
                        {imageFile
                          ? (imageFile.size / 1024).toFixed(1) + " KB ready for upload"
                          : "Photo saved on platform"}
                      </p>
                      <label className="inline-block text-xs font-bold text-terracotta-600 hover:underline cursor-pointer">
                        <span>Change Photo</span>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp"
                          onChange={(e) => setImageFile(e.target.files[0] || null)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center py-6 cursor-pointer text-center">
                    <div className="w-12 h-12 rounded-2xl bg-gold-100 border border-gold-300 text-gold-700 flex items-center justify-center mb-2">
                      <UploadIcon className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-forest-900">
                      Click to upload a clear food photo
                    </p>
                    <p className="text-[11px] text-espresso-700 mt-0.5">
                      Recommended: High resolution photo showing fresh batches in clean containers.
                    </p>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp"
                      onChange={(e) => setImageFile(e.target.files[0] || null)}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-full text-sm font-bold text-espresso-700 bg-white border border-parchment-300 hover:bg-parchment-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-full bg-forest-800 text-gold-200 text-sm font-bold hover:bg-forest-900 transition shadow-md border border-gold-400/40 disabled:opacity-60"
          >
            {submitting ? "Saving Donation..." : editId ? "Update Donation" : "Publish Surplus Food"}
          </button>
        </div>
      </form>
    </div>
  );
}
