import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";
import DonationCard from "../components/DonationCard";
import { ArrowRightIcon, MapPinIcon, ShieldCheckIcon } from "../components/Icons";

const IMAGES = {
  heroBg: "https://sc0.blr1.cdn.digitaloceanspaces.com/inline/lpidttttzl-1595788241.jpg"
};

const REDISTRIBUTION_CATEGORIES = [
  {
    tag: "Cooked Meals",
    title: "Hot Restaurant & Hostel Batches",
    desc: "Curries, rice, rotis, and banquet trays packed safely for same-evening pickup.",
    image:
      "https://media.istockphoto.com/id/1320781421/photo/assorted-of-indian-food-top-view.jpg?s=612x612&w=0&k=20&c=x1d2ceCwEGn2TdJlrOM1Pw7T9_88I2ZienqfMwwdjDQ="
  },
  {
    tag: "Fruits & Vegetables",
    title: "Fresh Market Produce",
    desc: "Seasonal vegetables, greens, and fresh fruits from grocers and catering kitchens.",
    image:
      "https://media.istockphoto.com/id/188081154/photo/fruit-market-with-various-colorful-fresh-fruits-and-vegetables.jpg?s=612x612&w=0&k=20&c=ULTr8MB_lt5ZNAE7_ykEG4F0KuDikISvOiPqqc19k64="
  },
  {
    tag: "Bakery Items",
    title: "Evening Bakery Surplus",
    desc: "Artisan loaves, buns, and baked goods ready for community breakfast tables.",
    image:
      "https://plus.unsplash.com/premium_photo-1673052767042-d64c1cbd9f84?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    tag: "Packaged Food",
    title: "Sealed Pantry & Dry Goods",
    desc: "Unopened biscuits, cereal boxes, and sealed cartons with clear best-before dates.",
    image:
      "https://cvrm.org/wp-content/uploads/2026/09/what-are-the-best-foods-to-donate-to-your-local-pantry.jpg"
  },
  {
    tag: "Raw Ingredients",
    title: "Grains, Pulses & Staples",
    desc: "Bulk lentils, rice, chickpeas, and cooking staples for shelter kitchens.",
    image:
      "https://pulses.org/nap/wp-content/uploads/2018/01/Mediterranean-Grain-Bowls-Recipe-with-Lentils-Chickpeas-The-Mediterranean-Dish-2.jpg"
  }
];

const DONOR_STEPS = [
  {
    step: "01",
    title: "Post Surplus in Under 2 Minutes",
    desc: "List meal type, vegetarian or non-veg label, servings, pickup deadline, and a quick food photo."
  },
  {
    step: "02",
    title: "Automatic Local Visibility",
    desc: "Verified shelters and community kitchens in your Delhi NCR area discover your listing immediately."
  },
  {
    step: "03",
    title: "Single-Organisation Handoff",
    desc: "Once claimed, you see the NGO's name and phone number so pickup happens smoothly with zero duplicate trips."
  }
];

const RECEIVER_STEPS = [
  {
    step: "04",
    title: "Filter by Area, Diet & Urgency",
    desc: "Narrow live food listings by locality, servings needed, food category, and remaining pickup window."
  },
  {
    step: "05",
    title: "Atomic Claim Lock & Contact Reveal",
    desc: "One click locks the batch exclusively via a database transaction and unlocks the donor's phone and address."
  },
  {
    step: "06",
    title: "Collect & Update Live Impact",
    desc: "Pick up before the deadline and mark the batch collected to add rescued meals to the community counter."
  }
];

const NCR_HUBS = [
  "Connaught Place",
  "Saket",
  "Lajpat Nagar",
  "Dwarka",
  "Noida Sector 18",
  "Gurugram"
];

