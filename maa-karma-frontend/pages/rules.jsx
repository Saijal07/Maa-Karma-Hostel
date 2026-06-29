import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldAlert, AlertTriangle, Info, DollarSign,
  Globe, CheckCircle, UtensilsCrossed,
} from "lucide-react";

const rulesEn = [
  { num: 1, title: "No Intoxicants — Strictly Prohibited", desc: "Consumption of tobacco, alcohol, and any intoxicating substances inside the hostel and its surroundings is strictly prohibited. Strong action will be taken against violators.", severity: "strict" },
  { num: 2, title: "Late Entry — Fine Applicable", desc: "Coming late to the hostel will result in a fine. All students must return before the designated time. No exceptions will be made.", severity: "fine" },
  { num: 3, title: "No Celebrations or Gatherings", desc: "Celebrating birthdays or any other events inside the hostel premises is strictly prohibited. No gatherings or parties allowed.", severity: "strict" },
  { num: 4, title: "Switch Off Before Leaving Room", desc: "Before leaving the room, students must switch off all electrical appliances, fans and lights. Wastage of electricity is not permitted.", severity: "warning" },
  { num: 5, title: "Food Waste Fine — ₹500", desc: "Food is served only in the dining hall at fixed times. Taking more food than you can eat is not allowed. Wasting food or water will result in a fine of ₹500.", severity: "fine" },
  { num: 6, title: "Follow Management Rules at All Times", desc: "During their stay, all students will be governed by the rules set by hostel management. Rules may be updated and students must comply.", severity: "normal" },
  { num: 7, title: "No Outside Guests Allowed", desc: "No outside guests, visitors or friends are allowed inside the hostel premises at any time. Violators will face strict disciplinary action.", severity: "strict" },
  { num: 8, title: "No Entry into Other Students' Rooms", desc: "Students must not enter another student's room without their explicit permission. Privacy of all residents must be respected.", severity: "strict" },
  { num: 9, title: "Balcony Fan Rules — Fine Applicable", desc: "Using balcony fans without permission is strictly prohibited. Only hostel owner and authorized workers are permitted to use balcony fans.", severity: "fine" },
  { num: 10, title: "No Outsider Found in Your Room", desc: "If any outside person is found in your room, strict action will be taken against both you and that person. This is a serious violation.", severity: "strict" },
  { num: 11, title: "No Group Activities in Room", desc: "Organizing any type of group activity, meetings or gatherings inside individual rooms is not permitted under any circumstances.", severity: "warning" },
  { num: 12, title: "Only Registered Hostel Students Allowed", desc: "Only students who are officially registered with the hostel are allowed inside the premises. Unauthorized persons are not permitted.", severity: "normal" },
];

const rulesHi = [
  { num: 1, title: "नशीली पदार्थ — सख्त मना", desc: "छात्रावास परिसर में और उसके आसपास धूम्रपान, शराब और नशीले पदार्थों का सेवन सख्त वर्जित है।", severity: "strict" },
  { num: 2, title: "देर से आने पर जुर्माना", desc: "देर से आने पर जुर्माना लगेगा। सभी छात्रों को निर्धारित समय से पहले वापस आना होगा। कोई अपवाद नहीं होगा।", severity: "fine" },
  { num: 3, title: "जन्मदिन/उत्सव मनाना सख्त मना", desc: "छात्रावास में जन्मदिन/अन्य उत्सव मनाना सख्त वर्जित है। कोई भी पार्टी या समारोह की अनुमति नहीं है।", severity: "strict" },
  { num: 4, title: "कमरा छोड़ते समय बिजली बंद करें", desc: "छात्रों को अपने कमरे छोड़ने से पहले सभी बिजली के उपकरणों, पंखे और रोशनी को बंद कर देना चाहिए।", severity: "warning" },
  { num: 5, title: "भोजन बर्बाद करने पर ₹500 जुर्माना", desc: "निर्धारित समय के दौरान केवल हॉल में भोजन परोसा जाएगा। बड़ी मात्रा में भोजन और पानी बर्बाद करने के लिए 500 रुपये का जुर्माना।", severity: "fine" },
  { num: 6, title: "प्रबंधन के नियमों का पालन करें", desc: "छात्रावास में रहने के दौरान सभी छात्र प्रबंधन के नियमों द्वारा शासित होंगे।", severity: "normal" },
  { num: 7, title: "बाहरी अतिथि की अनुमति नहीं", desc: "छात्रावास के अंदर किसी भी बाहरी अतिथि, आगंतुक या मित्र को अनुमति नहीं दी जाएगी।", severity: "strict" },
  { num: 8, title: "दूसरे के कमरे में प्रवेश मना", desc: "विद्यार्थी बिना अनुमति के दूसरे विद्यार्थी के कमरे में प्रवेश न करें।", severity: "strict" },
  { num: 9, title: "बालकनी का पंखा उपयोग मना — जुर्माना", desc: "बालकनी में बिना अनुमति पंखा उपयोग करना मना है। केवल hostel owner और अधिकृत कर्मचारियों को ही अनुमति है।", severity: "fine" },
  { num: 10, title: "कमरे में बाहरी व्यक्ति मिला तो सख्त कार्रवाई", desc: "कोई भी बाहर का व्यक्ति अगर आपके कमरे में पाया जाता है तो आप पर और उस व्यक्ति पर शक्त कार्यवाही की जायेगी।", severity: "strict" },
  { num: 11, title: "कमरे में सामूहिक गतिविधि मना", desc: "किसी भी प्रकार की सामूहिक गतिविधियों, बैठकों का कमरों के अंदर आयोजन किसी भी परिस्थिति में अनुमति नहीं है।", severity: "warning" },
  { num: 12, title: "केवल पंजीकृत छात्र ही अनुमत हैं", desc: "केवल वही छात्र जो आधिकारिक रूप से छात्रावास में पंजीकृत हैं, परिसर के अंदर आने की अनुमति है।", severity: "normal" },
];

