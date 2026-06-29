import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Building2, Menu, X, LogOut,
  LayoutDashboard, Bell, UtensilsCrossed, Wrench,
  User, Home, BedDouble, BookOpen, Phone, Settings, Sun, Moon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../src/context/ThemeContext";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/rooms", label: "Rooms", icon: BedDouble },
  { href: "/rules", label: "Rules", icon: BookOpen },
  { href: "/contact", label: "Contact", icon: Phone },
];

const residentLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/notices", label: "Notices", icon: Bell },
  { href: "/mess", label: "Mess Menu", icon: UtensilsCrossed },
  { href: "/complaints", label: "Complaints", icon: Wrench },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const name = localStorage.getItem("userName");
      const userRole = localStorage.getItem("userRole");
      if (token && name) {
        setUser(name);
        setRole(userRole);
      } else {
        setUser(null);
        setRole(null);
      }
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);

    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userUsername");
    setUser(null);
    setRole(null);
    setMenuOpen(false);
    navigate("/");
  };

  const { theme, toggleTheme } = useTheme();

  const isActive = (path) => location.pathname === path;

  const links = user && role === "USER" ? residentLinks : navLinks;

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 dark:border-slate-700 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-slate-100 dark:bg-slate-900/90"
            : "bg-white border-b border-slate-100 dark:bg-slate-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-9 h-9 bg-blue-700 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-blue-800 transition">
              <Building2 size={18} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-slate-900 text-sm leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Maa Karma Boys Hostel
              </div>
              <div className="text-slate-400 text-[10px] tracking-widest uppercase font-medium">
                Bhopal, M.P.
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.href)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={14} />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <div className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full ${
                  role === "MANAGER"
                    ? "bg-violet-50 text-violet-700 border border-violet-200"
                    : "bg-blue-50 text-blue-700 border border-blue-200"
                }`}>
                  {role === "MANAGER"
                    ? <Settings size={12} />
                    : <User size={12} />}
                  {user}
                </div>
                {role === "MANAGER" && (
                  <Link
                    to="/manager/dashboard"
                    className="text-xs font-semibold text-violet-700 bg-violet-50 px-3 py-1.5 rounded-lg hover:bg-violet-100 border border-violet-200 transition"
                  >
                    Manager Panel
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-500 px-3 py-1.5 rounded-lg text-sm font-medium transition"
                >
                  <LogOut size={14} />
                  Sign out
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/contact"
                  className="border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
                >
                  Enquire
                </Link>
                <Link
                  to="/login"
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 transition shadow-sm"
                >
                  Sign In
                </Link>
              </div>
            )}

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-slate-500 dark:text-slate-400"
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition text-slate-600 dark:text-slate-300"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="md:hidden fixed top-16 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700 shadow-lg"
          >
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                      isActive(link.href)
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={16} />
                    {link.label}
                  </Link>
                );
              })}

              {user && role === "MANAGER" && (
                <Link
                  to="/manager/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-violet-700 bg-violet-50"
                >
                  <Settings size={16} />
                  Manager Dashboard
                </Link>
              )}

              <div className="pt-3 mt-2 border-t border-slate-100">
                {user ? (
                  <div className="space-y-2">
                    <div className="px-4 py-2 text-xs text-slate-400">
                      Signed in as <span className="font-semibold text-slate-600">{user}</span>
                    </div>
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 justify-center bg-red-50 text-red-600 py-3 rounded-xl text-sm font-semibold hover:bg-red-100 transition"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="block w-full bg-blue-700 text-white py-3 rounded-xl text-sm font-semibold text-center hover:bg-blue-800 transition"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="block w-full border border-slate-200 text-slate-700 py-3 rounded-xl text-sm font-semibold text-center hover:bg-slate-50 transition"
                    >
                      Enquire Now
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
