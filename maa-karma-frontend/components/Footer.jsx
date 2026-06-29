import { Link } from "react-router-dom";
import {
  Building2, MapPin, Phone, Clock, AtSign, Mail,
  MessageCircle, ChevronRight,
} from "lucide-react";

const quickLinks = [
  { href: "/rooms", label: "Room Pricing" },
  { href: "/rules", label: "Hostel Rules" },
  { href: "/contact", label: "Enquire Now" },
  { href: "/login", label: "Resident Login" },
];

const contactInfo = [
  { icon: MapPin, text: "Press Colony, Anand Nagar, Bhopal (M.P.)" },
  { icon: Phone, text: "9009443530 / 7691985560" },
  { icon: Mail, text: "maakarmahostelbhopal@gmail.com" },
  { icon: Clock, text: "9:00 AM – 8:00 PM, Mon – Sun" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800 dark:border-slate-700">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm leading-tight"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Maa Karma Boys Hostel
                </div>
                <div className="text-slate-500 text-[10px] uppercase tracking-widest">Bhopal, M.P.</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              Safe, comfortable and affordable boys hostel for students and working professionals in Bhopal.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="mailto:maakarmahostelbhopal@gmail.com"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
                aria-label="Email"
              >
                <Mail size={16} className="text-slate-300" />
              </a>
              <a
                href="https://wa.me/919009443530"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-green-600 flex items-center justify-center transition"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} className="text-slate-300" />
              </a>
              <a
                href="https://instagram.com/_maa_karma"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition"
                aria-label="AtSign"
              >
                <AtSign size={16} className="text-slate-300" />
              </a>
              <a
                href="tel:9009443530"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
                aria-label="Call"
              >
                <Phone size={16} className="text-slate-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white text-xs font-semibold uppercase tracking-widest mb-5">
              Quick Links
            </h5>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-white transition group"
                  >
                    <ChevronRight size={13} className="text-slate-600 group-hover:text-blue-400 transition" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white text-xs font-semibold uppercase tracking-widest mb-5">
              Contact Us
            </h5>
            <ul className="space-y-3.5">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-start gap-2.5">
                    <Icon size={14} className="text-slate-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-slate-500">{item.text}</span>
                  </li>
                );
              })}
              <li className="flex items-start gap-2.5">
                <AtSign size={14} className="text-slate-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-500">@_maa_karma</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-600">
          <span>© 2026 Maa Karma Boys Hostel, Bhopal (M.P.). All rights reserved.</span>
          <span className="flex items-center gap-1 text-slate-600">
            Built for students of Bhopal
          </span>
        </div>
      </div>
    </footer>
  );
}
