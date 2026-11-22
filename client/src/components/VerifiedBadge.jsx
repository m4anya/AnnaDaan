import React from "react";
import { CheckBadgeIcon } from "./Icons";

export default function VerifiedBadge({ isVerified }) {
  if (!isVerified) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-parchment-200 text-espresso-700 border border-parchment-300">
        Pending Verification
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sage-100 text-forest-800 border border-sage-200">
      <CheckBadgeIcon className="w-3.5 h-3.5 text-gold-600" />
      <span>Verified</span>
    </span>
  );
}
