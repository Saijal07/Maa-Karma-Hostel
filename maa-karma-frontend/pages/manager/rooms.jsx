import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PrivateRoute from "../../components/PrivateRoute";
import API from "../../lib/api";
import toast from "react-hot-toast";
import {
  BedDouble, Plus, X, CheckCircle, Users, Building2,
  ArrowLeft, ChevronDown, Sun, Moon, Loader2,
} from "lucide-react";
import { useTheme } from "../../src/context/ThemeContext";

const filterTabs = [
  { key: "all",       label: "All Rooms" },
  { key: "available", label: "Available" },
  { key: "occupied",  label: "Occupied" },
  { key: "Single",    label: "Single" },
  { key: "Double",    label: "Double" },
  { key: "Triple",    label: "Triple" },
];

function getRoomStatus(room) {
  if (room.type === "Office")   return { card: "border-violet-200 bg-violet-50", badge: "bg-violet-100 text-violet-700 border-violet-200", label: "Office",    dot: "bg-violet-500" };
  if (!room.isAvailable)        return { card: "border-red-200 bg-red-50/50",    badge: "bg-red-100 text-red-700 border-red-200",       label: "Occupied",   dot: "bg-red-500" };
  return                               { card: "border-emerald-200 bg-emerald-50/50", badge: "bg-emerald-100 text-emerald-700 border-emerald-200", label: "Available", dot: "bg-emerald-500" };
}

const emptyForm = { name: "", floor: "", type: "Single", capacity: "", pricePerMonth: "", amenities: "WiFi, Fan, Study Table, Almirah", isAvailable: true, description: "" };

