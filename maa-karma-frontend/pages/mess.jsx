import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PrivateRoute from "../components/PrivateRoute";
import API from "../lib/api";
import {
  UtensilsCrossed, Clock, CalendarDays, CheckCircle,
  Sunrise, Sun, Sunset, Moon, AlertCircle, ArrowLeft,
} from "lucide-react";

const mealConfig = [
  { type: "BREAKFAST", name: "Breakfast", time: "8:00 – 9:30 AM", icon: Sunrise, bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-100" },
  { type: "LUNCH", name: "Lunch", time: "12:00 – 1:30 PM", icon: Sun, bg: "bg-yellow-50", text: "text-yellow-600", border: "border-yellow-100" },
  { type: "SNACKS", name: "Evening Snacks", time: "5:00 – 6:00 PM", icon: Sunset, bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
  { type: "DINNER", name: "Dinner", time: "8:00 – 9:30 PM", icon: Moon, bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100" },
];

const sampleMenu = {
  Monday: { BREAKFAST: "Poha + Chai", LUNCH: "Dal + Rice + Roti + Sabzi + Salad", SNACKS: "Samosa + Chai", DINNER: "Dal Fry + Rice + Roti + Sabzi" },
  Tuesday: { BREAKFAST: "Upma + Chai", LUNCH: "Rajma + Rice + Roti + Raita", SNACKS: "Bread Pakoda + Chai", DINNER: "Paneer Sabzi + Rice + Roti" },
  Wednesday: { BREAKFAST: "Paratha + Curd + Pickle", LUNCH: "Chana Dal + Rice + Roti + Sabzi", SNACKS: "Maggi + Chai", DINNER: "Mix Veg + Rice + Roti" },
  Thursday: { BREAKFAST: "Idli + Sambar + Chutney", LUNCH: "Kadhi + Rice + Roti + Sabzi", SNACKS: "Aloo Chaat + Chai", DINNER: "Dal Makhani + Rice + Roti" },
  Friday: { BREAKFAST: "Poha + Chai", LUNCH: "Chole + Rice + Roti + Salad", SNACKS: "Pakoda + Chai", DINNER: "Palak Paneer + Rice + Roti" },
  Saturday: { BREAKFAST: "Dosa + Sambar + Chutney", LUNCH: "Dal + Rice + Roti + Sabzi + Salad", SNACKS: "Popcorn + Chai", DINNER: "Special Dal + Rice + Roti" },
  Sunday: { BREAKFAST: "Puri + Aloo Sabzi", LUNCH: "Special Lunch + Sweet Dish + Salad", SNACKS: "Fruit / Fresh Juice", DINNER: "Biryani / Special Dish + Raita" },
};

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const jsDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Mess() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const todayName = jsDays[new Date().getDay()];
  const [activeDay, setActiveDay] = useState(todayName);

  useEffect(() => {
    API.get("/mess/menu")
      .then((res) => setMenu(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const getItem = (day, type) => {
    const found = menu.find(
      (m) => m.dayOfWeek?.toLowerCase() === day.toLowerCase() && m.mealType?.toUpperCase() === type
    );
    return found ? found.items : sampleMenu[day]?.[type] || "Menu not updated";
  };

  return (
    <PrivateRoute>
      <>
<Navbar />

        {/* Header */}
        <div className="bg-slate-900 px-6 py-16">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-medium mb-5 border border-white/15">
              <UtensilsCrossed size={13} />
              Mess Menu
            </div>
            <h1 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Weekly Mess Menu
            </h1>
            <p className="text-slate-400 text-sm max-w-md">
              4 fresh home-cooked meals every day — included in your monthly rent.
            </p>
          </div>
        </div>

        <section className="py-12 px-6 bg-slate-50 min-h-screen">
          <div className="max-w-5xl mx-auto">

            {/* Meal Timings */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {mealConfig.map((m, i) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.35 }}
                    className={`${m.bg} border ${m.border} rounded-2xl p-4 text-center`}
                  >
                    <div className={`w-10 h-10 ${m.bg} border ${m.border} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <Icon size={18} className={m.text} />
                    </div>
                    <div className="text-sm font-bold text-slate-800 mb-1">{m.name}</div>
                    <div className={`flex items-center justify-center gap-1 text-xs font-medium ${m.text}`}>
                      <Clock size={10} />
                      {m.time}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Day Selector */}
            <div className="flex gap-2 flex-wrap mb-6 justify-center">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                    activeDay === day
                      ? "bg-blue-700 text-white border-blue-700"
                      : day === todayName
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {day === todayName ? `${day} (Today)` : day}
                </button>
              ))}
            </div>

            {/* Selected Day Menu */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {activeDay}&apos;s Menu
                </h2>
                {activeDay === todayName && (
                  <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                    <CheckCircle size={11} />
                    Today
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mealConfig.map((meal, i) => {
                  const Icon = meal.icon;
                  return (
                    <div key={i} className={`flex items-start gap-4 p-4 ${meal.bg} rounded-xl border ${meal.border}`}>
                      <div className={`w-9 h-9 bg-white rounded-lg flex items-center justify-center flex-shrink-0 border ${meal.border}`}>
                        <Icon size={16} className={meal.text} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-bold text-slate-800">{meal.name}</span>
                          <span className={`text-xs font-medium ${meal.text} flex items-center gap-1`}>
                            <Clock size={9} />
                            {meal.time}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {loading
                            ? <span className="inline-block w-32 h-3 bg-slate-200 rounded animate-pulse" />
                            : getItem(activeDay, meal.type)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Full Week Table */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-8">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                <CalendarDays size={16} className="text-blue-600" />
                <h2 className="text-base font-bold text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Full Week Overview
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-900">
                      <th className="text-left px-4 py-3.5 text-xs font-semibold text-white uppercase tracking-wider">Day</th>
                      {mealConfig.map((m) => (
                        <th key={m.type} className="text-left px-4 py-3.5 text-xs font-semibold text-white uppercase tracking-wider whitespace-nowrap">
                          {m.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {days.map((day, i) => (
                      <tr
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`cursor-pointer border-b border-slate-100 transition hover:bg-blue-50/40 ${
                          day === activeDay ? "bg-blue-50" : i % 2 === 1 ? "bg-slate-50/50" : ""
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-blue-700">{day}</span>
                            {day === todayName && (
                              <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Today</span>
                            )}
                          </div>
                        </td>
                        {mealConfig.map((meal) => (
                          <td key={meal.type} className="px-4 py-3 text-xs text-slate-600">
                            {getItem(day, meal.type)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mess Rules */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
              <h3 className="text-sm font-bold text-amber-800 mb-4 flex items-center gap-2">
                <AlertCircle size={15} className="text-amber-600" />
                Mess Rules — Must Follow
              </h3>
              <div className="space-y-2.5">
                {[
                  "Mess is compulsory — cannot be opted out, included in monthly rent.",
                  "Food not available after timing ends — please come on time.",
                  "₹500 fine for wasting food or water — take only what you can eat.",
                  "No outside food allowed in the dining hall.",
                  "Keep the dining area clean after every meal.",
                ].map((rule, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-amber-900">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                    <span className="leading-relaxed">{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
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
