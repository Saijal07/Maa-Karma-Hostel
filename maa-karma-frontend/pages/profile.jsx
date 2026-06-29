import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PrivateRoute from "../components/PrivateRoute";
import API from "../lib/api";
import {
  User, Phone, Mail, CheckCircle, BedDouble, Building2,
  Calendar, CreditCard, Shield, Bell, UtensilsCrossed,
  Wrench, LayoutDashboard, ArrowLeft, BadgeCheck,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.38, ease: "easeOut" } }),
};

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "Resident Name",
    phone: "98765XXXXX",
    email: "resident@email.com",
    roomNumber: "104",
    roomType: "Single Room",
    floor: "1st Floor",
    checkIn: "01 January 2026",
    monthlyRent: "₹12,000",
    securityDeposit: "₹10,000",
    status: "Active",
  });

  useEffect(() => {
    const username = localStorage.getItem("userUsername") || "";
    if (username) {
      API.get(`/users/profile/${username}`)
        .then((res) => {
          const u = res.data;
          setProfile((prev) => ({
            ...prev,
            name: u.fullName || prev.name,
            phone: u.phone || prev.phone,
            roomNumber: u.roomNumber || prev.roomNumber,
            roomType: u.roomType || prev.roomType,
            monthlyRent: u.monthlyRent ? `₹${Number(u.monthlyRent).toLocaleString()}` : prev.monthlyRent,
            checkIn: u.checkInDate || prev.checkIn,
            status: u.isActive === false ? "Inactive" : "Active",
          }));
        })
        .catch((err) => console.log("Profile fetch error", err));
    }
  }, []);

  const feeHistory = [
    { month: "April 2026", amount: "₹12,000", date: "01 Apr 2026", mode: "Cash", status: "Paid" },
    { month: "March 2026", amount: "₹12,000", date: "01 Mar 2026", mode: "UPI", status: "Paid" },
    { month: "February 2026", amount: "₹12,000", date: "02 Feb 2026", mode: "Cash", status: "Paid" },
    { month: "January 2026", amount: "₹12,000", date: "01 Jan 2026", mode: "Cash", status: "Paid" },
  ];

  const personalInfo = [
    { label: "Full Name", value: profile.name, icon: User },
    { label: "Phone Number", value: profile.phone, icon: Phone },
    { label: "Email Address", value: profile.email, icon: Mail },
    { label: "Account Status", value: profile.status, icon: BadgeCheck, isStatus: true },
  ];

  const roomInfo = [
    { label: "Room Number", value: profile.roomNumber, icon: BedDouble },
    { label: "Room Type", value: profile.roomType, icon: Building2 },
    { label: "Floor", value: profile.floor, icon: Building2 },
    { label: "Check-in Date", value: profile.checkIn, icon: Calendar },
    { label: "Monthly Rent", value: profile.monthlyRent, icon: CreditCard },
    { label: "Security Deposit", value: profile.securityDeposit, icon: Shield },
  ];

  const quickLinks = [
    { icon: Bell, label: "Notices", href: "/notices", bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
    { icon: UtensilsCrossed, label: "Mess Menu", href: "/mess", bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100" },
    { icon: Wrench, label: "Complaints", href: "/complaints", bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100" },
  ];

  return (
    <PrivateRoute>
      <>
<Navbar />

        {/* Header */}
        <div className="bg-slate-900 px-6 py-16">
          <div className="max-w-4xl mx-auto flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <User size={28} className="text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-3 border border-white/15 uppercase tracking-wider">
                <BadgeCheck size={11} />
                Resident
              </div>
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {profile.name}
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Room {profile.roomNumber} · {profile.roomType} · {profile.floor}
              </p>
            </div>
          </div>
        </div>

        <section className="py-12 px-6 bg-slate-50 min-h-screen">
          <div className="max-w-4xl mx-auto space-y-6">

            {/* Personal Information */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-base font-bold text-slate-800 mb-5 flex items-center gap-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <User size={16} className="text-blue-600" />
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {personalInfo.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon size={15} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">{item.label}</div>
                        {item.isStatus ? (
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold mt-1 px-2 py-0.5 rounded-full ${
                            item.value === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                          }`}>
                            <CheckCircle size={10} />
                            {item.value}
                          </span>
                        ) : (
                          <div className="text-sm font-semibold text-slate-800 mt-0.5">{item.value}</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Room Details */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-base font-bold text-slate-800 mb-5 flex items-center gap-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <BedDouble size={16} className="text-blue-600" />
                Room Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roomInfo.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon size={15} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">{item.label}</div>
                        <div className="text-sm font-semibold text-slate-800 mt-0.5">{item.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Payment History */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-2">
                <CreditCard size={16} className="text-blue-600" />
                <h2 className="text-base font-bold text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Payment History
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-900">
                      {["Month", "Amount", "Date Paid", "Mode", "Status"].map((h) => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-white uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {feeHistory.map((fee, i) => (
                      <tr key={i} className={`hover:bg-slate-50 transition ${i % 2 === 1 ? "bg-slate-50/50" : ""}`}>
                        <td className="px-5 py-4 text-sm font-medium text-slate-800">{fee.month}</td>
                        <td className="px-5 py-4 text-sm font-bold text-blue-700">{fee.amount}</td>
                        <td className="px-5 py-4 text-sm text-slate-500">{fee.date}</td>
                        <td className="px-5 py-4 text-sm text-slate-500">{fee.mode}</td>
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                            <CheckCircle size={10} />
                            {fee.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}
              className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <Link key={i} to={link.href}
                    className={`${link.bg} ${link.border} border rounded-2xl p-5 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-200`}>
                    <div className={`w-10 h-10 ${link.bg} rounded-xl flex items-center justify-center mx-auto mb-3 border ${link.border}`}>
                      <Icon size={18} className={link.text} />
                    </div>
                    <div className={`text-xs font-bold ${link.text}`}>{link.label}</div>
                  </Link>
                );
              })}
            </motion.div>

            {/* Back link */}
            <div className="text-center pt-2">
              <Link to="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition">
                <ArrowLeft size={14} />
                Back to Dashboard
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </>
    </PrivateRoute>
  );
}
