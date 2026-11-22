import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import VerifiedBadge from "../components/VerifiedBadge";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadUsers() {
    setLoading(true);
    apiRequest("/api/admin/users")
      .then((res) => setUsers(res.users || []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function toggleVerify(user) {
    await apiRequest("/api/admin/users/" + user.id + "/verify", {
      method: "PATCH",
      body: JSON.stringify({ isVerified: !user.isVerified })
    });
    loadUsers();
  }

  async function toggleStatus(user) {
    await apiRequest("/api/admin/users/" + user.id + "/status", {
      method: "PATCH",
      body: JSON.stringify({ isActive: !user.isActive })
    });
    loadUsers();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            Organisation Verification &amp; Access
          </span>
          <h1 className="font-display text-3xl font-bold text-forest-900 mt-1">
            Manage Users &amp; Organisations
          </h1>
          <p className="text-sm text-espresso-700 mt-1">
            Verify legitimate restaurants, hostels, shelters, and NGOs in Delhi NCR.
          </p>
        </div>
        <Link
          to="/admin/dashboard"
          className="text-xs font-bold text-forest-800 hover:text-terracotta-600 transition inline-flex items-center gap-1"
        >
          <span>&larr; Admin Overview</span>
        </Link>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl border border-parchment-300 p-12 text-center text-espresso-700">
          Loading users...
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-parchment-300 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-900 text-gold-200 text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-5 py-4">Organisation</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Verification</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment-200">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gold-50/40 transition">
                  <td className="px-5 py-4">
                    <p className="font-bold text-forest-900">{u.organisationName}</p>
                    <p className="text-xs text-espresso-700">{u.name} &bull; {u.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-forest-50 text-forest-800 border border-forest-200">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-espresso-800 text-xs font-medium">
                    {u.area}, {u.city}
                  </td>
                  <td className="px-5 py-4">
                    <VerifiedBadge isVerified={u.isVerified} />
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={
                        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold " +
                        (u.isActive
                          ? "bg-sage-100 text-forest-800"
                          : "bg-terracotta-100 text-terracotta-700")
                      }
                    >
                      <span className={"w-1.5 h-1.5 rounded-full " + (u.isActive ? "bg-forest-600" : "bg-terracotta-600")} />
                      <span>{u.isActive ? "Active" : "Inactive"}</span>
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right space-x-2">
                    <button
                      onClick={() => toggleVerify(u)}
                      className={
                        "px-3.5 py-1.5 rounded-full text-xs font-bold border transition " +
                        (u.isVerified
                          ? "bg-white text-espresso-700 border-parchment-300 hover:bg-parchment-100"
                          : "bg-gold-400 text-forest-900 border-gold-500 hover:bg-gold-300")
                      }
                    >
                      {u.isVerified ? "Revoke Verification" : "Verify Organisation"}
                    </button>
                    <button
                      onClick={() => toggleStatus(u)}
                      className={
                        "px-3 py-1.5 rounded-full text-xs font-bold border transition " +
                        (u.isActive
                          ? "bg-terracotta-50 text-terracotta-700 border-terracotta-200 hover:bg-terracotta-100"
                          : "bg-forest-50 text-forest-800 border-forest-200 hover:bg-forest-100")
                      }
                    >
                      {u.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
