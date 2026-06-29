import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BedDouble, Users, CheckCircle, Star, AlertCircle,
  Wifi, Zap, Camera, WashingMachine, Droplets,
  UtensilsCrossed, Building2, ArrowRight, Phone,
} from "lucide-react";

const amenities = [
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: UtensilsCrossed, label: "4 Meals/Day" },
  { icon: Droplets, label: "Hot Water" },
  { icon: Camera, label: "CCTV Security" },
  { icon: WashingMachine, label: "Washing Machine" },
  { icon: Zap, label: "Power Backup" },
];

const rooms = [
  {
    type: "Single Occupancy",
    name: "Single Room",
    price: "₹12,000", per: "/month",
    capacity: 1,
    badge: "Most Private", badgeBg: "bg-blue-100 text-blue-700",
    accentBorder: "border-t-blue-600",
    description: "Perfect for students or professionals who prefer complete privacy. Fully furnished with study table, almirah, and fan.",
    available: true,
  },
  {
    type: "Double Occupancy",
    name: "Double Room",
    price: "₹7,500", per: "/person/month",
    capacity: 2,
    badge: "Most Popular", badgeBg: "bg-indigo-100 text-indigo-700",
    accentBorder: "border-t-indigo-600",
    description: "Shared room for 2 residents. Great balance of affordability and comfort, ideal for making friends.",
    available: true,
  },
  {
    type: "Triple Occupancy",
    name: "Triple Room",
    price: "₹7,000", per: "/person/month",
    capacity: 3,
    badge: "Best Value", badgeBg: "bg-emerald-100 text-emerald-700",
    accentBorder: "border-t-emerald-600",
    description: "Most economical option for 3 residents. All facilities included with comfortable shared space.",
    available: true,
  },
];

const floorData = [
  {
    floor: "Floor 1",
    rooms: [
      { num: "101", type: "Office", status: "office" },
      { num: "102", type: "Triple", status: "triple" },
      { num: "103", type: "Double", status: "occupied" },
      { num: "104", type: "Single", status: "occupied" },
      { num: "105", type: "Single", status: "available" },
      { num: "106", type: "Double", status: "available" },
    ],
  },
  {
    floor: "Floor 2",
    rooms: [
      { num: "107", type: "Single", status: "occupied" },
      { num: "108", type: "Double", status: "occupied" },
      { num: "109", type: "Triple", status: "triple" },
      { num: "110", type: "Single", status: "available" },
      { num: "111", type: "Double", status: "occupied" },
      { num: "112", type: "Double", status: "available" },
    ],
  },
  {
    floor: "Floor 3",
    rooms: [
      { num: "113", type: "Single", status: "occupied" },
      { num: "114", type: "Single", status: "available" },
      { num: "115", type: "Double", status: "occupied" },
      { num: "116", type: "Double", status: "available" },
      { num: "117", type: "Single", status: "occupied" },
      { num: "118", type: "Double", status: "occupied" },
    ],
  },
];

