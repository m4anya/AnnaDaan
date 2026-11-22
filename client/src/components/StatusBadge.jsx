import React from "react";

const STYLES = {
  available: "bg-sage-100 text-forest-800 border-sage-200",
  claimed: "bg-gold-100 text-gold-700 border-gold-300",
  collected: "bg-forest-100 text-forest-900 border-forest-200",
  expired: "bg-parchment-200 text-espresso-700 border-parchment-300",
  cancelled: "bg-terracotta-100 text-terracotta-700 border-terracotta-200"
};

const LABELS = {
  available: "Available",
  claimed: "Claimed",
  collected: "Collected",
  expired: "Expired",
  cancelled: "Cancelled"
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || "bg-parchment-200 text-espresso-700 border-parchment-300";
  return (
    <span className={"inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border " + style}>
      {LABELS[status] || status}
    </span>
  );
}
