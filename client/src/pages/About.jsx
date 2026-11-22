import React from "react";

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="bg-white rounded-3xl border border-harvest-200 p-8 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-700">About AnnaDaan</span>
        <h1 className="text-3xl font-extrabold text-forest-900 mt-2">
          Why We Built AnnaDaan: The Gift of Food
        </h1>
        <p className="text-stone-700 mt-4 leading-relaxed">
          Every day across Delhi NCR, restaurants, wedding halls, caterers, and college messes end up with clean, unserved meals while shelters, orphanages, and community kitchens work hard to arrange daily nutrition. Informal phone calls are too slow for perishable cooked food. AnnaDaan provides a structured, open source web platform where donors list surplus food in minutes and receivers claim and collect it safely.
        </p>
        <p className="text-stone-700 mt-3 leading-relaxed">
          This project was created as part of the Open Source Technologies (BIT203) course at Indira Gandhi Delhi Technical University for Women (IT Section 1) by Anushka Singh Jaat and Maanya Upmanyu Bajpai.
        </p>
      </div>

      <div className="bg-harvest-50 rounded-3xl border border-harvest-200 p-8">
        <h2 className="text-2xl font-extrabold text-forest-900 mb-4">
          Food Safety Guidelines Checklist
        </h2>
        <p className="text-sm text-stone-700 mb-6">
          Every donor and receiver agrees to follow these practical handling rules to protect beneficiary health.
        </p>
        <ul className="space-y-3">
          {GUIDELINES.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-harvest-200">
              <span className="w-6 h-6 rounded-full bg-forest-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="text-sm text-stone-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
