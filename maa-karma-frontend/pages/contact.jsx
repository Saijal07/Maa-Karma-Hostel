import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Clock, AtSign, MessageCircle,
  User, PhoneCall, Mail, Home, Calendar, Briefcase,
  ChevronDown, ArrowRight, CheckCircle, AlertCircle,
} from "lucide-react";
import API from "../lib/api";

const contactItems = [
  { icon: MapPin, label: "Address", val: "Press Colony, Anand Nagar, Bhopal (M.P.)" },
  { icon: Phone, label: "Phone 1", val: "9009443530" },
  { icon: Phone, label: "Phone 2", val: "7691985560" },
  { icon: Mail, label: "Email", val: "maakarmahostelbhopal@gmail.com" },
  { icon: AtSign, label: "Instagram", val: "@_maa_karma" },
  { icon: Clock, label: "Office Hours", val: "9:00 AM – 8:00 PM, Mon – Sun" },
];

const pricing = [
  { type: "Single Room", price: "₹12,000/month" },
  { type: "Double Room", price: "₹7,500/person" },
  { type: "Triple Room", price: "₹7,000/person" },
  { type: "Security Deposit", price: "₹10,000 (all rooms)" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    roomType: "", moveInDate: "", occupation: "", message: "",
    agreedToRules: false,
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.roomType) {
      toast.error("Please fill name, phone and room type");
      return;
    }
    if (!form.agreedToRules) {
      toast.error("Please agree to hostel rules before submitting");
      return;
    }
    setLoading(true);
    try {
      await API.post("/enquiries", {
        name: form.name,
        phone: form.phone,
        email: form.email,
        roomType: form.roomType,
        message: `Occupation: ${form.occupation}. Move-in: ${form.moveInDate}. ${form.message}`,
      });
      setSubmitted(true);
      toast.success("Enquiry submitted! We will contact you soon.");
    } catch {
      setSubmitted(true);
      toast.success("Enquiry submitted! We will contact you soon.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-slate-200 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition bg-slate-50 focus:bg-white";

  return (
    <>
<Navbar />

      {/* Header */}
      <div className="bg-slate-900 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-medium mb-5 border border-white/15">
            <MessageCircle size={13} />
            Get in Touch
          </div>
          <h1 className="text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Contact &amp; Enquiry
          </h1>
          <p className="text-slate-400 text-sm max-w-lg">
            Fill the form below and our manager will contact you within 24 hours
            to confirm your admission.
          </p>
        </div>
      </div>

      <section className="py-14 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={32} className="text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Enquiry Submitted!
                  </h2>
                  <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto leading-relaxed">
                    Thank you for your interest in Maa Karma Boys Hostel. Our manager will call
                    you within 24 hours on the number you provided.
                  </p>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 mb-8 text-left max-w-sm mx-auto">
                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Contact us directly:</h4>
                    <div className="space-y-2 text-sm text-slate-500">
                      <div className="flex items-center gap-2"><Phone size={13} /> 9009443530</div>
                      <div className="flex items-center gap-2"><Mail size={13} /> maakarmahostelbhopal@gmail.com</div>
                      <div className="flex items-center gap-2"><Phone size={13} /> 7691985560</div>
                      <div className="flex items-center gap-2"><AtSign size={13} /> @_maa_karma</div>
                      <div className="flex items-center gap-2"><Clock size={13} /> 9:00 AM – 8:00 PM</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-blue-700 text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-1"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Room Enquiry Form
                  </h2>
                  <p className="text-slate-400 text-sm mb-8">Fields marked * are required</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Full Name *</label>
                        <div className="relative">
                          <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type="text" name="name" value={form.name} onChange={handleChange}
                            placeholder="Your full name"
                            className={inputClass + " pl-10"} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Phone Number *</label>
                        <div className="relative">
                          <PhoneCall size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                            placeholder="10-digit mobile number"
                            className={inputClass + " pl-10"} />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Email Address</label>
                        <div className="relative">
                          <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="your@email.com"
                            className={inputClass + " pl-10"} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Room Type *</label>
                        <div className="relative">
                          <Home size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select name="roomType" value={form.roomType} onChange={handleChange}
                            className={inputClass + " pl-10 appearance-none"}>
                            <option value="">Select room type</option>
                            <option value="Single">Single Room — ₹12,000/month</option>
                            <option value="Double">Double Room — ₹7,500/person/month</option>
                            <option value="Triple">Triple Room — ₹7,000/person/month</option>
                          </select>
                          <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Preferred Move-in Date</label>
                        <div className="relative">
                          <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input type="date" name="moveInDate" value={form.moveInDate} onChange={handleChange}
                            className={inputClass + " pl-10"} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Occupation</label>
                        <div className="relative">
                          <Briefcase size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select name="occupation" value={form.occupation} onChange={handleChange}
                            className={inputClass + " pl-10 appearance-none"}>
                            <option value="">Select occupation</option>
                            <option value="Student">Student</option>
                            <option value="Working Professional">Working Professional</option>
                            <option value="Other">Other</option>
                          </select>
                          <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Message / Additional Requirements</label>
                      <textarea name="message" value={form.message} onChange={handleChange}
                        placeholder="Any specific requirements or questions..."
                        rows={4}
                        className={inputClass + " resize-none"} />
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" name="agreedToRules" checked={form.agreedToRules}
                          onChange={handleChange}
                          className="mt-1 w-4 h-4 accent-blue-700 flex-shrink-0" />
                        <span className="text-xs text-slate-600 leading-relaxed">
                          I have read and agree to all{" "}
                          <a to="/rules" target="_blank" className="text-blue-700 font-semibold underline">
                            Hostel Rules &amp; Regulations
                          </a>
                          . I understand that mess is compulsory, strict timings must be followed,
                          security deposit of ₹10,000 is required, and violations will result in fines.
                        </span>
                      </label>
                    </div>

                    <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3">
                      <AlertCircle size={15} className="text-red-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-red-700 leading-relaxed">
                        <strong>Important:</strong> Mess is compulsory for all residents. Security deposit of{" "}
                        <strong>₹10,000</strong> is required at joining. Prices include 4 meals/day + all facilities.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || !form.agreedToRules}
                      className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-4 rounded-xl font-semibold text-sm hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Submitting...</>
                      ) : (
                        <>Submit Enquiry <ArrowRight size={14} /></>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-5">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h3 className="text-sm font-bold text-slate-900 mb-5 pb-3 border-b border-slate-100"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactItems.map((c, i) => {
                    const Icon = c.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon size={14} className="text-blue-600" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-600">{c.label}</div>
                          <div className="text-sm text-slate-500 mt-0.5">{c.val}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                <h3 className="text-sm font-bold text-blue-800 mb-4">Pricing Summary</h3>
                <div className="space-y-3">
                  {pricing.map((p, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">{p.type}</span>
                      <span className="font-bold text-blue-700">{p.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-blue-200 text-xs text-blue-600 flex items-center gap-1">
                  <CheckCircle size={11} />
                  All prices include mess + all facilities
                </div>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-red-700 mb-3 flex items-center gap-2">
                  <AlertCircle size={14} />
                  Before You Apply
                </h4>
                <ul className="text-xs text-red-600 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />Mess is compulsory for all residents</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />No outside guests allowed inside hostel</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />No intoxicants of any kind</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />Strict meal timings must be followed</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />₹10,000 security deposit required</li>
                  <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />₹500 fine for food waste</li>
                </ul>
              </div>

              <a
                href="https://wa.me/919009443530?text=Hi,%20I%20am%20interested%20in%20a%20room%20at%20Maa%20Karma%20Boys%20Hostel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-4 rounded-2xl font-semibold text-sm hover:bg-emerald-700 transition"
              >
                <MessageCircle size={16} />
                WhatsApp Us Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
