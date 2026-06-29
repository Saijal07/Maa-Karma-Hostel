import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  Mail, User, Phone, BedDouble, CheckCircle,
  ArrowLeft, Inbox, MessageCircle, Sun, Moon,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const statusConfig = {
  new: { badge: "bg-emerald-100 text-emerald-700 border-emerald-200", label: "New" },
  seen: { badge: "bg-blue-100 text-blue-700 border-blue-200", label: "Seen" },
  replied: { badge: "bg-slate-100 text-slate-600 border-slate-200", label: "Replied" },
};

const filterTabs = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "seen", label: "Seen" },
  { key: "replied", label: "Replied" },
];

const sampleEnquiries = [
  { id: 1, name: "Rahul Singh", phone: "9876543210", email: "rahul@gmail.com", roomType: "Single", message: "I am a student at RGPV. Looking for single room from June 2026.", status: "new", createdAt: new Date().toISOString() },
  { id: 2, name: "Amit Kumar", phone: "8765432109", email: "amit@gmail.com", roomType: "Double", message: "Need a double room for 2 people from May 2026.", status: "seen", createdAt: new Date().toISOString() },
  { id: 3, name: "Priya Sharma", phone: "7654321098", email: "", roomType: "Triple", message: "Looking for budget accommodation near Anand Nagar.", status: "replied", createdAt: new Date().toISOString() },
];

export default function ManagerEnquiries() {
  const { theme, toggleTheme } = useTheme();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => { fetchEnquiries(); }, []);

  const fetchEnquiries = async () => {
    try {
      const res = await API.get("/enquiries");
      setEnquiries(res.data);
    } catch {
      // use sample
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/enquiries/${id}/status?status=${status}`);
      toast.success("Status updated!");
      fetchEnquiries();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const displayEnquiries = enquiries.length > 0 ? enquiries : sampleEnquiries;
  const filtered = filter === "all" ? displayEnquiries : displayEnquiries.filter((e) => e.status === filter);

  const stats = [
    { label: "Total", value: displayEnquiries.length, bg: "bg-blue-50", text: "text-blue-700" },
    { label: "New", value: displayEnquiries.filter((e) => e.status === "new").length, bg: "bg-emerald-50", text: "text-emerald-700" },
    { label: "Seen", value: displayEnquiries.filter((e) => e.status === "seen").length, bg: "bg-blue-50", text: "text-blue-600" },
    { label: "Replied", value: displayEnquiries.filter((e) => e.status === "replied").length, bg: "bg-slate-100", text: "text-slate-600" },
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
              <Mail size={13} /> Enquiries
            </span>
          </div>
          <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Room Enquiries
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

            {/* Filter Tabs */}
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
                    <div className="h-4 bg-slate-200 rounded w-1/3 mb-3" />
                    <div className="h-3 bg-slate-100 rounded w-full" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <Inbox size={32} className="text-slate-300 mx-auto mb-3" />
                <div className="text-slate-400 text-sm">No enquiries found</div>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((e, i) => {
                  const sc = statusConfig[e.status] || statusConfig.replied;
                  return (
                    <motion.div
                      key={e.id || i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
                    >
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100">
                              <User size={18} className="text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-800">{e.name}</div>
                              <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                                <Phone size={10} />
                                {e.phone}
                                {e.email && ` · ${e.email}`}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                              <BedDouble size={10} />
                              {e.roomType} Room
                            </span>
                            <span className="text-xs text-slate-400">
                              {new Date(e.createdAt).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed">{e.message}</p>
                        </div>
                        <div className="flex flex-col gap-2 flex-shrink-0">
                          <span className={`text-xs font-semibold px-3 py-1 rounded-lg border text-center capitalize ${sc.badge}`}>
                            {sc.label}
                          </span>
                          <a
                            href={`tel:${e.phone}`}
                            className="flex items-center justify-center gap-1.5 bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-emerald-600 transition"
                          >
                            <Phone size={11} /> Call
                          </a>
                          <a
                            href={`https://wa.me/91${e.phone}?text=Hello ${encodeURIComponent(e.name)}, regarding your enquiry at Maa Karma Boys Hostel...`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-xl hover:bg-emerald-100 transition border border-emerald-100"
                          >
                            <MessageCircle size={11} /> WhatsApp
                          </a>
                          {e.status !== "replied" && (
                            <button
                              onClick={() => updateStatus(e.id, "replied")}
                              className="flex items-center justify-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-4 py-2 rounded-xl hover:bg-blue-100 transition border border-blue-100"
                            >
                              <CheckCircle size={11} /> Mark Replied
                            </button>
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
