import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wifi, Shield, UtensilsCrossed, Droplets, WashingMachine,
  Zap, Camera, Wrench, Phone, MapPin, Mail,
  BedDouble, Users, Star, ArrowRight, Clock, CheckCircle,
  MessageCircle, Building2, Utensils, Leaf,
} from "lucide-react";

const facilities = [
  { icon: UtensilsCrossed, label: "Mess & Tiffin Centre" },
  { icon: Droplets, label: "Purified Drinking Water" },
  { icon: Droplets, label: "Water Cooler" },
  { icon: Zap, label: "Hot Water Facility" },
  { icon: Camera, label: "CCTV Security Camera" },
  { icon: Star, label: "Daily Cleanliness" },
  { icon: Wifi, label: "Wi-Fi on Every Floor" },
  { icon: WashingMachine, label: "Washing Machine Every Floor" },
  { icon: Shield, label: "Owner-Occupied Hostel" },
  { icon: UtensilsCrossed, label: "Common Kitchen" },
  { icon: Wrench, label: "Emergency Medical Support" },
  { icon: Zap, label: "24 Hours Power Supply" },
];

const meals = [
  { label: "Breakfast", time: "8:00 – 9:30 AM", icon: Clock },
  { label: "Lunch", time: "12:00 – 1:30 PM", icon: Clock },
  { label: "Evening Snacks", time: "5:00 – 6:00 PM", icon: Clock },
  { label: "Dinner", time: "8:00 – 9:30 PM", icon: Clock },
];

const rooms = [
  {
    type: "Single Occupancy",
    name: "Single Room",
    price: "₹12,000",
    per: "/month",
    badge: "Most Private",
    badgeBg: "bg-blue-100 text-blue-700",
    accent: "border-blue-200",
    capacity: 1,
    description: "Perfect for students who prefer privacy. Fully furnished with all amenities.",
  },
  {
    type: "Double Occupancy",
    name: "Double Room",
    price: "₹7,500",
    per: "/person/month",
    badge: "Most Popular",
    badgeBg: "bg-indigo-100 text-indigo-700",
    accent: "border-indigo-200",
    capacity: 2,
    description: "Shared room for 2 residents. Great balance of affordability and comfort.",
  },
  {
    type: "Triple Occupancy",
    name: "Triple Room",
    price: "₹7,000",
    per: "/person/month",
    badge: "Best Value",
    badgeBg: "bg-emerald-100 text-emerald-700",
    accent: "border-emerald-200",
    capacity: 3,
    description: "Most economical option for 3 residents. All facilities included.",
  },
];

