import React, { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2, Star, Sparkles, Clock } from "lucide-react";
import { motion } from "motion/react";
import { AGENCY_INFO } from "../data";
import { ContactMessage } from "../types";

interface ContactViewProps {
  onSubmitMessage: (msg: ContactMessage) => void;
}

export default function ContactView({ onSubmitMessage }: ContactViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Consultation Inquiry");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      const newMessage: ContactMessage = {
        id: "msg-" + Date.now(),
        name,
        email,
        phone: phone || "Not Provided",
        subject,
        message,
        status: "unread",
        createdAt: new Date().toISOString()
      };
      onSubmitMessage(newMessage);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page title heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">GET IN TOUCH</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Let's Engineer Your Scaling Campaign
          </h1>
          <p className="text-sm text-slate-600">
            Have questions about pricing, timeline capabilities, or ad funnels optimization? Reach out to founder MD TAHMID ISLAM's team directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct info nodes */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
              
              <h3 className="font-display font-bold text-xl">Direct Communications</h3>
              <p className="text-xs text-slate-400">Prefer direct channels? Click below to reach TDS office instantly.</p>

              <div className="space-y-4 pt-2">
                <motion.a
                  href={`https://wa.me/${AGENCY_INFO.whatsapp.replace("+", "")}`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center gap-4 bg-emerald-950/40 border border-emerald-900 p-4 rounded-2xl hover:bg-emerald-900/40 transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow">
                    <MessageSquare className="w-5 h-5 fill-white/10" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold block">WhatsApp Chat</span>
                    <span className="text-sm font-semibold text-white group-hover:underline">{AGENCY_INFO.whatsapp}</span>
                  </div>
                </motion.a>

                <motion.a
                  href={`mailto:${AGENCY_INFO.email}`}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center gap-4 bg-slate-800/40 border border-slate-800 p-4 rounded-2xl hover:bg-slate-800/80 transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-blue-400 font-bold block">Email Inbox</span>
                    <span className="text-sm font-semibold text-white group-hover:underline truncate max-w-[200px] sm:max-w-none block">{AGENCY_INFO.email}</span>
                  </div>
                </motion.a>

                <motion.a
                  href={`tel:${AGENCY_INFO.phone}`}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="flex items-center gap-4 bg-slate-800/40 border border-slate-800 p-4 rounded-2xl hover:bg-slate-800/80 transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-600 flex items-center justify-center text-white shrink-0 shadow">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400 font-bold block">Office Hotline</span>
                    <span className="text-sm font-semibold text-white group-hover:underline">{AGENCY_INFO.phone}</span>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Address */}
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-display font-semibold text-slate-900 text-sm">Physical Headquarters</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {AGENCY_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Time coordinates */}
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl space-y-3 flex items-center gap-4">
              <Clock className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <h4 className="font-display font-semibold text-slate-900 text-sm">Active Office Hours</h4>
                <p className="text-xs text-slate-500">Sat – Thu: 09:00 AM – 06:00 PM (GMT+6)</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Beautiful Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-10 space-y-6"
          >
            <h3 className="font-display font-bold text-xl text-slate-900">Secure Consultation Form</h3>
            <p className="text-xs text-slate-500">Submit your parameters below. Our director, MD TAHMID ISLAM, typically evaluates and replies within 12 hours.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-white border border-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                    className="w-full bg-white border border-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Phone Number / WhatsApp</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +88017..."
                    className="w-full bg-white border border-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase font-bold text-slate-500">I am interested in...</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Digital Marketing">Digital Marketing & Ads Scale</option>
                    <option value="Website Design & Development">Website Design & Development</option>
                    <option value="Graphics Design">Corporate Graphics & Branding</option>
                    <option value="Video Editing">YouTube / Short Video Editing</option>
                    <option value="Consultation Inquiry">Book Free General Audit</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Describe your project context *</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Tell us about your target audiences, active website links, and expected outcomes..."
                  className="w-full bg-white border border-slate-200 text-sm p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-4 rounded-xl shadow-lg shadow-blue-600/10 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Submit Secure Request</span>
                <Send className="w-4 h-4" />
              </motion.button>

              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start gap-3 text-emerald-800 text-xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold">Inquiry Transmitted Successfully!</p>
                    <p className="mt-0.5 text-emerald-600 font-medium">Thank you. MD TAHMID ISLAM will evaluate your parameters shortly.</p>
                  </div>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Embedded Vector Map Mockup (Realism Map placeholder) */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>HQ Location coordinates on Map</span>
          </div>
          <div className="aspect-[21/9] w-full bg-slate-100 border border-slate-200 rounded-3xl overflow-hidden relative shadow-inner">
            {/* Custom stylized map layout */}
            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-center p-8 text-white space-y-4">
              <div className="w-12 h-12 bg-blue-600/30 rounded-full flex items-center justify-center border border-blue-500 animate-ping absolute" />
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg relative z-10">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1 relative z-10">
                <h4 className="font-display font-bold text-lg">Gazipur, Dhaka, Bangladesh</h4>
                <p className="text-xs text-slate-400 font-mono tracking-wide">{AGENCY_INFO.address}</p>
              </div>
              <p className="text-[10px] font-mono text-cyan-400 border border-cyan-950 bg-cyan-950/40 px-3 py-1.5 rounded-lg relative z-10">
                Lat: 23.9999° N, Lon: 90.4203° E | Google Maps API Guard Active
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