export default function ManagerRooms() {
  const { theme, toggleTheme } = useTheme();
  const [rooms, setRooms]       = useState([]);
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editRoom, setEditRoom] = useState(null);
  const [filter, setFilter]     = useState("all");
  const [saving, setSaving]     = useState(false);
  const [form, setForm]         = useState(emptyForm);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [roomsRes, usersRes] = await Promise.all([
        API.get("/rooms"),
        API.get("/users").catch(() => ({ data: [] })),
      ]);
      setRooms(roomsRes.data || []);
      setUsers(usersRes.data || []);
    } catch { toast.error("Failed to load rooms"); }
    finally  { setLoading(false); }
  };

  // Get tenants for a room by matching user.roomNumber === room.name
  const getTenantsForRoom = (room) =>
    users.filter(u => u.roomNumber === room.name).map(u => u.fullName);

  const filtered = rooms.filter(room => {
    if (filter === "available") return room.isAvailable && room.type !== "Office";
    if (filter === "occupied")  return !room.isAvailable && room.type !== "Office";
    if (filter === "all")       return true;
    return room.type === filter;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name:          form.name,
        floor:         parseInt(form.floor) || 1,
        type:          form.type,
        capacity:      parseInt(form.capacity) || 1,
        pricePerMonth: parseFloat(form.pricePerMonth) || 0,
        amenities:     form.amenities,
        isAvailable:   form.isAvailable,
        description:   form.description,
      };
      if (editRoom) {
        await API.put(`/rooms/${editRoom.id}`, payload);
        toast.success("Room updated!");
      } else {
        await API.post("/rooms", payload);
        toast.success("Room added!");
      }
      setShowForm(false);
      setEditRoom(null);
      setForm(emptyForm);
      fetchData();
    } catch { toast.error("Failed to save room"); }
    finally  { setSaving(false); }
  };

  const openEdit = (room) => {
    setEditRoom(room);
    setForm({
      name:          room.name,
      floor:         room.floor || "",
      type:          room.type,
      capacity:      room.capacity,
      pricePerMonth: room.pricePerMonth,
      amenities:     room.amenities || "",
      isAvailable:   room.isAvailable,
      description:   room.description || "",
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stats = [
    { label: "Total",    value: rooms.length,                                          bg: "bg-blue-50",    text: "text-blue-700" },
    { label: "Available",value: rooms.filter(r => r.isAvailable && r.type !== "Office").length, bg: "bg-emerald-50", text: "text-emerald-700" },
    { label: "Occupied", value: rooms.filter(r => !r.isAvailable && r.type !== "Office").length, bg: "bg-red-50",     text: "text-red-700" },
    { label: "Office",   value: rooms.filter(r => r.type === "Office").length,         bg: "bg-violet-50",  text: "text-violet-700" },
    { label: "Residents",value: users.length,                                          bg: "bg-slate-100",  text: "text-slate-700" },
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
              <BedDouble size={13} /> Manage Rooms
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition">
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => { setShowForm(!showForm); setEditRoom(null); setForm(emptyForm); }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition ${showForm ? "bg-white/10 text-white border border-white/20" : "bg-blue-600 text-white hover:bg-blue-700"}`}
            >
              {showForm ? <><X size={13} /> Cancel</> : <><Plus size={13} /> Add Room</>}
            </button>
          </div>
        </nav>

        <div className="bg-slate-50 min-h-screen p-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Manage Rooms
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              {stats.map((s, i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-4 text-center border border-white`}>
                  <div className={`text-2xl font-bold ${s.text}`}>{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Add/Edit Form */}
            <AnimatePresence>
              {showForm && (
                <motion.div
                  initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6"
                >
                  <h2 className="text-base font-bold text-slate-800 mb-5">
                    {editRoom ? `Edit Room ${editRoom.name}` : "Add New Room"}
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { key: "name",          label: "Room Number *", placeholder: "e.g. 119" },
                        { key: "floor",         label: "Floor",          placeholder: "1, 2 or 3" },
                        { key: "capacity",      label: "Capacity",       placeholder: "1, 2 or 3" },
                        { key: "pricePerMonth", label: "Monthly Rent (₹)", placeholder: "e.g. 7500" },
                        { key: "amenities",     label: "Amenities",      placeholder: "WiFi, Fan, ..." },
                      ].map((f) => (
                        <div key={f.key}>
                          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">{f.label}</label>
                          <input
                            type="text" value={form[f.key]}
                            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                            placeholder={f.placeholder}
                            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-slate-50 focus:bg-white"
                          />
                        </div>
                      ))}
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Room Type</label>
                        <div className="relative">
                          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                            className="w-full border border-slate-200 rounded-xl py-3 px-4 pr-8 text-sm text-slate-800 outline-none focus:border-blue-500 bg-slate-50 focus:bg-white appearance-none">
                            <option value="Single">Single</option>
                            <option value="Double">Double</option>
                            <option value="Triple">Triple</option>
                            <option value="Office">Office</option>
                          </select>
                          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isAvailable}
                        onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                        className="w-4 h-4 accent-blue-700" />
                      <span className="text-sm font-medium text-slate-700">Mark as Available</span>
                    </label>
                    <button type="submit" disabled={saving}
                      className="flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-60">
                      {saving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                      {editRoom ? "Save Changes" : "Add Room"}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Filter Tabs */}
            <div className="flex gap-2 flex-wrap mb-5">
              {filterTabs.map((f) => (
                <button key={f.key} onClick={() => setFilter(f.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${filter === f.key ? "bg-blue-700 text-white border-blue-700" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}>
                  {f.label}
                </button>
              ))}
            </div>

            {/* Rooms Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 h-40 animate-pulse" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center">
                <BedDouble size={36} className="text-slate-300 mx-auto mb-3" />
                <div className="text-slate-500 text-sm">No rooms found</div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((room, i) => {
                  const status  = getRoomStatus(room);
                  const tenants = getTenantsForRoom(room);
                  return (
                    <motion.div key={room.id}
                      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className={`rounded-2xl border-2 ${status.card} p-5`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            {room.name}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">Floor {room.floor || 1}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-lg border ${status.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                            {status.label}
                          </span>
                          {room.type !== "Office" && (
                            <span className="text-xs text-slate-500">{room.type} · {room.capacity === 1 ? "1 person" : `${room.capacity} persons`}</span>
                          )}
                        </div>
                      </div>

                      {room.type !== "Office" && room.pricePerMonth > 0 && (
                        <div className="text-sm font-bold text-blue-700 mb-3">
                          ₹{Number(room.pricePerMonth).toLocaleString()}<span className="text-xs font-normal text-slate-400">/person/month</span>
                        </div>
                      )}

                      {tenants.length > 0 && (
                        <div className="mb-3">
                          <div className="text-xs font-semibold text-slate-500 mb-1.5 flex items-center gap-1">
                            <Users size={10} /> Residents
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {tenants.map((t, ti) => (
                              <span key={ti} className="text-xs bg-white text-slate-700 px-2 py-0.5 rounded-lg border border-slate-200">{t}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="text-xs text-slate-400 mb-4">{room.amenities}</div>

                      <button onClick={() => openEdit(room)}
                        className="w-full bg-white text-slate-700 border border-slate-200 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50 transition">
                        Edit Room
                      </button>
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
