import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PrivateRoute from "../components/PrivateRoute";
import API from "../lib/api";
import {
  Bell, ShieldAlert, Info, PartyPopper, Pin,
  Filter, Clock, Inbox, ArrowLeft,
} from "lucide-react";

const typeConfig = {
  alert: {
    border: "border-l-red-500", bg: "bg-red-50", badge: "bg-red-100 text-red-700 border-red-200",
    icon: ShieldAlert, iconColor: "text-red-500", label: "Alert",
  },
  event: {
    border: "border-l-emerald-500", bg: "bg-emerald-50/30", badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: PartyPopper, iconColor: "text-emerald-500", label: "Event",
  },
  info: {
    border: "border-l-blue-500", bg: "bg-blue-50/30", badge: "bg-blue-100 text-blue-700 border-blue-200",
    icon: Info, iconColor: "text-blue-500", label: "Info",
  },
};

const sampleNotices = [
  { id: 1, title: "Monthly fee due by 5th May 2026", body: "Please pay your monthly hostel fee by 5th May 2026 to avoid any late charges. Pay directly to the manager in office room 101 between 9 AM to 8 PM.", type: "alert", isPinned: true, createdAt: new Date().toISOString() },
  { id: 2, title: "WiFi password updated — May 2026", body: "The WiFi password has been updated for security reasons. Please contact the manager in office room 101 to get the new password. Old password will stop working from 30th April.", type: "info", isPinned: false, createdAt: new Date().toISOString() },
  { id: 3, title: "Sunday special lunch — Biryani", body: "This Sunday we will be serving special Biryani for lunch. Please be on time — 12:00 PM to 1:30 PM. Food will not be served after 1:30 PM.", type: "event", isPinned: false, createdAt: new Date().toISOString() },
  { id: 4, title: "Water supply interrupted on Monday", body: "Due to maintenance work, water supply will be interrupted on Monday 4th May from 10 AM to 2 PM. Please store water accordingly. We apologize for the inconvenience.", type: "alert", isPinned: false, createdAt: new Date().toISOString() },
];

const filters = [
  { key: "all", label: "All Notices", icon: Bell },
  { key: "pinned", label: "Pinned", icon: Pin },
  { key: "alert", label: "Alerts", icon: ShieldAlert },
  { key: "info", label: "Info", icon: Info },
  { key: "event", label: "Events", icon: PartyPopper },
];

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    API.get("/notices")
      .then((res) => setNotices(res.data.length > 0 ? res.data : sampleNotices))
      .catch(() => setNotices(sampleNotices))
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === "all" ? notices
    : filter === "pinned" ? notices.filter((n) => n.isPinned)
    : notices.filter((n) => n.type === filter);

  return (
    <PrivateRoute>
      <>
<Navbar />

        {/* Header */}
        <div className="bg-slate-900 px-6 py-16">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-medium mb-5 border border-white/15">
              <Bell size={13} />
              Notices
            </div>
            <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Notices &amp; Announcements
            </h1>
            <p className="text-slate-400 text-sm max-w-md">
              Important updates from hostel management — only visible to residents.
            </p>
          </div>
        </div>

        <section className="py-12 px-6 bg-slate-50 min-h-screen">
          <div className="max-w-3xl mx-auto">

            {/* Filter Tabs */}
            <div className="flex gap-2 flex-wrap mb-8">
              {filters.map((f) => {
                const Icon = f.icon;
                return (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                      filter === f.key
                        ? "bg-blue-700 text-white border-blue-700"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={11} />
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Content */}
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-3" />
                    <div className="h-3 bg-slate-100 rounded w-full mb-2" />
                    <div className="h-3 bg-slate-100 rounded w-5/6" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <Inbox size={36} className="text-slate-300 mx-auto mb-4" />
                <div className="text-slate-500 text-sm font-medium">No notices found</div>
                <div className="text-slate-400 text-xs mt-1">Try a different filter</div>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((notice, i) => {
                  const cfg = typeConfig[notice.type] || typeConfig.info;
                  const Icon = cfg.icon;
                  return (
                    <motion.div
                      key={notice.id || i}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.35 }}
                      className={`bg-white rounded-2xl border border-slate-100 border-l-4 ${cfg.border} shadow-sm p-5 hover:shadow-md transition`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                            <Icon size={15} className={cfg.iconColor} />
                          </div>
                          <h3 className="text-sm font-bold text-slate-800 leading-snug mt-1">
                            {notice.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {notice.isPinned && (
                            <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-xs font-semibold px-2 py-0.5 rounded-lg border border-slate-200">
                              <Pin size={9} />
                              Pinned
                            </span>
                          )}
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg border ${cfg.badge} capitalize`}>
                            {cfg.label}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3 ml-11">
                        {notice.body}
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 ml-11">
                        <Clock size={11} />
                        {new Date(notice.createdAt).toLocaleDateString("en-IN", {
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
