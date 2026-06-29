import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Building2, Eye, EyeOff, User, Lock, Bell,
  UtensilsCrossed, Wrench, CreditCard, ArrowRight, ArrowLeft,
} from "lucide-react";
import API from "../lib/api";

const features = [
  { icon: Bell, text: "View daily notices from management" },
  { icon: UtensilsCrossed, text: "Check today's mess menu" },
  { icon: Wrench, text: "Raise and track complaints" },
  { icon: CreditCard, text: "View your fee and payment history" },
];

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      toast.error("Please enter username and password");
      return;
    }
    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);
      const { token, role, name, username } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("userRole", role);
      localStorage.setItem("userName", name);
      localStorage.setItem("userUsername", username || form.username);
      toast.success(`Welcome back, ${name}!`);
      if (role === "MANAGER") navigate("/manager/dashboard");
      else navigate("/dashboard");
    } catch {
      toast.error("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
<div className="min-h-screen flex bg-slate-900">
        {/* Left Panel — Branding */}
        <div className="hidden lg:flex flex-col justify-between w-[42%] p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-70"
            style={{ background: "radial-gradient(ellipse 80% 70% at 30% 50%, #1D4ED8 0%, transparent 70%), radial-gradient(ellipse 60% 60% at 80% 80%, #0EA5E9 0%, transparent 60%)" }}
          />
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-white/15 backdrop-blur rounded-xl flex items-center justify-center border border-white/20 group-hover:bg-white/25 transition">
                <Building2 size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Maa Karma Boys Hostel
                </div>
                <div className="text-white/50 text-[10px] uppercase tracking-widest">Bhopal, M.P.</div>
              </div>
            </Link>
          </div>

          <div className="relative z-10">
            <h1 className="text-5xl font-bold text-white mb-5 leading-[1.1]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Welcome<br />Back to<br />
              <span className="text-blue-300">Your Home</span>
            </h1>
            <p className="text-white/70 text-base leading-relaxed mb-10 max-w-xs">
              Access your resident portal — everything you need in one place.
            </p>
            <div className="space-y-3.5">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3 text-white/80 text-sm"
                  >
                    <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={13} className="text-blue-300" />
                    </div>
                    {f.text}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 text-white/40 text-xs">
            © 2026 Maa Karma Boys Hostel · Press Colony, Anand Nagar, Bhopal
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-md p-8"
          >
            {/* Mobile logo */}
            <div className="flex lg:hidden items-center gap-2.5 mb-8">
              <div className="w-9 h-9 bg-blue-700 rounded-xl flex items-center justify-center">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Maa Karma Hostel
                </div>
                <div className="text-slate-400 text-xs">Bhopal, M.P.</div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Resident Sign In
            </h2>
            <p className="text-slate-500 text-sm mb-8">
              Enter the credentials provided by your hostel manager
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                  Username
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-12 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Note */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-700 leading-relaxed">
                <strong>Note:</strong> Your login credentials are provided by the hostel manager after admission.
                Contact manager at <strong>9009443530</strong> if you need help.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In to Portal
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-xs text-slate-400 text-center mb-4">
                Not a resident yet? Explore our rooms
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/rooms"
                  className="flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-semibold hover:bg-slate-50 transition"
                >
                  View Rooms
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-semibold hover:bg-slate-50 transition"
                >
                  Send Enquiry
                </Link>
              </div>
            </div>

            <div className="mt-5 text-center">
              <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition">
                <ArrowLeft size={12} />
                Back to website
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