const statusConfig = {
  available: { bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-600", dot: "bg-emerald-500", label: "Available" },
  occupied: { bg: "bg-red-50 border-red-200", text: "text-red-500", dot: "bg-red-500", label: "Occupied" },
  office: { bg: "bg-violet-50 border-violet-200", text: "text-violet-600", dot: "bg-violet-500", label: "Office" },
  triple: { bg: "bg-amber-50 border-amber-200", text: "text-amber-600", dot: "bg-amber-500", label: "Triple" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" } }),
};

export default function Rooms() {
  return (
    <>
<Navbar />

      {/* Header */}
      <div className="bg-slate-900 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-medium mb-5 border border-white/15">
            <BedDouble size={13} />
            Accommodation
          </div>
          <h1 className="text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Rooms &amp; Pricing
          </h1>
          <p className="text-slate-400 text-sm max-w-lg">
            All prices include 4 meals/day and all facilities. No hidden charges.
            Security deposit of ₹10,000 applies to all rooms.
          </p>
        </div>
      </div>

      {/* Included banner */}
      <div className="bg-emerald-50 border-b border-emerald-100 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center justify-center text-emerald-700 text-xs font-medium">
          <span className="font-semibold">Included in all rooms:</span>
          {["4 Meals/Day", "Wi-Fi", "Washing Machine", "Hot Water", "CCTV", "Purified Water", "Power Backup"].map((f) => (
            <span key={f} className="flex items-center gap-1 bg-emerald-100 px-3 py-1 rounded-full">
              <CheckCircle size={11} />
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Rooms Grid */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room, i) => (
              <motion.div
                key={i}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.3}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border-t-4 ${room.accentBorder} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${room.badgeBg}`}>
                      <Star size={10} />
                      {room.badge}
                    </div>
                    <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${
                      room.available ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${room.available ? "bg-emerald-500" : "bg-red-500"}`} />
                      {room.available ? "Available" : "Full"}
                    </span>
                  </div>

                  <div className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-1">{room.type}</div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {room.name}
                  </h2>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold text-blue-700"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {room.price}
                    </span>
                    <span className="text-slate-400 text-sm">{room.per}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-4">
                    <Users size={12} />
                    {room.capacity} {room.capacity === 1 ? "person" : "persons"} per room
                  </div>

                  <p className="text-slate-500 text-sm mb-5 leading-relaxed">{room.description}</p>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {amenities.map((a, ai) => {
                      const Icon = a.icon;
                      return (
                        <div key={ai} className="flex items-center gap-2 text-xs text-slate-600">
                          <Icon size={12} className="text-emerald-500 flex-shrink-0" />
                          {a.label}
                        </div>
                      );
                    })}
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

      {/* Floor Map */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-blue-600 text-xs font-semibold uppercase tracking-widest">Hostel Layout</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Floor Map
            </h2>
            <p className="text-slate-500 text-sm">18 rooms across 3 floors — 6 rooms per floor</p>
          </div>

          {/* Legend */}
          <div className="flex gap-5 flex-wrap justify-center mb-8">
            {Object.entries(statusConfig).map(([key, cfg]) => (
              <div key={key} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                {cfg.label}
              </div>
            ))}
          </div>

          <div className="space-y-6">
            {floorData.map((floor) => (
              <div key={floor.floor}>
                <div className="flex items-center gap-2 mb-3">
                  <Building2 size={14} className="text-blue-600" />
                  <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">{floor.floor}</span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {floor.rooms.map((room) => {
                    const cfg = statusConfig[room.status];
                    return (
                      <div
                        key={room.num}
                        className={`rounded-xl p-4 text-center border ${cfg.bg} transition hover:shadow-sm`}
                      >
                        <div className="text-base font-bold text-slate-800">{room.num}</div>
                        <div className={`text-xs font-medium mt-1 ${cfg.text}`}>{room.type}</div>
                        <div className={`w-2 h-2 rounded-full mx-auto mt-2 ${cfg.dot}`} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Pricing Summary
            </h2>
            <p className="text-slate-500 text-sm mt-2">All inclusive — no extra charges</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-900">
                  {["Room Type", "Capacity", "Monthly Rent", "Security Deposit", "Meals"].map((h) => (
                    <th key={h} className="text-white text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { type: "Single Room", capacity: "1 Person", rent: "₹12,000/month", deposit: "₹10,000", meals: "4/day" },
                  { type: "Double Room", capacity: "2 Persons", rent: "₹7,500/person/month", deposit: "₹10,000", meals: "4/day" },
                  { type: "Triple Room", capacity: "3 Persons", rent: "₹7,000/person/month", deposit: "₹10,000", meals: "4/day" },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-slate-100 ${i % 2 === 1 ? "bg-slate-50/60" : ""}`}>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-800">{row.type}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{row.capacity}</td>
                    <td className="px-6 py-4 text-sm font-bold text-blue-700">{row.rent}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{row.deposit}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                        <CheckCircle size={13} />
                        {row.meals}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Important:</strong> Mess is compulsory for all residents and included in the monthly rent.
              Security deposit of ₹10,000 is collected from every resident regardless of room type.
              It is fully refundable at checkout subject to room condition and no pending dues.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-blue-700 py-14 px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-3"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Ready to Join Maa Karma Hostel?
        </h2>
        <p className="text-blue-200 text-sm mb-8">Fill our enquiry form and we'll contact you within 24 hours</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-white text-blue-700 px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-50 transition shadow-lg"
          >
            Send Enquiry Now
            <ArrowRight size={14} />
          </Link>
          <a
            href="tel:9009443530"
            className="flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition"
          >
            <Phone size={14} />
            Call: 9009443530
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}
