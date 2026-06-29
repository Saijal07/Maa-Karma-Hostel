import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  Users, Plus, X, User, Phone, Mail, BedDouble, Calendar,
  CreditCard, Key, Ban, MessageCircle, CheckCircle,
  ArrowLeft, Search, ChevronDown, Info, Sun, Moon,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const feeStatusConfig = {
  paid: { badge: "bg-emerald-100 text-emerald-700 border-emerald-200", label: "Paid" },
  due: { badge: "bg-red-100 text-red-700 border-red-200", label: "Due" },
  partial: { badge: "bg-amber-100 text-amber-700 border-amber-200", label: "Partial" },
  default: { badge: "bg-slate-100 text-slate-600 border-slate-200", label: "Unknown" },
};

const sampleTenants = [
  { id: 1, fullName: "Arjun Kumar", phone: "9321098765", username: "arjun104", roomNumber: "104", roomType: "Single", checkInDate: "2026-01-01", monthlyRent: 12000, occupation: "Student", isActive: true, feeStatus: "paid" },
  { id: 2, fullName: "Nikhil Sharma", phone: "9210987654", username: "nikhil107", roomNumber: "107", roomType: "Single", checkInDate: "2026-02-01", monthlyRent: 12000, occupation: "Working", isActive: true, feeStatus: "due" },
  { id: 3, fullName: "Rahul Sharma", phone: "9876543210", username: "rahul102", roomNumber: "102", roomType: "Triple", checkInDate: "2026-01-01", monthlyRent: 7000, occupation: "Student", isActive: true, feeStatus: "paid" },
  { id: 4, fullName: "Vivek Singh", phone: "9543210987", username: "vivek103", roomNumber: "103", roomType: "Double", checkInDate: "2026-01-01", monthlyRent: 7500, occupation: "Student", isActive: true, feeStatus: "paid" },
  { id: 5, fullName: "Rohit Verma", phone: "8432109876", username: "rohit113", roomNumber: "113", roomType: "Single", checkInDate: "2026-02-01", monthlyRent: 12000, occupation: "Student", isActive: true, feeStatus: "paid" },
];

const emptyForm = { fullName: "", phone: "", email: "", roomNumber: "", roomType: "", checkInDate: "", monthlyRent: "", occupation: "", username: "", password: "" };

