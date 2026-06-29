import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  UtensilsCrossed, Save, ArrowLeft, CalendarDays,
  Sunrise, Sun, Sunset, Moon,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const mealTypes = ["BREAKFAST", "LUNCH", "SNACKS", "DINNER"];
const mealConfig = {
  BREAKFAST: { label: "Breakfast", time: "8:00–9:30 AM", icon: Sunrise, color: "text-orange-500" },
  LUNCH: { label: "Lunch", time: "12:00–1:30 PM", icon: Sun, color: "text-yellow-500" },
  SNACKS: { label: "Evening Snacks", time: "5:00–6:00 PM", icon: Sunset, color: "text-amber-500" },
  DINNER: { label: "Dinner", time: "8:00–9:30 PM", icon: Moon, color: "text-indigo-500" },
};

export default function ManagerMess() {
  const { theme, toggleTheme } = useTheme();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeDay, setActiveDay] = useState("Monday");
  const [editForm, setEditForm] = useState({ BREAKFAST: "", LUNCH: "", SNACKS: "", DINNER: "" });

  useEffect(() => { fetchMenu(); }, []);

  const fetchMenu = async () => {
    try {
      const res = await API.get("/mess/menu");
      setMenu(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const dayMenu = {};
    mealTypes.forEach((type) => {
      const found = menu.find(
        (m) => m.dayOfWeek?.toLowerCase() === activeDay.toLowerCase() && m.mealType?.toUpperCase() === type
      );
      dayMenu[type] = found ? found.items : "";
    });
    setEditForm(dayMenu);
  }, [activeDay, menu]);

  const saveMenu = async () => {
    setSaving(true);
    try {
      for (const type of mealTypes) {
        if (editForm[type]) {
          await API.post("/mess/menu", { dayOfWeek: activeDay, mealType: type, items: editForm[type] });
        }
      }
      toast.success(`${activeDay}'s menu saved!`);
      fetchMenu();
    } catch {
      toast.error("Failed to save menu");
    } finally {
      setSaving(false);
    }
  };

  const getItem = (day, type) => {
    const found = menu.find(
      (m) => m.dayOfWeek?.toLowerCase() === day.toLowerCase() && m.mealType?.toUpperCase() === type
    );
    return found?.items || "—";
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
              <UtensilsCrossed size={13} /> Mess Menu
            </span>
          </div>
          <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Update Mess Menu
            </h1>

            {/* Day Selector */}
            <div className="flex gap-2 flex-wrap mb-6">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                    activeDay === day
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Edit Form */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
              <h2 className="text-base font-bold text-slate-800 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {activeDay}&apos;s Menu
              </h2>
              <div className="space-y-4">
                {mealTypes.map((type) => {
                  const cfg = mealConfig[type];
                  const Icon = cfg.icon;
                  return (
                    <div key={type}>
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                        <Icon size={13} className={cfg.color} />
                        {cfg.label}
                        <span className="text-slate-400 font-normal normal-case tracking-normal">({cfg.time})</span>
                      </label>
                      <input
                        type="text"
                        value={editForm[type]}
                        onChange={(e) => setEditForm({ ...editForm, [type]: e.target.value })}
                        placeholder={`Enter ${cfg.label.toLowerCase()} items...`}
                        className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white transition"
                      />
                    </div>
                  );
                })}
              </div>
              <button
                onClick={saveMenu}
                disabled={saving}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-60"
              >
                {saving ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
                ) : (
                  <><Save size={15} /> Save {activeDay}&apos;s Menu</>
                )}
              </button>
            </div>

            {/* Full Week Preview */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                <CalendarDays size={16} className="text-blue-600" />
                <h2 className="text-base font-bold text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Full Week Preview
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-900">
                      <th className="text-white text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Day</th>
                      {mealTypes.map((type) => {
                        const cfg = mealConfig[type];
                        const Icon = cfg.icon;
                        return (
                          <th key={type} className="text-white text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
                            <span className="flex items-center gap-1.5">
                              <Icon size={11} className={cfg.color} />
                              {cfg.label}
                            </span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {days.map((day, i) => (
                      <tr
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`cursor-pointer border-b border-slate-100 hover:bg-blue-50/40 transition ${
                          day === activeDay ? "bg-blue-50" : i % 2 === 1 ? "bg-slate-50/50" : ""
                        }`}
                      >
                        <td className="px-4 py-3 text-xs font-bold text-blue-700">{day}</td>
                        {mealTypes.map((type) => (
                          <td key={type} className="px-4 py-3 text-xs text-slate-600">
                            {loading ? <span className="inline-block w-20 h-3 bg-slate-200 rounded animate-pulse" /> : getItem(day, type)}
                          </td>
                        ))}
                      </tr>
                    ))}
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
