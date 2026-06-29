import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import {
  Building2, BedDouble, Users, CreditCard, Mail, Wrench,
  LayoutDashboard, Bell, UtensilsCrossed, Map, LogOut,
  ArrowRight, Globe, CheckCircle, Clock, Sun, Moon, Settings, X, Loader2,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";
import toast from "react-hot-toast";

const managerLinks = [
  { icon: BedDouble, label: "Manage Rooms", desc: "Add, edit, view all rooms", href: "/manager/rooms", bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
  { icon: Users, label: "Tenants", desc: "View & manage all residents", href: "/manager/tenants", bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100" },
  { icon: CreditCard, label: "Fee & Billing", desc: "Track payments & dues", href: "/manager/fees", bg: "bg-violet-50", text: "text-violet-600", border: "border-violet-100" },
  { icon: Bell, label: "Notices", desc: "Post announcements", href: "/manager/notices", bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
  { icon: UtensilsCrossed, label: "Mess Menu", desc: "Update weekly menu", href: "/manager/mess", bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100" },
  { icon: Mail, label: "Enquiries", desc: "View & respond to enquiries", href: "/manager/enquiries", bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100" },
  { icon: Wrench, label: "Complaints", desc: "View & resolve complaints", href: "/manager/complaints", bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-100" },
  { icon: Map, label: "Floor Map", desc: "Live room occupancy view", href: "/manager/floormap", bg: "bg-teal-50", text: "text-teal-600", border: "border-teal-100" },
];

export default function ManagerDashboard() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [managerName, setManagerName] = useState(localStorage.getItem("userName") || "Manager");
  const [showProfile, setShowProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: "", newPassword: "", confirmPassword: "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [stats, setStats] = useState({ totalRooms: 0, occupiedRooms: 0, availableRooms: 0, totalTenants: 0, newEnquiries: 0, openComplaints: 0 });
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role !== "MANAGER") { navigate("/dashboard"); return; }
    Promise.all([
      API.get("/stats").catch(() => ({ data: {} })),
      API.get("/enquiries").catch(() => ({ data: [] })),
    ]).then(([statsRes, enqRes]) => {
      setStats(statsRes.data || {});
      setEnquiries(enqRes.data || []);
    }).finally(() => setLoading(false));
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    if (profileForm.newPassword && profileForm.newPassword !== profileForm.confirmPassword) {
      toast.error("Passwords do not match"); return;
    }
    setSavingProfile(true);
    try {
      const payload = {};
      if (profileForm.name.trim())       payload.name        = profileForm.name.trim();
      if (profileForm.newPassword.trim()) payload.newPassword = profileForm.newPassword.trim();
      await API.patch("/managers/me", payload);
      if (payload.name) {
        localStorage.setItem("userName", payload.name);
        setManagerName(payload.name);
      }
      toast.success("Profile updated!");
      setShowProfile(false);
    } catch { toast.error("Failed to update profile"); }
    finally  { setSavingProfile(false); }
  };

  const statCards = [
    { icon: BedDouble, label: "Total Rooms", value: stats.totalRooms || 0, bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-100" },
    { icon: Building2, label: "Occupied", value: stats.occupiedRooms, bg: "bg-red-50", text: "text-red-600", border: "border-red-100" },
    { icon: CheckCircle, label: "Available", value: stats.availableRooms, bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100" },
    { icon: Users, label: "Tenants", value: stats.totalTenants, bg: "bg-violet-50", text: "text-violet-600", border: "border-violet-100" },
    { icon: Mail, label: "New Enquiries", value: stats.newEnquiries, bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
    { icon: Wrench, label: "Open Complaints", value: stats.openComplaints, bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-100" },
  ];

  const enquiryStatus = {
    new: "bg-emerald-100 text-emerald-700",
    seen: "bg-blue-100 text-blue-700",
    replied: "bg-slate-100 text-slate-600",
  };

  return (
    <PrivateRoute>
      <>
        {/* Manager Nav */}
        <nav className="bg-slate-900 text-white px-6 h-16 flex items-center justify-between sticky top-0 z-50 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Building2 size={18} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Maa Karma Boys Hostel
              </div>
              <div className="text-slate-400 text-[10px] uppercase tracking-widest">Manager Panel</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-slate-400 text-xs hover:text-white transition">
              <Globe size={12} />
              View Site
            </a>
            <button
              onClick={() => { setProfileForm({ name: managerName, newPassword: "", confirmPassword: "" }); setShowProfile(true); }}
              className="flex items-center gap-1.5 text-slate-400 text-xs hover:text-white transition px-2 py-1.5 rounded-lg hover:bg-white/10"
            >
              <Settings size={13} />
              Profile
            </button>
            <button
              onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => { localStorage.clear(); navigate("/login"); }}
              className="flex items-center gap-1.5 bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-700 transition"
            >
              <LogOut size={12} />
              Logout
            </button>
          </div>
        </nav>

        <div className="bg-slate-900 px-6 py-12 border-b border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/70 px-3 py-1.5 rounded-full text-xs mb-4 border border-white/10">
              <LayoutDashboard size={11} />
              Manager Dashboard
            </div>
            <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Welcome, {managerName}
            </h1>
            <p className="text-slate-400 text-sm flex items-center gap-1.5">
              <Clock size={12} />
              {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-6 py-10">

            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
              {statCards.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                    className={`${s.bg} border ${s.border} rounded-2xl p-5 text-center`}
                  >
                    <div className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 border ${s.border}`}>
                      <Icon size={18} className={s.text} />
                    </div>
                    <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <h2 className="text-base font-bold text-slate-800 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {managerLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                  >
                    <Link
                      to={link.href}
                      className={`block ${link.bg} border ${link.border} rounded-2xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-200`}
                    >
                      <div className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 border ${link.border}`}>
                        <Icon size={18} className={link.text} />
                      </div>
                      <div className="text-sm font-bold text-slate-800">{link.label}</div>
                      <div className="text-xs text-slate-500 mt-1">{link.desc}</div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Recent Enquiries */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  <Mail size={16} className="text-blue-600" />
                  Recent Enquiries
                </h2>
                <Link to="/manager/enquiries"
                  className="flex items-center gap-1 text-blue-700 text-xs font-semibold hover:underline">
                  View All <ArrowRight size={12} />
                </Link>
              </div>
              {loading ? (
                <div className="p-8 space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-10 bg-slate-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : enquiries.length === 0 ? (
                <div className="py-16 text-center">
                  <Mail size={32} className="text-slate-300 mx-auto mb-3" />
                  <div className="text-slate-400 text-sm">No enquiries yet</div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        {["Name", "Phone", "Room Type", "Status", "Date"].map((h) => (
                          <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {enquiries.slice(0, 8).map((e, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition">
                          <td className="px-5 py-3.5 text-sm font-semibold text-slate-800">{e.name}</td>
                          <td className="px-5 py-3.5 text-sm text-slate-500">{e.phone}</td>
                          <td className="px-5 py-3.5 text-sm text-slate-500">{e.roomType}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${enquiryStatus[e.status] || enquiryStatus.replied}`}>
                              {e.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-400">
                            {new Date(e.createdAt).toLocaleDateString("en-IN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ── Profile Edit Modal ── */}
        {showProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-7">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Edit Profile
                </h2>
                <button onClick={() => setShowProfile(false)} className="text-slate-400 hover:text-slate-600 transition">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={saveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Display Name</label>
                  <input
                    type="text" value={profileForm.name}
                    onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">New Password (optional)</label>
                  <input
                    type="password" value={profileForm.newPassword}
                    onChange={e => setProfileForm({ ...profileForm, newPassword: e.target.value })}
                    placeholder="Leave blank to keep current"
                    className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                  />
                </div>
                {profileForm.newPassword && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Confirm Password</label>
                    <input
                      type="password" value={profileForm.confirmPassword}
                      onChange={e => setProfileForm({ ...profileForm, confirmPassword: e.target.value })}
                      placeholder="Repeat new password"
                      className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                    />
                  </div>
                )}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowProfile(false)}
                    className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 transition">
                    Cancel
                  </button>
                  <button type="submit" disabled={savingProfile}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-700 text-white py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition disabled:opacity-60">
                    {savingProfile ? <Loader2 size={15} className="animate-spin" /> : <CheckCircle size={15} />}
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </>
    </PrivateRoute>
  );
}
