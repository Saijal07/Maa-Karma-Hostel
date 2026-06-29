import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PrivateRoute from "../components/PrivateRoute";
import API from "../lib/api";
import { motion } from "framer-motion";
import {
  Bell, UtensilsCrossed, Wrench, User, BookOpen,
  BedDouble, Clock, CheckCircle, Calendar, Phone,
  MessageCircle, ArrowRight, AlertTriangle,
} from "lucide-react";

const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const sampleMenus = {
  Sunday: { BREAKFAST: "Puri + Aloo Sabzi", LUNCH: "Special Lunch + Sweet Dish + Salad", SNACKS: "Fruit / Fresh Juice", DINNER: "Biryani + Raita" },
  Monday: { BREAKFAST: "Poha + Chai", LUNCH: "Dal + Rice + Roti + Sabzi", SNACKS: "Samosa + Chai", DINNER: "Dal Fry + Rice + Roti" },
  Tuesday: { BREAKFAST: "Upma + Chai", LUNCH: "Rajma + Rice + Roti", SNACKS: "Bread Pakoda + Chai", DINNER: "Paneer Sabzi + Rice + Roti" },
  Wednesday: { BREAKFAST: "Paratha + Curd", LUNCH: "Chana Dal + Rice + Roti", SNACKS: "Maggi + Chai", DINNER: "Mix Veg + Rice + Roti" },
  Thursday: { BREAKFAST: "Idli + Sambar", LUNCH: "Kadhi + Rice + Roti", SNACKS: "Aloo Chaat + Chai", DINNER: "Dal Makhani + Rice + Roti" },
  Friday: { BREAKFAST: "Poha + Chai", LUNCH: "Chole + Rice + Roti", SNACKS: "Pakoda + Chai", DINNER: "Palak Paneer + Rice + Roti" },
  Saturday: { BREAKFAST: "Dosa + Sambar + Chutney", LUNCH: "Dal + Rice + Roti + Salad", SNACKS: "Popcorn + Chai", DINNER: "Special Dal + Rice + Roti" },
};

const sampleNotices = [
  { id: 1, title: "Monthly fee due by 5th May 2026", body: "Please pay your monthly hostel fee by 5th May 2026 to avoid late charges. Pay directly to the manager in office room 101.", type: "alert", isPinned: true, createdAt: new Date().toISOString() },
  { id: 2, title: "WiFi password updated", body: "The WiFi password has been updated. Contact the manager in room 101 to get the new password.", type: "info", isPinned: false, createdAt: new Date().toISOString() },
  { id: 3, title: "Sunday special lunch announcement", body: "This Sunday we will be serving special Biryani for lunch. Please be on time — 12:00 PM to 1:30 PM.", type: "event", isPinned: false, createdAt: new Date().toISOString() },
];

const mealTimes = [
  { type: "BREAKFAST", name: "Breakfast", time: "8:00 – 9:30 AM", icon: Clock },
  { type: "LUNCH", name: "Lunch", time: "12:00 – 1:30 PM", icon: Clock },
  { type: "SNACKS", name: "Evening Snacks", time: "5:00 – 6:00 PM", icon: Clock },
  { type: "DINNER", name: "Dinner", time: "8:00 – 9:30 PM", icon: Clock },
];

