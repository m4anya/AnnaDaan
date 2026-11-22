import React from "react";

export default function VerifiedBadge({ isVerified }) {
  if (!isVerified) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-600">
        Pending Verification
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-forest-100 text-forest-800">
      <span>&#10003;</span>
      <span>Verified</span>
    </span>
  );
}