export default function Landing() {
  const { user } = useAuth();
  const scrollRef = useRef(null);
  const [stats, setStats] = useState({
    mealsShared: 0,
    completedDonations: 0,
    activeDonors: 0,
    activeReceivers: 0,
    availableNow: 0
  });
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    apiRequest("/api/stats")
      .then((data) => setStats(data))
      .catch(() => {});

    apiRequest("/api/donations?sortBy=expiring")
      .then((res) => {
        if (res && Array.isArray(res.donations)) {
          setFeatured(res.donations.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  function scrollCategories(direction) {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 340,
      behavior: "smooth"
    });
  }

  function getPrimaryCta() {
    if (!user) return { to: "/auth", label: "Start Sharing or Claiming" };
    if (user.role === "donor") return { to: "/donor/post", label: "Post a Donation" };
    if (user.role === "receiver") return { to: "/browse", label: "Browse Available Food" };
    return { to: "/admin/dashboard", label: "Open Admin Panel" };
  }

  const cta = getPrimaryCta();

  return (
    <div className="bg-white">
      {/* Editorial Hero with Full-Bleed Photography & Overlapping Gold-Rimmed Impact Bridge */}
      <section className="relative bg-forest-900 text-white pb-24 lg:pb-28">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={IMAGES.heroBg}
            alt="Community kitchen volunteers serving warm meals"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-900/80 to-forest-900/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 lg:pt-24 pb-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-100/95 border border-gold-500 text-forest-900 text-xs font-bold tracking-wider uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-terracotta-600 animate-pulse" />
              Delhi NCR Surplus Food Network
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.06]">
              Turning Kitchen Surplus Into{" "}
              <span className="italic text-gold-200 underline decoration-gold-500 decoration-2 underline-offset-8">
                Shared Meals
              </span>
              .
            </h1>

            <p className="text-base sm:text-lg text-forest-100 max-w-2xl leading-relaxed">
              Somewhere a kitchen is throwing fresh food away, and somewhere a table sits empty. AnnaDaan bridges restaurants, caterers, and hostel messes with verified shelters and community kitchens before good food spoils.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={cta.to}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-200 text-forest-900 font-bold text-sm sm:text-base hover:bg-gold-100 transition shadow-lg border-2 border-gold-500"
              >
                <span>{cta.label}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-sm text-white border border-gold-300/60 font-semibold text-sm sm:text-base hover:bg-white/20 transition"
              >
                Food Safety &amp; Story
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-forest-100">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-gold-200" />
                Admin-Verified Shelters
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-gold-200" />
                Zero Double-Claiming
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-terracotta-500" />
                100% Open Source (MIT)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Floating Gold-Bordered Impact Strip */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 -mt-14">
        <div className="bg-white rounded-3xl border-2 border-gold-500 shadow-xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x md:divide-gold-500/25">
          <div className="md:px-6 first:pl-0">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-100 border border-gold-500 text-[10px] font-bold uppercase tracking-wider text-forest-900">
              Meals Shared
            </span>
            <p className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-2 tabular-nums">
              {stats.mealsShared}
            </p>
          </div>
          <div className="md:px-6">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-sage-50 border border-sage-200 text-[10px] font-bold uppercase tracking-wider text-sage-700">
              Completed Pickups
            </span>
            <p className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-2 tabular-nums">
              {stats.completedDonations}
            </p>
          </div>
          <div className="md:px-6">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-forest-50 border border-forest-200 text-[10px] font-bold uppercase tracking-wider text-forest-800">
              Active Donors
            </span>
            <p className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-2 tabular-nums">
              {stats.activeDonors}
            </p>
          </div>
          <div className="md:px-6">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-terracotta-50 border border-terracotta-200 text-[10px] font-bold uppercase tracking-wider text-terracotta-700">
              Open Batches Now
            </span>
            <p className="font-display text-3xl sm:text-4xl font-bold text-terracotta-600 mt-2 tabular-nums">
              {stats.availableNow}
            </p>
          </div>
        </div>
      </section>

      {/* Live Available Donations Preview */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600">
                Live on the Platform
              </span>
              <h2 className="font-display text-3xl font-bold text-forest-900 mt-1">
                Available Surplus Food Right Now
              </h2>
            </div>
            <Link
              to={user && user.role === "receiver" ? "/browse" : "/auth"}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold-100 border border-gold-500 text-xs font-bold text-forest-900 hover:bg-gold-200 transition"
            >
              <span>{user && user.role === "receiver" ? "Browse All Listings" : "Sign In to Claim"}</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((donation) => (
              <DonationCard key={donation.id} donation={donation} />
            ))}
          </div>
        </section>
      )}

      {/* Horizontal Scroll Carousel: What Gets Redistributed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-gold-100 border border-gold-500 text-[11px] font-bold uppercase tracking-wider text-forest-900 mb-2">
              What Gets Redistributed
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900">
              From Banquet Trays to{" "}
              <span className="italic text-sage-700">Neighbourhood Bakeries</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCategories(-1)}
              aria-label="Scroll categories left"
              className="w-11 h-11 rounded-full border-2 border-gold-500 bg-gold-100 text-forest-900 font-bold hover:bg-gold-200 transition flex items-center justify-center shadow-sm"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollCategories(1)}
              aria-label="Scroll categories right"
              className="w-11 h-11 rounded-full border-2 border-gold-500 bg-gold-100 text-forest-900 font-bold hover:bg-gold-200 transition flex items-center justify-center shadow-sm"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {NCR_HUBS.map((hub) => (
            <span
              key={hub}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-50 border border-forest-200 text-xs font-semibold text-forest-800"
            >
              <MapPinIcon className="w-3 h-3 text-terracotta-600" />
              {hub}
            </span>
          ))}
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {REDISTRIBUTION_CATEGORIES.map((item) => (
            <div
              key={item.tag}
              className="snap-start shrink-0 w-[290px] sm:w-[320px] group relative rounded-3xl overflow-hidden shadow-md hover:-translate-y-1.5 transition-all duration-300 min-h-[340px] border-2 border-gold-500"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/95 via-espresso-900/30 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <span className="inline-block w-fit px-3 py-0.5 rounded-full bg-gold-100 border border-gold-500 text-forest-900 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                  {item.tag}
                </span>
                <h3 className="font-display text-xl font-bold leading-snug">{item.title}</h3>
                <p className="text-xs text-gray-200 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Geometric Patterned Workflow Band */}
      <section
        className="border-y border-gold-500/30 py-16"
        style={{
          backgroundColor: "#f2f8f5",
          backgroundImage: "radial-gradient(#b8dcc9 1.25px, transparent 1.25px)",
          backgroundSize: "22px 22px"
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta-600">
              How AnnaDaan Works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 mt-1">
              Built for Speed, Dignity &amp; Zero Duplicate Pickups
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 border-2 border-gold-500 shadow-sm space-y-5">
              <div className="inline-block px-3.5 py-1 rounded-full bg-gold-100 border border-gold-500 text-forest-900 text-xs font-bold uppercase tracking-wider">
                For Food Donors
              </div>
              <div className="space-y-5">
                {DONOR_STEPS.map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <span className="font-display text-xl font-bold text-gold-600 shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-forest-900 text-sm">{s.title}</h3>
                      <p className="text-xs text-espresso-700 mt-1 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-7 border-2 border-sage-200 border-t-4 border-t-terracotta-500 shadow-sm space-y-5">
              <div className="inline-block px-3.5 py-1 rounded-full bg-sage-100 border border-sage-200 text-sage-700 text-xs font-bold uppercase tracking-wider">
                For NGOs &amp; Shelters
              </div>
              <div className="space-y-5">
                {RECEIVER_STEPS.map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <span className="font-display text-xl font-bold text-terracotta-600 shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-forest-900 text-sm">{s.title}</h3>
                      <p className="text-xs text-espresso-700 mt-1 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UN SDG Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <div className="rounded-3xl bg-gradient-to-r from-forest-900 via-forest-800 to-sage-700 text-white p-8 sm:p-12 border-2 border-gold-500 grid md:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="md:col-span-8 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-gold-100 border border-gold-500 text-forest-900 text-xs font-bold uppercase tracking-wider">
              UN Sustainable Development Goals 2 &amp; 12
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to Redirect Surplus Food in Your Neighbourhood?
            </h2>
            <p className="text-sm sm:text-base text-forest-100 max-w-2xl leading-relaxed">
              Whether you run a restaurant, hostel mess, bakery, or community shelter in Delhi NCR, you can register in under two minutes with zero platform fees.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-200 text-forest-900 font-bold hover:bg-gold-100 transition shadow-lg border-2 border-gold-500 whitespace-nowrap"
            >
              <span>Create Free Account</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
