import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "donor",
    organisationName: "",
    phone: "",
    city: "New Delhi",
    area: "",
    address: ""
  });

  function updateField(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function redirectByRole(role) {
    if (role === "donor") navigate("/donor/dashboard");
    else if (role === "receiver") navigate("/browse");
    else navigate("/admin/dashboard");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : form;

      const data = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(payload)
      });

      loginSuccess(data.token, data.user);
      redirectByRole(data.user.role);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-harvest-200 shadow-sm p-6 sm:p-8">
        <div className="flex rounded-xl bg-harvest-50 p-1 mb-6">
          <button
            type="button"
            onClick={() => { setMode("login"); setError(""); }}
            className={
              "flex-1 py-2.5 rounded-lg text-sm font-bold transition " +
              (mode === "login" ? "bg-forest-700 text-white shadow" : "text-stone-600")
            }
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode("register"); setError(""); }}
            className={
              "flex-1 py-2.5 rounded-lg text-sm font-bold transition " +
              (mode === "register" ? "bg-forest-700 text-white shadow" : "text-stone-600")
            }
          >
            Create Account
          </button>
        </div>

        <h1 className="text-2xl font-extrabold text-forest-900 mb-1">
          {mode === "login" ? "Welcome Back to AnnaDaan" : "Join AnnaDaan"}
        </h1>
        <p className="text-sm text-stone-600 mb-6">
          {mode === "login"
            ? "Sign in with your donor, receiver, or administrator credentials."
            : "Register your restaurant, kitchen, NGO, or shelter in Delhi NCR."}
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">Account Role</label>
                <select
                  name="role"
                  value={form.role}
                  onChange={updateField}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest-600"
                >
                  <option value="donor">Food Donor (Restaurant, Hotel, Caterer, Hostel, Household)</option>
                  <option value="receiver">Food Receiver (NGO, Shelter, Orphanage, Community Kitchen)</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1">Contact Person Name</label>
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={updateField}
                    placeholder="Priya Sharma"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1">Organisation Name</label>
                  <input
                    name="organisationName"
                    required
                    value={form.organisationName}
                    onChange={updateField}
                    placeholder="Kitchen or NGO Name"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={updateField}
              placeholder="you@example.org"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={form.password}
              onChange={updateField}
              placeholder="Minimum 6 characters"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          {mode === "register" && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1">Phone Number</label>
                  <input
                    name="phone"
                    required
                    value={form.phone}
                    onChange={updateField}
                    placeholder="9811000000"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1">City</label>
                  <input
                    name="city"
                    required
                    value={form.city}
                    onChange={updateField}
                    placeholder="New Delhi"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">Area or Locality</label>
                <input
                  name="area"
                  required
                  value={form.area}
                  onChange={updateField}
                  placeholder="Connaught Place, Saket, Dwarka, Sector 18"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">Full Address</label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  value={form.address}
                  onChange={updateField}
                  placeholder="Street, block, landmark"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-forest-700 text-white font-bold hover:bg-forest-800 transition disabled:opacity-60"
          >
            {submitting ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        {mode === "login" && (
          <div className="mt-6 p-4 rounded-2xl bg-harvest-50 border border-harvest-200 text-xs text-stone-700 space-y-1">
            <p className="font-bold text-forest-900">Seeded Demo Accounts</p>
            <p>Donor: donor@annadaan.org / Demo@123</p>
            <p>Receiver: receiver@annadaan.org / Demo@123</p>
            <p>Admin: admin@annadaan.org / Admin@123</p>
          </div>
        )}
      </div>
    </div>
  );
}
