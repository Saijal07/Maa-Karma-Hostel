import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  Bell, Plus, X, Trash2, Pin, ShieldAlert, Info, PartyPopper,
  ChevronDown, ArrowLeft, Inbox, Sun, Moon,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const typeConfig = {
  info: { border: "border-l-blue-500", badge: "bg-blue-100 text-blue-700 border-blue-200", icon: Info, label: "Info" },
  alert: { border: "border-l-red-500", badge: "bg-red-100 text-red-700 border-red-200", icon: ShieldAlert, label: "Alert" },
  event: { border: "border-l-emerald-500", badge: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: PartyPopper, label: "Event" },
};

export default function ManagerNotices() {
  const { theme, toggleTheme } = useTheme();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", type: "info", isPinned: false });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchNotices(); }, []);

  const fetchNotices = async () => {
    try {
      const res = await API.get("/notices");
      setNotices(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.body) { toast.error("Please fill title and body"); return; }
    setSubmitting(true);
    try {
      await API.post("/notices", form);
      toast.success("Notice posted successfully!");
      setShowForm(false);
      setForm({ title: "", body: "", type: "info", isPinned: false });
      fetchNotices();
    } catch {
      toast.error("Failed to post notice");
    } finally {
      setSubmitting(false);
    }
  };

  const deleteNotice = async (id) => {
    if (!confirm("Delete this notice?")) return;
    try {
      await API.delete(`/notices/${id}`);
      toast.success("Notice deleted");
      fetchNotices();
    } catch {
      toast.error("Failed to delete");
    }
  };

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
              <Bell size={13} /> Notices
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
              {showForm ? <><X size={13} /> Cancel</> : <><Plus size={13} /> Post Notice</>}
            </button>
          </div>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Manage Notices
            </h1>

            {/* Post Form */}
            <AnimatePresence>
              {showForm && (
                <motion.div
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6"
                >
                  <h2 className="text-base font-bold text-slate-800 mb-5"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Post New Notice
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Type</label>
                        <div className="relative">
                          <select
                            value={form.type}
                            onChange={(e) => setForm({ ...form, type: e.target.value })}
                            className="w-full border border-slate-200 rounded-xl py-3 px-4 pr-8 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white appearance-none"
                          >
                            <option value="info">Info</option>
                            <option value="alert">Alert</option>
                            <option value="event">Event</option>
                          </select>
                          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="flex items-end pb-1">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={form.isPinned}
                            onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
                            className="w-4 h-4 accent-blue-700"
                          />
                          <span className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                            <Pin size={13} className="text-slate-500" />
                            Pin this notice
                          </span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Title *</label>
                      <input
                        type="text" value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="Notice title"
                        className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Body *</label>
                      <textarea
                        value={form.body}
                        onChange={(e) => setForm({ ...form, body: e.target.value })}
                        placeholder="Full notice content..."
                        rows={4}
                        className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white resize-none"
                      />
                    </div>
                    <button
                      type="submit" disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-60"
                    >
                      {submitting ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Posting...</>
                      ) : (
                        <><Bell size={14} /> Post Notice</>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Notices List */}
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-1/2 mb-2" />
                    <div className="h-3 bg-slate-100 rounded w-full" />
                  </div>
                ))}
              </div>
            ) : notices.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <Inbox size={32} className="text-slate-300 mx-auto mb-3" />
                <div className="text-slate-400 text-sm">No notices posted yet</div>
              </div>
            ) : (
              <div className="space-y-3">
                {notices.map((n, i) => {
                  const cfg = typeConfig[n.type] || typeConfig.info;
                  const Icon = cfg.icon;
                  return (
                    <motion.div
                      key={n.id || i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className={`bg-white rounded-2xl border border-slate-100 border-l-4 ${cfg.border} shadow-sm p-5`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h3 className="text-sm font-bold text-slate-800">{n.title}</h3>
                            {n.isPinned && (
                              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-xs font-semibold px-2 py-0.5 rounded-lg border border-slate-200">
                                <Pin size={9} /> Pinned
                              </span>
                            )}
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-lg border ${cfg.badge} capitalize`}>
                              <Icon size={9} />
                              {cfg.label}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed mb-2">{n.body}</p>
                          <p className="text-xs text-slate-400">
                            {new Date(n.createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
                          </p>
                        </div>
                        <button
                          onClick={() => deleteNotice(n.id)}
                          className="flex items-center gap-1.5 text-red-400 hover:text-red-600 text-xs font-semibold flex-shrink-0 transition"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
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
