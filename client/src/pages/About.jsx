import React from "react";
import { ShieldCheckIcon } from "../components/Icons";

const COMMUNITY_PHOTO =
  "https://sc0.blr1.cdn.digitaloceanspaces.com/inline/lpidttttzl-1595788241.jpg";

const GUIDELINES = [
  "Only donate freshly prepared or unopened packaged food that you would comfortably serve to your own family.",
  "Keep hot cooked meals covered in clean food grade containers and avoid mixing items that spoil quickly.",
  "Always enter an accurate preparation time and realistic pickup deadline so receivers can distribute food safely.",
  "Clearly label vegetarian and non vegetarian meals and mention common allergens such as nuts or dairy in the description.",
  "Receivers should inspect food temperature, aroma, and packaging cleanliness before serving to beneficiaries.",
  "If a receiver cannot complete pickup in time, release the claim immediately so another nearby shelter can collect it."
];

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="bg-white rounded-3xl border border-parchment-300 overflow-hidden shadow-sm grid lg:grid-cols-12">
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-gold-100 border border-gold-300 text-xs font-bold uppercase tracking-wider text-gold-700">
            About AnnaDaan
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900">
            Why We Built AnnaDaan: The Gift of Food
          </h1>
          <p className="text-espresso-700 leading-relaxed">
            Every day across Delhi NCR, restaurants, wedding halls, caterers, and college messes end up with clean, unserved meals while shelters, orphanages, and community kitchens work hard to arrange daily nutrition. Informal phone calls are too slow for perishable cooked food. AnnaDaan provides a structured, open source web platform where donors list surplus food in minutes and receivers claim and collect it safely.
          </p>
          <p className="text-espresso-700 leading-relaxed">
            This project was created as part of the Open Source Technologies (BIT203) course at{" "}
            <span className="font-semibold text-forest-900">
              Indira Gandhi Delhi Technical University for Women (IT Section 1)
            </span>{" "}
            by <span className="font-semibold text-forest-900">Maanya Upmanyu Bajpai</span> and{" "}
            <span className="font-semibold text-forest-900">Anushka Singh Jaat</span>.
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[260px]">
          <img
            src={COMMUNITY_PHOTO}
            alt="Community kitchen volunteers serving meals"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="bg-sage-50 rounded-3xl border border-sage-200 p-8 sm:p-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-gold-100 border border-gold-300 text-gold-700 flex items-center justify-center">
            <ShieldCheckIcon className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
            Food Safety Guidelines Checklist
          </h2>
        </div>
        <p className="text-sm text-espresso-700 mb-6 max-w-2xl">
          Every donor and receiver agrees to follow these practical handling rules to protect beneficiary health.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {GUIDELINES.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3.5 bg-white rounded-2xl p-4 border border-parchment-300 shadow-sm"
            >
              <span className="w-7 h-7 rounded-full bg-forest-800 text-gold-200 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-gold-400/40">
                {idx + 1}
              </span>
              <span className="text-sm text-espresso-800 leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
