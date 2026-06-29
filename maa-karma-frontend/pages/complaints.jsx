import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PrivateRoute from "../components/PrivateRoute";
import API from "../lib/api";
import toast from "react-hot-toast";
import {
  Wrench, Plus, X, CheckCircle, Clock, XCircle, AlertCircle,
  RefreshCw, Tag, FileText, ChevronDown, Inbox, ArrowLeft,
} from "lucide-react";

const statusConfig = {
  resolved: { badge: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle, label: "Resolved" },
  in_progress: { badge: "bg-blue-100 text-blue-700 border-blue-200", icon: RefreshCw, label: "In Progress" },
  rejected: { badge: "bg-red-100 text-red-700 border-red-200", icon: XCircle, label: "Rejected" },
  pending: { badge: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock, label: "Pending" },
};

const urgencyConfig = {
  high: { badge: "bg-red-100 text-red-700 border-red-200", label: "Urgent" },
  medium: { badge: "bg-amber-100 text-amber-700 border-amber-200", label: "Medium" },
  normal: { badge: "bg-slate-100 text-slate-600 border-slate-200", label: "Normal" },
};

const categories = [
  "Maintenance", "Electricity", "Water", "Cleanliness", "Wi-Fi", "Mess / Food", "Security", "Other",
];

const sampleComplaints = [
  { id: 1, category: "Maintenance", title: "Water tap leaking in bathroom", description: "The water tap in the bathroom on floor 2 is leaking continuously.", urgency: "high", status: "in_progress", createdAt: new Date().toISOString() },
  { id: 2, category: "Electricity", title: "Light not working in corridor", description: "The light in the corridor near room 108 has not been working for 2 days.", urgency: "medium", status: "pending", createdAt: new Date().toISOString() },
  { id: 3, category: "Cleanliness", title: "Washroom not cleaned properly", description: "The washroom on floor 1 is not being cleaned properly.", urgency: "normal", status: "resolved", createdAt: new Date().toISOString() },
];

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: "", title: "", description: "", urgency: "normal" });

  useEffect(() => { fetchComplaints(); }, []);

  const fetchComplaints = async () => {
    try {
      const res = await API.get("/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.log("Error fetching complaints", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.category || !form.title || !form.description) {
      toast.error("Please fill all fields");
      return;
    }
    setSubmitting(true);
    try {
      await API.post("/complaints", form);
      toast.success("Complaint submitted successfully!");
      setShowForm(false);
      setForm({ category: "", title: "", description: "", urgency: "normal" });
      fetchComplaints();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to submit complaint. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const displayComplaints = complaints.length > 0 ? complaints : sampleComplaints;

  const stats = [
    { label: "Total", count: displayComplaints.length, bg: "bg-blue-50", text: "text-blue-700" },
    { label: "Pending", count: displayComplaints.filter((c) => c.status === "pending").length, bg: "bg-amber-50", text: "text-amber-700" },
    { label: "Resolved", count: displayComplaints.filter((c) => c.status === "resolved").length, bg: "bg-emerald-50", text: "text-emerald-700" },
  ];

  return (
    <PrivateRoute>
      <>
<Navbar />

        {/* Header */}
        <div className="bg-slate-900 px-6 py-16">
          <div className="max-w-4xl mx-auto flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-medium mb-5 border border-white/15">
                <Wrench size={13} />
                Complaints
              </div>
              <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Raise a Complaint
              </h1>
              <p className="text-slate-400 text-sm">
                Report any issue and our manager will resolve it as soon as possible.
              </p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition ${
                showForm
                  ? "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                  : "bg-white text-blue-700 hover:bg-blue-50"
              }`}
            >
              {showForm ? <><X size={15} /> Cancel</> : <><Plus size={15} /> New Complaint</>}
            </button>
          </div>
        </div>

        <section className="py-12 px-6 bg-slate-50 min-h-screen">
          <div className="max-w-4xl mx-auto">

            {/* Complaint Form */}
            <AnimatePresence>
              {showForm && (
                <motion.div
                  initial={{ opacity: 0, y: -16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.28 }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 mb-8"
                >
                  <h2 className="text-base font-bold text-slate-800 mb-6 flex items-center gap-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    <FileText size={16} className="text-blue-600" />
                    New Complaint
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                          Category *
                        </label>
                        <div className="relative">
                          <Tag size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select
                            name="category" value={form.category} onChange={handleChange}
                            className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-9 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white appearance-none"
                          >
                            <option value="">Select category</option>
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                          <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                          Urgency Level *
                        </label>
                        <div className="relative">
                          <AlertCircle size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select
                            name="urgency" value={form.urgency} onChange={handleChange}
                            className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-9 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white appearance-none"
                          >
                            <option value="normal">Normal</option>
                            <option value="medium">Medium</option>
                            <option value="high">High — Urgent</option>
                          </select>
                          <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                        Complaint Title *
                      </label>
                      <input
                        type="text" name="title" value={form.title} onChange={handleChange}
                        placeholder="Brief title of your complaint"
                        className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                        Detailed Description *
                      </label>
                      <textarea
                        name="description" value={form.description} onChange={handleChange}
                        placeholder="Describe the issue in detail — location, since when, etc."
                        rows={4}
                        className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white resize-none"
                      />
                    </div>

                    <button
                      type="submit" disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting...</>
                      ) : (
                        <><Wrench size={15} /> Submit Complaint</>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((s, i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-5 text-center border border-white`}>
                  <div className={`text-2xl font-bold ${s.text}`}>{s.count}</div>
                  <div className={`text-xs font-semibold mt-1 ${s.text}`}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* List */}
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-1/2 mb-3" />
                    <div className="h-3 bg-slate-100 rounded w-full mb-2" />
                    <div className="h-3 bg-slate-100 rounded w-4/5" />
                  </div>
                ))}
              </div>
            ) : displayComplaints.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <Inbox size={36} className="text-slate-300 mx-auto mb-4" />
                <div className="text-slate-500 text-sm font-medium">No complaints yet</div>
                <div className="text-slate-400 text-xs mt-1">Use the button above to raise one</div>
              </div>
            ) : (
              <div className="space-y-4">
                {displayComplaints.map((c, i) => {
                  const sc = statusConfig[c.status] || statusConfig.pending;
                  const uc = urgencyConfig[c.urgency] || urgencyConfig.normal;
                  const StatusIcon = sc.icon;
                  return (
                    <motion.div
                      key={c.id || i}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.35 }}
                      className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Wrench size={16} className="text-slate-500" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-800">{c.title}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{c.category}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${uc.badge}`}>
                            {uc.label}
                          </span>
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${sc.badge}`}>
                            <StatusIcon size={10} />
                            {sc.label}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3 ml-12">{c.description}</p>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 ml-12">
                        <Clock size={11} />
                        {new Date(c.createdAt).toLocaleDateString("en-IN", {
                          weekday: "long", year: "numeric", month: "long", day: "numeric",
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            <div className="mt-10 text-center">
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