const severityConfig = {
  strict: {
    border: "border-l-red-500", badge: "bg-red-100 text-red-700 border-red-200",
    numBg: "bg-red-50 text-red-600", icon: ShieldAlert, label: "Strict",
    iconColor: "text-red-500",
  },
  fine: {
    border: "border-l-amber-500", badge: "bg-amber-100 text-amber-700 border-amber-200",
    numBg: "bg-amber-50 text-amber-600", icon: DollarSign, label: "Fine",
    iconColor: "text-amber-500",
  },
  warning: {
    border: "border-l-yellow-400", badge: "bg-yellow-50 text-yellow-700 border-yellow-200",
    numBg: "bg-yellow-50 text-yellow-600", icon: AlertTriangle, label: "Warning",
    iconColor: "text-yellow-500",
  },
  normal: {
    border: "border-l-blue-400", badge: "bg-blue-50 text-blue-700 border-blue-100",
    numBg: "bg-blue-50 text-blue-600", icon: Info, label: "Rule",
    iconColor: "text-blue-400",
  },
};

const messRules = [
  "Mess is compulsory for ALL residents — included in monthly rent, cannot be opted out.",
  "Strict meal timings: Breakfast 8–9:30 AM · Lunch 12–1:30 PM · Snacks 5–6 PM · Dinner 8–9:30 PM.",
  "Food waste fine: ₹500 penalty for wasting food or water. Take only what you can eat.",
  "No outside food allowed in the dining hall.",
  "Keep the dining area clean and tidy after every meal.",
];

export default function Rules() {
  const [lang, setLang] = useState("en");
  const rules = lang === "en" ? rulesEn : rulesHi;

  return (
    <>
<Navbar />

      {/* Header */}
      <div className="bg-slate-900 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-medium mb-5 border border-white/15">
            <ShieldAlert size={13} />
            Hostel Policies
          </div>
          <h1 className="text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Rules &amp; Regulations
          </h1>
          <p className="text-slate-400 text-sm max-w-lg">
            All residents must read and follow these rules. Violation will result
            in fines or strict disciplinary action.
          </p>
        </div>
      </div>

      {/* Warning banner */}
      <div className="bg-red-50 border-b border-red-100 py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-red-700 text-sm font-medium">
          <ShieldAlert size={15} className="flex-shrink-0" />
          Violation of any rule will result in immediate fine or strict action as decided by hostel management. Rules are non-negotiable.
        </div>
      </div>

      <section className="py-14 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">

          {/* Controls */}
          <div className="flex items-center mb-10 flex-wrap gap-4">
            <div className="flex gap-2">
              <button onClick={() => setLang("en")}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold border transition ${lang === "en" ? "bg-blue-700 text-white border-blue-700" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`}>
                <Globe size={13} />
                English
              </button>
              <button onClick={() => setLang("hi")}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold border transition ${lang === "hi" ? "bg-blue-700 text-white border-blue-700" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`}>
                <Globe size={13} />
                हिंदी
              </button>
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 flex-wrap mb-8">
            {Object.entries(severityConfig).map(([key, cfg]) => {
              const Icon = cfg.icon;
              return (
                <div key={key} className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${cfg.badge}`}>
                  <Icon size={11} className={cfg.iconColor} />
                  {cfg.label}
                </div>
              );
            })}
          </div>

          {/* Rules grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {rules.map((rule, i) => {
              const cfg = severityConfig[rule.severity];
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={rule.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                  className={`bg-white rounded-xl border border-slate-100 border-l-4 ${cfg.border} p-5 shadow-sm hover:shadow-md transition`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg ${cfg.numBg} flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                      {rule.num}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-semibold text-slate-800 leading-snug">
                          {rule.title}
                        </h3>
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-lg border flex-shrink-0 ${cfg.badge}`}>
                          <Icon size={10} className={cfg.iconColor} />
                          {cfg.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{rule.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mess Rules */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
            <h3 className="text-base font-bold text-amber-800 mb-4 flex items-center gap-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <UtensilsCrossed size={16} className="text-amber-600" />
              Mess Rules — Must Follow
            </h3>
            <div className="space-y-3">
              {messRules.map((rule, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-amber-900">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span className="leading-relaxed">{rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Agreement */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={24} className="text-blue-600" />
            </div>
            <h3 className="text-base font-bold text-blue-800 mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              By Joining Maa Karma Hostel
            </h3>
            <p className="text-sm text-blue-600 max-w-md mx-auto">
              All residents automatically agree to follow these rules. Any violation
              will result in fines or strict action as per hostel management decision.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