export default function ManagerTenants() {
  const { theme, toggleTheme } = useTheme();
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resetPasswordId, setResetPasswordId] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const timer = setTimeout(fetchTenants, 0);
    return () => clearTimeout(timer);
  }, []);

  async function fetchTenants() {
    try {
      const res = await API.get("/users");
      setTenants(res.data);
    } catch {
      // use sample
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.roomNumber || !form.username || !form.password) {
      toast.error("Please fill name, phone, room, username and password");
      return;
    }
    setSubmitting(true);
    try {
      await API.post("/users", {
        username: form.username, password: form.password, fullName: form.fullName,
        phone: form.phone, roomNumber: form.roomNumber, roomType: form.roomType,
        monthlyRent: form.monthlyRent, checkInDate: form.checkInDate, occupation: form.occupation,
      });
      toast.success(`Resident added! Login: ${form.username} / ${form.password}`);
      setShowForm(false);
      setForm(emptyForm);
      fetchTenants();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to add resident");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (id) => {
    if (!newPassword) { toast.error("Enter new password"); return; }
    try {
      await API.patch(`/users/${id}/reset-password`, { newPassword });
      toast.success("Password reset successfully!");
      setResetPasswordId(null);
      setNewPassword("");
    } catch {
      toast.error("Failed to reset password");
    }
  };

  const handleDeactivate = async (id, name) => {
    if (!confirm(`Deactivate ${name}? They will not be able to login.`)) return;
    try {
      await API.patch(`/users/${id}/deactivate`);
      toast.success(`${name} deactivated successfully`);
      fetchTenants();
    } catch {
      toast.error("Failed to deactivate");
    }
  };

  const displayTenants = tenants.length > 0 ? tenants : sampleTenants;
  const filtered = displayTenants.filter((t) =>
    t.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    t.roomNumber?.includes(search) ||
    t.phone?.includes(search) ||
    t.username?.includes(search)
  );

  const stats = [
    { label: "Total Residents", value: displayTenants.length, bg: "bg-blue-50", text: "text-blue-700" },
    { label: "Active", value: displayTenants.filter((t) => t.isActive !== false).length, bg: "bg-emerald-50", text: "text-emerald-700" },
    { label: "Fees Paid", value: displayTenants.filter((t) => t.feeStatus === "paid").length, bg: "bg-emerald-50", text: "text-emerald-600" },
    { label: "Fees Due", value: displayTenants.filter((t) => t.feeStatus === "due").length, bg: "bg-red-50", text: "text-red-700" },
  ];

  return (
    <PrivateRoute>
      <>


        <nav className="bg-slate-900 text-white px-6 h-14 flex items-center justify-between sticky top-0 z-50 border-b border-slate-800">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/manager/dashboard" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition">
              <ArrowLeft size={14} />
              Dashboard
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-white font-semibold flex items-center gap-1.5">
              <Users size={13} /> Tenants
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Toggle dark mode">
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition ${
                showForm ? "bg-white/10 text-white border border-white/20" : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {showForm ? <><X size={13} /> Cancel</> : <><Plus size={13} /> Add Resident</>}
            </button>
          </div>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-6xl mx-auto">

            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <h1 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Manage Residents
              </h1>
              <div className="relative">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text" value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, room, phone, username..."
                  className="border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 w-80 bg-white"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((s, i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-4 text-center border border-white`}>
                  <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Add Resident Form */}
            <AnimatePresence>
              {showForm && (
                <motion.div
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6"
                >
                  <h2 className="text-base font-bold text-slate-800 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Add New Resident + Create Login
                  </h2>
                  <p className="text-xs text-slate-400 mb-5">
                    This will add the resident AND create their login credentials for the website portal.
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {[
                        { key: "fullName", label: "Full Name *", type: "text", placeholder: "Resident full name", icon: User },
                        { key: "phone", label: "Phone Number *", type: "tel", placeholder: "10-digit mobile number", icon: Phone },
                        { key: "email", label: "Email", type: "email", placeholder: "email@example.com (optional)", icon: Mail },
                        { key: "checkInDate", label: "Check-in Date", type: "date", placeholder: "", icon: Calendar },
                      ].map((f) => {
                        const Icon = f.icon;
                        return (
                          <div key={f.key}>
                            <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">{f.label}</label>
                            <div className="relative">
                              <Icon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                              <input
                                type={f.type}
                                value={form[f.key]}
                                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                                placeholder={f.placeholder}
                                className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                              />
                            </div>
                          </div>
                        );
                      })}

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Occupation</label>
                        <div className="relative">
                          <select
                            value={form.occupation}
                            onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                            className="w-full border border-slate-200 rounded-xl py-3 px-4 pr-8 text-sm text-slate-800 outline-none focus:border-blue-500 bg-slate-50 focus:bg-white appearance-none"
                          >
                            <option value="">Select occupation</option>
                            <option value="Student">Student</option>
                            <option value="Working Professional">Working Professional</option>
                            <option value="Other">Other</option>
                          </select>
                          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Room Number *</label>
                        <div className="relative">
                          <BedDouble size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select
                            value={form.roomNumber}
                            onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
                            className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-8 text-sm text-slate-800 outline-none focus:border-blue-500 bg-slate-50 focus:bg-white appearance-none"
                          >
                            <option value="">Select room</option>
                            {Array.from({ length: 17 }, (_, i) => i + 102).map((n) => (
                              <option key={n} value={String(n)}>Room {n}</option>
                            ))}
                          </select>
                          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Room Type *</label>
                        <div className="relative">
                          <select
                            value={form.roomType}
                            onChange={(e) => {
                              const rent = e.target.value === "Single" ? "12000" : e.target.value === "Double" ? "7500" : "7000";
                              setForm({ ...form, roomType: e.target.value, monthlyRent: rent });
                            }}
                            className="w-full border border-slate-200 rounded-xl py-3 px-4 pr-8 text-sm text-slate-800 outline-none focus:border-blue-500 bg-slate-50 focus:bg-white appearance-none"
                          >
                            <option value="">Select type</option>
                            <option value="Single">Single — ₹12,000/month</option>
                            <option value="Double">Double — ₹7,500/month</option>
                            <option value="Triple">Triple — ₹7,000/month</option>
                          </select>
                          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Monthly Rent (₹)</label>
                        <div className="relative">
                          <CreditCard size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="number" value={form.monthlyRent}
                            onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })}
                            placeholder="Auto-filled on room type select"
                            className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 bg-slate-50 focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Login Credentials */}
                    <div className="border-t border-slate-100 pt-5 mt-2 mb-4">
                      <h3 className="text-sm font-bold text-blue-700 mb-1 flex items-center gap-1.5">
                        <Key size={13} />
                        Website Login Credentials
                      </h3>
                      <p className="text-xs text-slate-400 mb-4">
                        Set the username and password for this resident. Share these credentials with them directly.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Login Username *</label>
                          <input
                            type="text" value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            placeholder="e.g. rahul102 or phone number"
                            className="w-full border border-blue-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                          />
                          <p className="text-xs text-slate-400 mt-1">Resident will use this to login</p>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Login Password *</label>
                          <input
                            type="text" value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            placeholder="e.g. Rahul@123"
                            className="w-full border border-blue-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                          />
                          <p className="text-xs text-slate-400 mt-1">Share this password with the resident</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5 flex items-start gap-2">
                      <Info size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-blue-700 leading-relaxed">
                        Once added, the resident can login at <strong>/login</strong> using these credentials.
                        They will see their dashboard, notices, mess menu and complaints portal.
                        You can reset their password anytime from this page.
                      </p>
                    </div>

                    <button
                      type="submit" disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-60"
                    >
                      {submitting ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Adding resident...</>
                      ) : (
                        <><User size={15} /> Add Resident &amp; Create Login</>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tenants Table */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-900">
                      {["Room", "Name", "Username", "Phone", "Type", "Check-in", "Rent", "Status", "Actions"].map((h) => (
                        <th key={h} className="text-white text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan={9} className="text-center py-10 text-slate-400 text-sm">
                          <div className="w-5 h-5 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-2" />
                          Loading residents...
                        </td>
                      </tr>
                    ) : filtered.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="text-center py-10 text-slate-400 text-sm">No residents found</td>
                      </tr>
                    ) : (
                      filtered.map((t, i) => {
                        const fsc = feeStatusConfig[t.feeStatus] || feeStatusConfig.default;
                        return (
                          <React.Fragment key={t.id || i}>
                            <tr className={`hover:bg-slate-50 transition ${i % 2 === 1 ? "bg-slate-50/50" : ""}`}>
                              <td className="px-4 py-3.5">
                                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-lg">{t.roomNumber}</span>
                              </td>
                              <td className="px-4 py-3.5">
                                <div className="text-sm font-semibold text-slate-800">{t.fullName}</div>
                                <div className="text-xs text-slate-400">{t.occupation}</div>
                              </td>
                              <td className="px-4 py-3.5">
                                <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2 py-1 rounded-lg">{t.username || "—"}</span>
                              </td>
                              <td className="px-4 py-3.5">
                                <a href={`tel:${t.phone}`} className="text-sm text-blue-600 hover:underline">{t.phone}</a>
                              </td>
                              <td className="px-4 py-3.5 text-xs text-slate-500">{t.roomType}</td>
                              <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                                {t.checkInDate ? new Date(t.checkInDate).toLocaleDateString("en-IN") : "—"}
                              </td>
                              <td className="px-4 py-3.5 text-sm font-bold text-blue-700">
                                ₹{t.monthlyRent?.toLocaleString()}
                              </td>
                              <td className="px-4 py-3.5">
                                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${fsc.badge}`}>{fsc.label}</span>
                              </td>
                              <td className="px-4 py-3.5">
                                <div className="flex gap-1">
                                  <a href={`https://wa.me/91${t.phone}`} target="_blank" rel="noopener noreferrer"
                                    className="w-7 h-7 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center hover:bg-emerald-200 transition" title="WhatsApp">
                                    <MessageCircle size={12} />
                                  </a>
                                  <a href={`tel:${t.phone}`}
                                    className="w-7 h-7 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center hover:bg-blue-200 transition" title="Call">
                                    <Phone size={12} />
                                  </a>
                                  <button onClick={() => setResetPasswordId(resetPasswordId === t.id ? null : t.id)}
                                    className="w-7 h-7 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center hover:bg-amber-200 transition" title="Reset Password">
                                    <Key size={12} />
                                  </button>
                                  <button onClick={() => handleDeactivate(t.id, t.fullName)}
                                    className="w-7 h-7 bg-red-100 text-red-700 rounded-lg flex items-center justify-center hover:bg-red-200 transition" title="Deactivate">
                                    <Ban size={12} />
                                  </button>
                                </div>
                              </td>
                            </tr>

                            {/* Reset Password Row */}
                            {resetPasswordId === t.id && (
                              <tr key={`reset-${t.id}`} className="bg-amber-50">
                                <td colSpan={9} className="px-4 py-3">
                                  <div className="flex items-center gap-3 flex-wrap">
                                    <span className="text-xs font-semibold text-amber-700 flex items-center gap-1.5">
                                      <Key size={12} /> Reset password for {t.fullName}:
                                    </span>
                                    <input
                                      type="text" value={newPassword}
                                      onChange={(e) => setNewPassword(e.target.value)}
                                      placeholder="Enter new password"
                                      className="border border-amber-300 rounded-lg py-1.5 px-3 text-xs outline-none focus:border-amber-500 bg-white"
                                    />
                                    <button onClick={() => handleResetPassword(t.id)}
                                      className="flex items-center gap-1.5 bg-amber-500 text-white text-xs font-semibold px-4 py-1.5 rounded-lg hover:bg-amber-600 transition">
                                      <CheckCircle size={11} /> Save Password
                                    </button>
                                    <button onClick={() => { setResetPasswordId(null); setNewPassword(""); }}
                                      className="text-xs text-slate-500 hover:text-slate-700 transition">
                                      Cancel
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </>
    </PrivateRoute>
  );
}