const quickLinks = [
  { icon: Bell, label: "Notices", href: "/notices", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { icon: UtensilsCrossed, label: "Mess Menu", href: "/mess", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { icon: Wrench, label: "Complaints", href: "/complaints", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { icon: User, label: "Profile", href: "/profile", color: "bg-violet-50 text-violet-700 border-violet-200" },
  { icon: BookOpen, label: "Rules", href: "/rules", color: "bg-red-50 text-red-700 border-red-200" },
];

const noticeTypeConfig = {
  alert: { border: "border-l-red-400", bg: "bg-red-50", badge: "bg-red-100 text-red-700" },
  event: { border: "border-l-emerald-400", bg: "bg-emerald-50", badge: "bg-emerald-100 text-emerald-700" },
  info: { border: "border-l-blue-400", bg: "bg-blue-50", badge: "bg-blue-100 text-blue-700" },
};

export default function Dashboard() {
  const [userName, setUserName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("");
  const [monthlyRent, setMonthlyRent] = useState("");
  const [notices, setNotices] = useState([]);
  const [todayMenu, setTodayMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const today = days[new Date().getDay()];
  const dateStr = new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  useEffect(() => {
    const name = localStorage.getItem("userName");
    const username = localStorage.getItem("userUsername") || "";
    setUserName(name || "Resident");
    if (username) {
      API.get(`/users/profile/${username}`)
        .then((res) => {
          setRoomNumber(res.data.roomNumber || "");
          setRoomType(res.data.roomType || "");
          setMonthlyRent(res.data.monthlyRent || "");
        })
        .catch(() => {});
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [noticesRes, menuRes] = await Promise.all([
        API.get("/notices").catch(() => ({ data: [] })),
        API.get(`/mess/menu/${today}`).catch(() => ({ data: [] })),
      ]);
      setNotices(noticesRes.data.length > 0 ? noticesRes.data.slice(0, 3) : sampleNotices);
      setTodayMenu(menuRes.data);
    } catch {
      setNotices(sampleNotices);
    } finally {
      setLoading(false);
    }
  };

  const getMealItem = (type) => {
    const found = todayMenu.find((m) => m.mealType?.toUpperCase() === type);
    return found ? found.items : sampleMenus[today]?.[type] || "Menu not updated";
  };

  const getCurrentMeal = () => {
    const h = new Date().getHours();
    if (h >= 8 && h < 10) return "BREAKFAST";
    if (h >= 12 && h < 14) return "LUNCH";
    if (h >= 17 && h < 18) return "SNACKS";
    if (h >= 20 && h < 22) return "DINNER";
    return null;
  };

  const currentMeal = getCurrentMeal();

  return (
    <PrivateRoute>
      <>
<Navbar />

        {/* Hero */}
        <div className="bg-slate-900 px-6 py-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">Welcome back</p>
                <h1 className="text-3xl font-bold text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {userName}
                </h1>
                <p className="text-slate-400 text-sm mt-1 flex items-center gap-1.5">
                  <Calendar size={13} />
                  {dateStr}
                </p>
              </div>
              {roomNumber && (
                <div className="bg-white/10 border border-white/15 rounded-2xl px-6 py-4 text-white text-center backdrop-blur">
                  <BedDouble size={20} className="mx-auto mb-1.5 text-blue-300" />
                  <div className="text-xl font-bold">Room {roomNumber}</div>
                  <div className="text-xs text-slate-400 mt-1">
                    {roomType} · {monthlyRent ? `₹${Number(monthlyRent).toLocaleString()}/mo` : ""}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-5 gap-3 mt-8">
              {quickLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <Link key={i} to={link.href}
                    className="flex flex-col items-center gap-2 py-4 bg-white/10 border border-white/15 rounded-xl text-white hover:bg-white/20 transition text-center">
                    <Icon size={18} className="text-blue-300" />
                    <span className="text-xs font-medium">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Today's Mess Menu */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <UtensilsCrossed size={16} className="text-blue-600" />
                      Today's Mess Menu
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">4 meals included in your rent</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">{today}</span>
                    <Link to="/mess" className="text-blue-600 text-xs font-semibold hover:underline">
                      Full Week
                    </Link>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  {mealTimes.map((meal, i) => {
                    const isNow = currentMeal === meal.type;
                    return (
                      <div key={i}
                        className={`flex items-start gap-3 p-4 rounded-xl border transition ${
                          isNow ? "bg-blue-50 border-blue-200" : "bg-slate-50 border-slate-100"
                        }`}>
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isNow ? "bg-blue-100" : "bg-white border border-slate-200"}`}>
                          <Clock size={14} className={isNow ? "text-blue-600" : "text-slate-400"} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-slate-800">{meal.name}</span>
                              {isNow && <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-semibold">Now</span>}
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-lg flex-shrink-0 ${isNow ? "bg-blue-100 text-blue-700" : "bg-white text-slate-400 border border-slate-200"}`}>
                              {meal.time}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed">
                            {loading ? <span className="inline-block w-32 h-3 bg-slate-200 rounded animate-pulse" /> : getMealItem(meal.type)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mx-4 mb-4 bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <p className="text-xs text-amber-700 font-medium flex items-start gap-1.5">
                    <AlertTriangle size={12} className="flex-shrink-0 mt-0.5" />
                    Mess is compulsory · Food not served after timing · ₹500 fine for food waste
                  </p>
                </div>
              </div>

              {/* Notices */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      <Bell size={16} className="text-blue-600" />
                      Notices &amp; Announcements
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">From hostel management</p>
                  </div>
                  <Link to="/notices" className="text-blue-600 text-xs font-semibold hover:underline flex items-center gap-1">
                    View All <ArrowRight size={11} />
                  </Link>
                </div>

                <div className="p-4 space-y-3">
                  {loading ? (
                    Array(3).fill(0).map((_, i) => (
                      <div key={i} className="h-20 bg-slate-100 rounded-xl animate-pulse" />
                    ))
                  ) : notices.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-sm">No notices yet</div>
                  ) : (
                    notices.map((notice, i) => {
                      const cfg = noticeTypeConfig[notice.type] || noticeTypeConfig.info;
                      return (
                        <div key={i} className={`border-l-4 ${cfg.border} ${cfg.bg} rounded-r-xl p-4`}>
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="text-sm font-semibold text-slate-900 leading-snug">{notice.title}</span>
                            {notice.isPinned && (
                              <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full flex-shrink-0">Pinned</span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed mb-2">{notice.body}</p>
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.badge}`}>{notice.type}</span>
                            <span className="text-xs text-slate-400">{new Date(notice.createdAt).toLocaleDateString("en-IN")}</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Mess Timings */}
            <div className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h3 className="text-base font-bold text-slate-800 mb-4"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Mess Timings — Be On Time or Miss the Meal
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {mealTimes.map((m, i) => {
                  const isNow = currentMeal === m.type;
                  return (
                    <div key={i}
                      className={`rounded-xl p-4 text-center border-2 transition ${
                        isNow ? "bg-blue-700 border-blue-700 text-white shadow-lg" : "bg-slate-50 border-slate-100 text-slate-700"
                      }`}>
                      <Clock size={18} className={`mx-auto mb-2 ${isNow ? "text-blue-200" : "text-slate-400"}`} />
                      <div className={`text-sm font-bold mb-1 ${isNow ? "text-white" : "text-slate-800"}`}>{m.name}</div>
                      <div className={`text-xs font-medium ${isNow ? "text-blue-200" : "text-blue-600"}`}>{m.time}</div>
                      {isNow && <div className="mt-2 bg-white/20 rounded-full text-xs text-white font-semibold px-2 py-0.5">Serving Now</div>}
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-red-500 font-medium mt-4 flex items-center gap-1.5">
                <AlertTriangle size={11} />
                Food will NOT be served after timing ends · Wasting food = ₹500 fine
              </p>
            </div>

            {/* Bottom Cards */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <h3 className="text-sm font-bold text-red-700 mb-3 flex items-center gap-2">
                  <AlertTriangle size={14} />
                  Important Rules
                </h3>
                <div className="space-y-2">
                  {["No outside guests allowed inside hostel", "No intoxicants of any kind", "Switch off lights before leaving room", "Balcony fans are for owner & workers only"].map((r, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-red-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
                <Link to="/rules" className="inline-flex items-center gap-1 mt-3 text-xs text-red-600 font-semibold hover:underline">
                  View All Rules <ArrowRight size={10} />
                </Link>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                <h3 className="text-sm font-bold text-blue-700 mb-3 flex items-center gap-2">
                  <Phone size={14} />
                  Need Help?
                </h3>
                <div className="space-y-3">
                  <a href="tel:9009443530" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone size={13} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-700">Manager</div>
                      <div className="text-sm text-blue-600 font-bold group-hover:underline">9009443530</div>
                    </div>
                  </a>
                  <a href="https://wa.me/919009443530" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageCircle size={13} className="text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-700">WhatsApp</div>
                      <div className="text-sm text-emerald-600 font-bold group-hover:underline">Chat with Manager</div>
                    </div>
                  </a>
                  <Link to="/complaints" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Wrench size={13} className="text-amber-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-700">Raise a complaint</div>
                      <div className="text-sm text-amber-600 font-bold group-hover:underline">Go to Complaints</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </>
    </PrivateRoute>
  );
}
