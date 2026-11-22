import React from "react";

const STYLES = {
  available: "bg-forest-100 text-forest-800 border-forest-200",
  claimed: "bg-harvest-100 text-amber-900 border-harvest-200",
  collected: "bg-emerald-100 text-emerald-900 border-emerald-200",
  expired: "bg-stone-200 text-stone-700 border-stone-300",
  cancelled: "bg-red-100 text-red-800 border-red-200"
};

const LABELS = {
  available: "Available",
  claimed: "Claimed",
  collected: "Collected",
  expired: "Expired",
  cancelled: "Cancelled"
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || "bg-stone-100 text-stone-700 border-stone-200";
  return (
    <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border " + style}>
      {LABELS[status] || status}
    </span>
  );
}