const stats = [
  { value: "4", label: "Meals / Day" },
  { value: "24/7", label: "Security Guard" },
  { value: "Wi-Fi", label: "Every Floor" },
  { value: "₹7K", label: "Starting Price" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Maa Karma Boys Hostel – Bhopal";
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");
    if (token && role === "USER") navigate("/dashboard");
    // Managers can view the public site — no redirect
  }, []);

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-slate-900 min-h-[88vh] flex items-center">
        {/* Background gradient mesh */}
        <div className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(ellipse 80% 60% at 40% 40%, #1D4ED8 0%, transparent 70%), radial-gradient(ellipse 60% 60% at 80% 80%, #0EA5E9 0%, transparent 60%)" }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-40" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="flex items-center justify-between gap-12">
          <div className="max-w-xl flex-1">
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <MapPin size={13} className="text-blue-300" />
              Press Colony, Anand Nagar, Bhopal (M.P.)
            </motion.div>

            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="text-5xl sm:text-6xl font-bold text-white mb-5 leading-[1.1] tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Your Home
              <br />
              <span className="text-blue-300">Away From</span>
              <br />
              Home
            </motion.h1>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="text-slate-300 text-lg mb-8 leading-relaxed max-w-lg"
            >
              Safe, comfortable and affordable hostel for students and working professionals.
              4 nutritious meals a day, high-speed Wi-Fi, and 24/7 security.
            </motion.p>

            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className="flex gap-3 flex-wrap"
            >
              <Link
                to="/rooms"
                className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-50 transition shadow-lg shadow-black/20"
              >
                <BedDouble size={16} />
                View Rooms & Pricing
              </Link>
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/20 transition"
              >
                <Phone size={16} />
                Contact Us
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={4}
              className="flex gap-8 mt-14 pt-10 border-t border-white/10 flex-wrap"
            >
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {s.value}
                  </div>
                  <div className="text-slate-400 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── HOSTEL IMAGE (right side) ── */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="hidden lg:flex flex-shrink-0 relative"
            style={{ width: "420px" }}
          >
            {/* Main card */}
            <div className="relative w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/50" style={{ height: "500px" }}>
              {/* Background gradient */}
              <div className="absolute inset-0" style={{
                background: "linear-gradient(150deg, #0c1e5e 0%, #1a3fa8 50%, #0e2d80 100%)"
              }} />

              {/* Subtle dot grid */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                backgroundSize: "28px 28px"
              }} />

              {/* Building SVG illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 320 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-72 opacity-90">
                  {/* Ground */}
                  <rect x="0" y="340" width="320" height="20" fill="white" fillOpacity="0.06" rx="2"/>
                  {/* Main building body */}
                  <rect x="40" y="100" width="240" height="240" fill="white" fillOpacity="0.07" rx="6"/>
                  {/* Roof */}
                  <rect x="30" y="85" width="260" height="18" fill="white" fillOpacity="0.12" rx="4"/>
                  <rect x="55" y="68" width="210" height="18" fill="white" fillOpacity="0.09" rx="4"/>
                  {/* Water tank */}
                  <rect x="130" y="48" width="60" height="22" fill="white" fillOpacity="0.1" rx="3"/>
                  <rect x="145" y="40" width="30" height="10" fill="white" fillOpacity="0.08" rx="2"/>
                  {/* Row 1 windows */}
                  <rect x="62"  y="118" width="44" height="36" fill="white" fillOpacity="0.22" rx="3"/>
                  <rect x="138" y="118" width="44" height="36" fill="white" fillOpacity="0.32" rx="3"/>
                  <rect x="214" y="118" width="44" height="36" fill="white" fillOpacity="0.18" rx="3"/>
                  {/* Row 2 windows */}
                  <rect x="62"  y="172" width="44" height="36" fill="white" fillOpacity="0.28" rx="3"/>
                  <rect x="138" y="172" width="44" height="36" fill="white" fillOpacity="0.18" rx="3"/>
                  <rect x="214" y="172" width="44" height="36" fill="white" fillOpacity="0.26" rx="3"/>
                  {/* Row 3 windows */}
                  <rect x="62"  y="226" width="44" height="36" fill="white" fillOpacity="0.16" rx="3"/>
                  <rect x="138" y="226" width="44" height="36" fill="white" fillOpacity="0.28" rx="3"/>
                  <rect x="214" y="226" width="44" height="36" fill="white" fillOpacity="0.20" rx="3"/>
                  {/* Window highlight lines (simulate light) */}
                  <rect x="138" y="118" width="44" height="4" fill="white" fillOpacity="0.25" rx="1"/>
                  <rect x="62"  y="172" width="44" height="4" fill="white" fillOpacity="0.2"  rx="1"/>
                  <rect x="138" y="226" width="44" height="4" fill="white" fillOpacity="0.2"  rx="1"/>
                  {/* Door */}
                  <rect x="124" y="284" width="72" height="56" fill="white" fillOpacity="0.14" rx="4"/>
                  <rect x="124" y="284" width="72" height="6"  fill="white" fillOpacity="0.18" rx="2"/>
                  {/* Door handle */}
                  <circle cx="188" cy="314" r="3" fill="white" fillOpacity="0.4"/>
                  {/* Steps */}
                  <rect x="110" y="334" width="100" height="6"  fill="white" fillOpacity="0.12" rx="2"/>
                  <rect x="100" y="340" width="120" height="6"  fill="white" fillOpacity="0.08" rx="2"/>
                  {/* Side building (left) */}
                  <rect x="0"  y="160" width="38" height="180" fill="white" fillOpacity="0.05" rx="3"/>
                  <rect x="8"  y="175" width="22" height="28"  fill="white" fillOpacity="0.1"  rx="2"/>
                  <rect x="8"  y="215" width="22" height="28"  fill="white" fillOpacity="0.08" rx="2"/>
                  {/* Side building (right) */}
                  <rect x="282" y="160" width="38" height="180" fill="white" fillOpacity="0.05" rx="3"/>
                  <rect x="290" y="175" width="22" height="28"  fill="white" fillOpacity="0.08" rx="2"/>
                  <rect x="290" y="215" width="22" height="28"  fill="white" fillOpacity="0.1"  rx="2"/>
                  {/* Trees */}
                  <ellipse cx="20"  cy="330" rx="16" ry="20" fill="white" fillOpacity="0.07"/>
                  <rect    cx="20"  cy="348" x="18" y="340" width="4" height="10" fill="white" fillOpacity="0.06"/>
                  <ellipse cx="300" cy="330" rx="16" ry="20" fill="white" fillOpacity="0.07"/>
                </svg>
              </div>

              {/* Bottom info bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-6 pb-6 pt-12">
                <div className="flex items-center gap-2.5 mb-1">
                  <Building2 size={15} className="text-blue-300" />
                  <span className="text-white font-bold text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Maa Karma Boys Hostel
                  </span>
                </div>
                <p className="text-slate-400 text-xs flex items-center gap-1.5">
                  <MapPin size={11} />
                  Press Colony, Anand Nagar, Bhopal (M.P.)
                </p>
              </div>
            </div>

            {/* Floating badge — rooms */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-3.5 shadow-xl shadow-black/30 border border-slate-100">
              <div className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>18</div>
              <div className="text-xs text-slate-500 font-medium">Total Rooms</div>
            </div>

            {/* Floating badge — meals */}
            <div className="absolute -top-4 -right-4 bg-blue-600 rounded-2xl px-5 py-3.5 shadow-xl shadow-blue-900/40">
              <div className="flex items-center gap-2 mb-0.5">
                <Utensils size={13} className="text-blue-200" />
                <div className="text-xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>4</div>
              </div>
              <div className="text-xs text-blue-200 font-medium">Meals / Day</div>
            </div>

            {/* Floating badge — wifi */}
            <div className="absolute top-1/3 -right-5 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 shadow-lg">
              <div className="flex items-center gap-2">
                <Wifi size={14} className="text-blue-400" />
                <div className="text-white text-xs font-semibold">Wi-Fi</div>
              </div>
              <div className="text-slate-400 text-[10px] mt-0.5">Every Floor</div>
            </div>
          </motion.div>

          </div>{/* end flex */}
        </div>
      </section>

      {/* ── FACILITIES ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 text-xs font-semibold uppercase tracking-widest">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-3"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Everything You Need
            </h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              All facilities included in monthly rent — no hidden charges
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {facilities.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.5}
                  className="group flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-4 hover:border-blue-200 hover:bg-blue-50 transition-all cursor-default"
                >
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0 group-hover:bg-blue-100 transition">
                    <Icon size={16} className="text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{f.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-blue-700 py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { value: "18", label: "Total Rooms" },
            { value: "4", label: "Meals Per Day" },
            { value: "24/7", label: "Security" },
            { value: "₹7K", label: "Starting Rent" },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-3xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {s.value}
              </div>
              <div className="text-blue-200 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ROOMS ── */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 text-xs font-semibold uppercase tracking-widest">
              Accommodation
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-3"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Room Types & Pricing
            </h2>
            <p className="text-slate-500 text-sm">
              All prices include 4 meals/day + all facilities. No hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room, i) => (
              <motion.div
                key={i}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.3}
                className={`bg-white rounded-2xl overflow-hidden border-2 ${room.accent} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                {/* Header */}
                <div className="bg-slate-900 px-6 pt-8 pb-6">
                  <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 ${room.badgeBg}`}>
                    <Star size={11} />
                    {room.badge}
                  </div>
                  <div className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-1">
                    {room.type}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {room.price}
                    </span>
                    <span className="text-slate-400 text-sm">{room.per}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3 text-slate-400 text-xs">
                    <Users size={12} />
                    {room.capacity} {room.capacity === 1 ? "person" : "persons"} per room
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-slate-500 text-sm mb-5 leading-relaxed">{room.description}</p>
                  <div className="space-y-2 mb-6">
                    {["4 Meals/Day Included", "Wi-Fi on Every Floor", "Washing Machine", "Hot Water", "CCTV Security"].map((a) => (
                      <div key={a} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle size={13} className="text-emerald-500 flex-shrink-0" />
                        {a}
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 w-full bg-blue-700 text-white py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition"
                  >
                    Enquire Now
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MESS SECTION ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 text-xs font-semibold uppercase tracking-widest">
              Mess &amp; Food
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-3"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              4 Fresh Meals Every Day
            </h2>
            <p className="text-slate-500 text-sm">
              Home-cooked nutritious food — mess is compulsory for all residents
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {meals.map((meal, i) => {
              const Icon = meal.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.2}
                  className="border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3">
                    <Icon size={18} className="text-blue-600" />
                  </div>
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    Meal {i + 1}
                  </div>
                  <div className="text-slate-900 font-semibold text-sm mb-2">{meal.label}</div>
                  <div className="bg-blue-50 text-blue-700 text-xs px-3 py-1.5 rounded-lg font-medium inline-block">
                    {meal.time}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3 max-w-2xl mx-auto">
            <CheckCircle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Important:</strong> Mess is compulsory for all residents. Food not served outside meal timings.
              A penalty of ₹500 applies for food wastage.
            </p>
          </div>

          <div className="text-center mt-8">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition"
            >
              Login to see full weekly menu
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT STRIP ── */}
      <div className="bg-slate-50 border-t border-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: MapPin, label: "Address", val: "Press Colony, Anand Nagar, Bhopal (M.P.)" },
              { icon: Phone, label: "Phone", val: "9009443530 / 7691985560" },
              { icon: MessageCircle, label: "Instagram", val: "@_maa_karma" },
              { icon: Clock, label: "Office Hours", val: "9:00 AM – 8:00 PM, Mon–Sun" },
              { icon: Mail, label: "Email", val: "maakarmahostelbhopal@gmail.com" },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-blue-700" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-700">{c.label}</div>
                    <div className="text-sm text-slate-500 mt-0.5">{c.val}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-blue-700 text-white px-6 py-3.5 rounded-xl text-sm font-semibold hover:bg-blue-800 transition shadow-sm whitespace-nowrap"
          >
            Send Enquiry
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
}
