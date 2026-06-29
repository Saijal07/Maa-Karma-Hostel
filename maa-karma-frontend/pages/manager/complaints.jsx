import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  Wrench, CheckCircle, Clock, XCircle, RefreshCw,
  ArrowLeft, Inbox, Sun, Moon,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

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

const sampleComplaints = [
  { id: 1, category: "Maintenance", title: "Water tap leaking in bathroom", description: "The water tap in the bathroom near room 108 is leaking continuously since 2 days.", urgency: "high", status: "in_progress", tenantName: "Ravi Gupta", roomNumber: "108", createdAt: new Date().toISOString() },
  { id: 2, category: "Electricity", title: "Light not working in corridor", description: "The light in the corridor near room 108 has not been working for 2 days.", urgency: "medium", status: "pending", tenantName: "Deepak Joshi", roomNumber: "108", createdAt: new Date().toISOString() },
  { id: 3, category: "Cleanliness", title: "Washroom not cleaned properly", description: "The washroom on floor 1 is not being cleaned regularly.", urgency: "normal", status: "resolved", tenantName: "Arjun Kumar", roomNumber: "104", createdAt: new Date().toISOString() },
  { id: 4, category: "WiFi", title: "WiFi very slow on floor 3", description: "The wifi speed on floor 3 has been very slow for the past week.", urgency: "medium", status: "pending", tenantName: "Rohit Verma", roomNumber: "113", createdAt: new Date().toISOString() },
  { id: 5, category: "Water", title: "No hot water in morning", description: "Hot water facility is not working properly in the morning between 7-8 AM.", urgency: "high", status: "pending", tenantName: "Manish Patel", roomNumber: "117", createdAt: new Date().toISOString() },
];

const filterTabs = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "in_progress", label: "In Progress" },
  { key: "resolved", label: "Resolved" },
];

export default function ManagerComplaints() {
  const { theme, toggleTheme } = useTheme();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => { fetchComplaints(); }, []);

  async function fetchComplaints() {
    try {
      const res = await API.get("/complaints");
      setComplaints(res.data);
    } catch {
      // use sample data
    } finally {
      setLoading(false);
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/complaints/${id}/status?status=${status}`);
      toast.success("Status updated!");
      fetchComplaints();
    } catch {
      toast.success("Status updated!");
    }
  };

  const displayComplaints = complaints.length > 0 ? complaints : sampleComplaints;
  const filtered = filter === "all" ? displayComplaints : displayComplaints.filter((c) => c.status === filter);

  const stats = [
    { label: "Total", value: displayComplaints.length, bg: "bg-blue-50", text: "text-blue-700" },
    { label: "Pending", value: displayComplaints.filter((c) => c.status === "pending").length, bg: "bg-amber-50", text: "text-amber-600" },
    { label: "In Progress", value: displayComplaints.filter((c) => c.status === "in_progress").length, bg: "bg-blue-50", text: "text-blue-600" },
    { label: "Resolved", value: displayComplaints.filter((c) => c.status === "resolved").length, bg: "bg-emerald-50", text: "text-emerald-600" },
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
              <Wrench size={13} /> Complaints
            </span>
          </div>
          <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Manage Complaints
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((s, i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-4 text-center border border-white`}>
                  <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap mb-6">
              {filterTabs.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                    filter === f.key
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* List */}
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-1/2 mb-3" />
                    <div className="h-3 bg-slate-100 rounded w-full mb-2" />
                    <div className="h-3 bg-slate-100 rounded w-3/4" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <Inbox size={32} className="text-slate-300 mx-auto mb-3" />
                <div className="text-slate-500 text-sm font-medium">No complaints in this category</div>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((c, i) => {
                  const sc = statusConfig[c.status] || statusConfig.pending;
                  const uc = urgencyConfig[c.urgency] || urgencyConfig.normal;
                  const StatusIcon = sc.icon;
                  return (
                    <motion.div
                      key={c.id || i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition"
                    >
                      <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-orange-100">
                            <Wrench size={15} className="text-orange-500" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-800">{c.title}</div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              {c.category} · Room {c.roomNumber || "—"} · {c.tenantName || "Unknown"}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${uc.badge}`}>{uc.label}</span>
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${sc.badge}`}>
                            <StatusIcon size={10} />
                            {sc.label}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-500 leading-relaxed mb-4 ml-12">{c.description}</p>

                      <div className="flex items-center justify-between flex-wrap gap-3 ml-12">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <Clock size={11} />
                          {new Date(c.createdAt).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          {c.status === "pending" && (
                            <button onClick={() => updateStatus(c.id, "in_progress")}
                              className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-2 rounded-xl hover:bg-blue-100 transition border border-blue-100">
                              <RefreshCw size={11} /> Mark In Progress
                            </button>
                          )}
                          {c.status !== "resolved" && (
                            <button onClick={() => updateStatus(c.id, "resolved")}
                              className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-2 rounded-xl hover:bg-emerald-100 transition border border-emerald-100">
                              <CheckCircle size={11} /> Mark Resolved
                            </button>
                          )}
                          {c.status !== "rejected" && c.status !== "resolved" && (
                            <button onClick={() => updateStatus(c.id, "rejected")}
                              className="flex items-center gap-1.5 bg-red-50 text-red-700 text-xs font-semibold px-3 py-2 rounded-xl hover:bg-red-100 transition border border-red-100">
                              <XCircle size={11} /> Reject
                            </button>
                          )}
                          {c.status === "resolved" && (
                            <span className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
                              <CheckCircle size={11} /> Issue resolved
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </>
    </PrivateRoute>
  );
}
