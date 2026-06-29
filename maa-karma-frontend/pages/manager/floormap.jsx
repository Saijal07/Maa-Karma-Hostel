import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import { Building2, ArrowLeft, X, Users, CreditCard, ArrowRight, Sun, Moon } from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const floors = [
  {
    floor: "Floor 1", range: "101–106",
    rooms: [
      { num: "101", type: "Office", status: "office", tenant: null, rent: null },
      { num: "102", type: "Triple", status: "triple", tenant: "Rahul, Amit, Suresh", rent: "₹7,000 × 3" },
      { num: "103", type: "Double", status: "occupied", tenant: "Vivek, Pradeep", rent: "₹7,500 × 2" },
      { num: "104", type: "Single", status: "occupied", tenant: "Arjun Kumar", rent: "₹12,000" },
      { num: "105", type: "Single", status: "available", tenant: null, rent: "₹12,000" },
      { num: "106", type: "Double", status: "available", tenant: null, rent: "₹7,500" },
    ],
  },
  {
    floor: "Floor 2", range: "107–112",
    rooms: [
      { num: "107", type: "Single", status: "occupied", tenant: "Nikhil Sharma", rent: "₹12,000" },
      { num: "108", type: "Double", status: "occupied", tenant: "Ravi, Deepak", rent: "₹7,500 × 2" },
      { num: "109", type: "Triple", status: "triple", tenant: "Mohit, Ankur, Dev", rent: "₹7,000 × 3" },
      { num: "110", type: "Single", status: "available", tenant: null, rent: "₹12,000" },
      { num: "111", type: "Double", status: "occupied", tenant: "Saurabh, Karan", rent: "₹7,500 × 2" },
      { num: "112", type: "Double", status: "available", tenant: null, rent: "₹7,500" },
    ],
  },
  {
    floor: "Floor 3", range: "113–118",
    rooms: [
      { num: "113", type: "Single", status: "occupied", tenant: "Rohit Verma", rent: "₹12,000" },
      { num: "114", type: "Single", status: "available", tenant: null, rent: "₹12,000" },
      { num: "115", type: "Double", status: "occupied", tenant: "Aakash, Shubham", rent: "₹7,500 × 2" },
      { num: "116", type: "Double", status: "available", tenant: null, rent: "₹7,500" },
      { num: "117", type: "Single", status: "occupied", tenant: "Manish Patel", rent: "₹12,000" },
      { num: "118", type: "Double", status: "occupied", tenant: "Harsh, Gaurav", rent: "₹7,500 × 2" },
    ],
  },
];

const statusStyle = {
  available: { card: "border-emerald-200 bg-emerald-50 hover:border-emerald-400", dot: "bg-emerald-500", text: "text-emerald-700", label: "Available" },
  occupied: { card: "border-red-200 bg-red-50 hover:border-red-400", dot: "bg-red-500", text: "text-red-700", label: "Occupied" },
  triple: { card: "border-amber-200 bg-amber-50 hover:border-amber-400", dot: "bg-amber-500", text: "text-amber-700", label: "Triple" },
  office: { card: "border-violet-200 bg-violet-50 hover:border-violet-400", dot: "bg-violet-500", text: "text-violet-700", label: "Office" },
};

const legend = [
  { color: "bg-emerald-500", label: "Available" },
  { color: "bg-red-500", label: "Occupied" },
  { color: "bg-amber-500", label: "Triple" },
  { color: "bg-violet-500", label: "Office" },
];

export default function FloorMap() {
  const { theme, toggleTheme } = useTheme();
  const [selected, setSelected] = useState(null);

  const allRooms = floors.flatMap((f) => f.rooms);
  const occupied = allRooms.filter((r) => r.status === "occupied" || r.status === "triple").length;
  const available = allRooms.filter((r) => r.status === "available").length;

  const stats = [
    { label: "Total Rooms", value: 18, bg: "bg-blue-50", text: "text-blue-700" },
    { label: "Occupied", value: occupied, bg: "bg-red-50", text: "text-red-600" },
    { label: "Available", value: available, bg: "bg-emerald-50", text: "text-emerald-600" },
    { label: "Office", value: 1, bg: "bg-violet-50", text: "text-violet-600" },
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
              <Building2 size={13} /> Floor Map
            </span>
          </div>
          <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Live Floor Map
              </h1>
              <p className="text-slate-500 text-sm mt-1">18 rooms · 3 floors · Click any room to see details</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((s, i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-4 text-center border border-white`}>
                  <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex gap-5 flex-wrap bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-6">
              {legend.map((l, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                  {l.label}
                </div>
              ))}
            </div>

            {/* Floor Map */}
            <div className="space-y-5">
              {floors.map((floor) => (
                <div key={floor.floor} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex items-center gap-2 bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl">
                      <Building2 size={12} />
                      {floor.floor}
                    </div>
                    <span className="text-slate-400 text-xs">Rooms {floor.range}</span>
                  </div>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {floor.rooms.map((room) => {
                      const s = statusStyle[room.status] || statusStyle.office;
                      const isSelected = selected?.num === room.num;
                      return (
                        <motion.div
                          key={room.num}
                          whileHover={{ y: -3 }}
                          onClick={() => setSelected(isSelected ? null : room)}
                          className={`border-2 rounded-xl p-3 text-center cursor-pointer transition ${s.card} ${isSelected ? "ring-2 ring-blue-400 ring-offset-1" : ""}`}
                        >
                          <div className="text-lg font-bold text-slate-800 mb-1">{room.num}</div>
                          <div className={`text-xs font-semibold ${s.text} mb-1`}>{room.type}</div>
                          <div className={`w-2 h-2 rounded-full ${s.dot} mx-auto`} />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Room Detail Panel */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-6 right-6 bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 w-72 z-50"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Room {selected.num}
                </h3>
                <button onClick={() => setSelected(null)}
                  className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-200 transition">
                  <X size={13} />
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Type</span>
                  <span className="font-semibold text-slate-800">{selected.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Status</span>
                  <span className={`font-semibold capitalize ${statusStyle[selected.status]?.text || "text-slate-800"}`}>
                    {statusStyle[selected.status]?.label || selected.status}
                  </span>
                </div>
                {selected.rent && (
                  <div className="flex justify-between text-sm items-center">
                    <span className="text-slate-500 flex items-center gap-1"><CreditCard size={12} /> Rent</span>
                    <span className="font-bold text-blue-700">{selected.rent}</span>
                  </div>
                )}
                {selected.tenant && (
                  <div className="pt-3 border-t border-slate-100">
                    <div className="text-xs text-slate-400 mb-1.5 flex items-center gap-1">
                      <Users size={11} /> Residents
                    </div>
                    <div className="text-sm font-semibold text-slate-800">{selected.tenant}</div>
                  </div>
                )}
                <div className="pt-2">
                  {selected.status === "available" && (
                    <Link to="/manager/enquiries"
                      className="flex items-center justify-center gap-1.5 bg-blue-700 text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-blue-800 transition">
                      View Enquiries <ArrowRight size={12} />
                    </Link>
                  )}
                  {(selected.status === "occupied" || selected.status === "triple") && (
                    <Link to="/manager/tenants"
                      className="flex items-center justify-center gap-1.5 bg-blue-700 text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-blue-800 transition">
                      View Tenant Details <ArrowRight size={12} />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    </PrivateRoute>
  );
}
