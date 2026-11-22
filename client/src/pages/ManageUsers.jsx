import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import VerifiedBadge from "../components/VerifiedBadge";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadUsers() {
    setLoading(true);
    apiRequest("/api/admin/users")
      .then((res) => setUsers(res.users))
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
      <div>
        <h1 className="text-3xl font-extrabold text-forest-900">Manage Users</h1>
        <p className="text-stone-600 text-sm mt-1">Verify organisations and activate or deactivate user accounts.</p>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading users...</p>
      ) : (
        <div className="bg-white rounded-3xl border border-harvest-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-800 text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3.5">Organisation</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5">Verification</th>
                <th className="px-4 py-3.5">Account</th>
                <th className="px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-harvest-50/50">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-forest-900">{u.organisationName}</p>
                    <p className="text-xs text-stone-500">{u.name} ({u.email})</p>
                  </td>
                  <td className="px-4 py-3.5 capitalize font-medium">{u.role}</td>
                  <td className="px-4 py-3.5 text-stone-600">{u.area}, {u.city}</td>
                  <td className="px-4 py-3.5">
                    <VerifiedBadge isVerified={u.isVerified} />
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={u.isActive ? "text-forest-700 font-semibold" : "text-red-700 font-semibold"}>
                      {u.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 flex flex-wrap gap-2">
                    <button
                      onClick={() => toggleVerify(u)}
                      className="px-3 py-1.5 rounded-lg bg-harvest-100 text-amber-900 text-xs font-bold hover:bg-harvest-200"
                    >
                      {u.isVerified ? "Revoke Verify" : "Verify"}
                    </button>
                    <button
                      onClick={() => toggleStatus(u)}
                      className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 text-xs font-bold hover:bg-stone-200"
                    >
                      {u.isActive ? "Deactivate" : "Reactivate"}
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
