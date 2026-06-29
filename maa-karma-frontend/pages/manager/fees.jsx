import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  CreditCard, CheckCircle, AlertCircle, Search,
  ArrowLeft, TrendingUp, Users, Sun, Moon, Loader2, Phone,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const statusConfig = {
  true:  { badge: "bg-emerald-100 text-emerald-700 border-emerald-200", label: "Paid" },
  false: { badge: "bg-red-100 text-red-700 border-red-200",             label: "Due" },
};

const filterTabs = [
  { key: "all",  label: "All" },
  { key: "paid", label: "Paid" },
  { key: "due",  label: "Due" },
];

export default function ManagerFees() {
  const { theme, toggleTheme } = useTheme();
  const [residents, setResidents] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState("");
  const [filter, setFilter]       = useState("all");
  const [toggling, setToggling]   = useState(null);

  useEffect(() => { fetchResidents(); }, []);

  const fetchResidents = async () => {
    setLoading(true);
    try {
      const res = await API.get("/users");
      setResidents(res.data || []);
    } catch { toast.error("Failed to load residents"); }
    finally  { setLoading(false); }
  };

  const togglePaid = async (resident) => {
    setToggling(resident.id);
    try {
      await API.patch(`/users/${resident.id}/fee-paid`);
      setResidents(prev =>
        prev.map(r => r.id === resident.id ? { ...r, feePaid: !r.feePaid } : r)
      );
      toast.success(`${resident.fullName} marked as ${resident.feePaid ? "Due" : "Paid"}`);
    } catch { toast.error("Failed to update"); }
    finally  { setToggling(null); }
  };

  const filtered = residents.filter(r => {
    const matchSearch = r.fullName?.toLowerCase().includes(search.toLowerCase()) ||
                        r.roomNumber?.includes(search);
    const matchFilter = filter === "all" ? true
                      : filter === "paid" ? r.feePaid
                      : !r.feePaid;
    return matchSearch && matchFilter;
  });

  const totalRent      = residents.reduce((s, r) => s + Number(r.monthlyRent || 0), 0);
  const totalCollected = residents.filter(r => r.feePaid).reduce((s, r) => s + Number(r.monthlyRent || 0), 0);
  const totalDue       = totalRent - totalCollected;

  const summaryCards = [
    { icon: TrendingUp, label: "Total Rent",    value: `₹${totalRent.toLocaleString()}`,      bg: "bg-blue-50",    text: "text-blue-700" },
    { icon: CheckCircle, label: "Collected",   value: `₹${totalCollected.toLocaleString()}`,  bg: "bg-emerald-50", text: "text-emerald-700" },
    { icon: AlertCircle, label: "Due",         value: `₹${totalDue.toLocaleString()}`,        bg: "bg-red-50",     text: "text-red-700" },
    { icon: Users,       label: "Residents",   value: residents.length,                       bg: "bg-slate-100",  text: "text-slate-700" },
  ];

  return (
    <PrivateRoute>
      <>
        <nav className="bg-slate-900 text-white px-6 h-14 flex items-center justify-between sticky top-0 z-50 border-b border-slate-800">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/manager/dashboard" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition">
              <ArrowLeft size={14} /> Dashboard
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-white font-semibold flex items-center gap-1.5">
              <CreditCard size={13} /> Fees &amp; Billing
            </span>
          </div>
          <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Fees &amp; Billing
            </h1>

            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {summaryCards.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className={`${s.bg} rounded-2xl p-5 border border-white`}>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={15} className={s.text} />
                      <span className="text-xs text-slate-500 font-medium">{s.label}</span>
                    </div>
                    <div className={`text-xl font-bold ${s.text}`}>{s.value}</div>
                  </div>
                );
              })}
            </div>

            {/* Search + Filter */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-5">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name or room number..."
                    className="w-full border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                  />
                </div>
                <div className="flex gap-2">
                  {filterTabs.map(f => (
                    <button key={f.key} onClick={() => setFilter(f.key)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${filter === f.key ? "bg-blue-700 text-white border-blue-700" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"}`}>
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 size={28} className="animate-spin text-blue-600" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <Users size={36} className="text-slate-300 mx-auto mb-3" />
                <div className="text-slate-500 text-sm font-medium">
                  {residents.length === 0 ? "No residents added yet" : "No results found"}
                </div>
                {residents.length === 0 && (
                  <Link to="/manager/tenants" className="inline-block mt-4 text-xs text-blue-600 hover:underline">
                    Add residents from Tenants page →
                  </Link>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-900">
                      {["Resident", "Room", "Type", "Monthly Rent", "Status", "Action"].map(h => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-white uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filtered.map((r) => {
                      const sc = statusConfig[String(r.feePaid)] || statusConfig["false"];
                      return (
                        <tr key={r.id} className="hover:bg-slate-50 transition">
                          <td className="px-5 py-4">
                            <div className="text-sm font-semibold text-slate-800">{r.fullName}</div>
                            <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                              <Phone size={10} /> {r.phone}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm font-medium text-slate-700">{r.roomNumber || "—"}</td>
                          <td className="px-5 py-4 text-sm text-slate-500">{r.roomType || "—"}</td>
                          <td className="px-5 py-4 text-sm font-bold text-blue-700">
                            {r.monthlyRent ? `₹${Number(r.monthlyRent).toLocaleString()}` : "—"}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${sc.badge}`}>
                              {r.feePaid ? <CheckCircle size={10} /> : <AlertCircle size={10} />}
                              {sc.label}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <button
                              onClick={() => togglePaid(r)}
                              disabled={toggling === r.id}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition disabled:opacity-50 ${
                                r.feePaid
                                  ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                              }`}
                            >
                              {toggling === r.id
                                ? <Loader2 size={10} className="animate-spin" />
                                : r.feePaid ? "Mark Due" : "Mark Paid"
                              }
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400">
                  Showing {filtered.length} of {residents.length} residents · Toggle fee status by clicking Mark Paid / Mark Due
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    </PrivateRoute>
  );
}
