import React, { useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import VerifiedBadge from "../components/VerifiedBadge";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "",
    organisationName: user.organisationName || "",
    phone: user.phone || "",
    city: user.city || "",
    area: user.area || "",
    address: user.address || ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);
    try {
      const res = await apiRequest("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify(form)
      });
      updateUser(res.user);
      setMessage("Profile details saved successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="bg-white rounded-3xl border border-parchment-300 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-parchment-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Verified Organisation Profile
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-forest-900 mt-1">
              Account Information
            </h1>
            <p className="text-xs text-espresso-700 mt-0.5">
              {user.email} &bull; <span className="uppercase font-bold text-forest-800">{user.role}</span>
            </p>
          </div>
          <VerifiedBadge isVerified={user.isVerified} />
        </div>

        {message && (
          <div className="mb-4 p-3 rounded-2xl bg-forest-50 border border-forest-200 text-forest-800 text-xs font-semibold">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Contact Person Name
              </label>
              <input
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Organisation or Kitchen Name
              </label>
              <input
                name="organisationName"
                required
                value={form.organisationName}
                onChange={handleChange}
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Phone Number
              </label>
              <input
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                City
              </label>
              <input
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
                Area or Locality
              </label>
              <input
                name="area"
                required
                value={form.area}
                onChange={handleChange}
                className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-espresso-700 mb-1.5">
              Registered Address
            </label>
            <textarea
              name="address"
              required
              rows={2}
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-xl border border-parchment-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-full bg-forest-800 text-gold-200 text-xs font-bold hover:bg-forest-900 transition shadow-sm border border-gold-400/40 disabled:opacity-60"
            >
              {saving ? "Saving Changes..." : "Save Profile Details"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
