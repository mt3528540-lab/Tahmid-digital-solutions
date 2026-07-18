import React, { useState } from "react";
import { ArrowRight, MessageCircle, BarChart3, Users, Star, ArrowUpRight, CheckCircle, ShieldCheck, Mail, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AGENCY_INFO, GENERAL_FAQS } from "../data";

interface HeroProps {
  setTab: (tab: string) => void;
  onOpenBooking: () => void;
  onSubscribe: (email: string) => void;
}

export default function Hero({ setTab, onOpenBooking, onSubscribe }: HeroProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      onSubscribe(newsletterEmail);
      setSubscribeSuccess(true);
      setNewsletterEmail("");
      setTimeout(() => setSubscribeSuccess(false), 5000);
    }
  };

  const stats = [
    { value: "150+", label: "Completed Projects", description: "Delivered globally" },
    { value: "98%", label: "Client Retention", description: "Long-term relationships" },
    { value: "5+ Years", label: "Industry Experience", description: "MD TAHMID ISLAM leading" },
    { value: "3.5x", label: "Average ROAS Growth", description: "For marketing partners" },
  ];

  const trustedBrands = [
    "Sienna Cosmetics", "Horizon Logistics", "Deshi Foods Ltd", "Organix Tea Labs", "Horizon UK Ltd", "TechVibe Media"
  ];

  const steps = [
    {
      num: "01",
      title: "Discovery & Audit",
      description: "We deep-dive into your current market footprint, competitor funnels, and technical performance metrics to locate scaling gaps."
    },
    {
      num: "02",
      title: "Conversion Blueprint",
      description: "MD TAHMID ISLAM develops a custom marketing and architecture plan designed specifically for your target CPA and ROI."
    },
    {
      num: "03",
      title: "Elite Production",
      description: "Our developers and video/graphics design departments engineer responsive interfaces, high-retention clips, and premium brand designs."
    },
    {
      num: "04",
      title: "Optimized Scale",
      description: "Continuous A/B testing, speed optimizations, and database check-ups ensure your campaigns maintain highest conversion rates."
    }
  ];

  const whyChooseUs = [
    {
      title: "Direct Founder Oversight",
      description: "Unlike giant bloated agencies where projects get handed down, MD TAHMID ISLAM leads core architectures and strategy audits."
    },
    {
      title: "Bangladeshi Efficiency, Global Standards",
      description: "Enjoy premier international outcomes priced intelligently, leveraging our high-performance Gazipur development house."
    },
    {
      title: "Absolute Technical Mastery",
      description: "We don't buy generic theme files. We engineer light-weight React apps and secure WordPress environments for massive Google rankings."
    },
    {
      title: "Zero Vanity Metrics",
      description: "We report on hard numbers: actual leads generated, ad spend ROAS, search visibility indexes, and completed sales conversions."
    }
  ];

  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 15 }
    }
  };

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Soft Background Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 -z-10 animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-100 rounded-full blur-3xl opacity-30 -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div 
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-8"
          >
            <motion.div 
              variants={heroItemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bangladeshi agency of global caliber</span>
            </motion.div>

            <motion.h1 
              variants={heroItemVariants}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight"
            >
              <span className="block overflow-hidden pb-1 py-1">
                {"Transforming Clicks into Clients.".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    className="inline-block mr-[0.25em]"
                    initial={{ y: "80%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.2 + i * 0.08,
                      ease: [0.215, 0.610, 0.355, 1.000]
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <motion.span 
                initial={{ backgroundPosition: "0% 50%" }}
                animate={{ backgroundPosition: ["0% 50%", "120% 50%", "0% 50%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundSize: "200% auto" }}
                className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 block mt-1"
              >
                Digital Scale Made Simple.
              </motion.span>
            </motion.h1>

            <motion.p 
              variants={heroItemVariants}
              className="text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              Tahmid Digital Solutions (TDS) builds premium web applications, high-converting Meta & Google ad funnels, iconic brand systems, and high-retention video content for ambitious brands globally.
            </motion.p>

            {/* Action buttons */}
            <motion.div 
              variants={heroItemVariants}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href={`https://wa.me/${AGENCY_INFO.whatsapp.replace("+", "")}`}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 font-semibold text-base px-8 py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 fill-emerald-700/10" />
                <span>WhatsApp Live Chat</span>
              </a>
            </motion.div>

            {/* Micro proof */}
            <motion.div 
              variants={heroItemVariants}
              className="flex items-center gap-4 pt-4 border-t border-slate-100"
            >
              <div className="flex -space-x-2">
                <img className="w-9 h-9 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=40&q=80" alt="Client" />
                <img className="w-9 h-9 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=40&q=80" alt="Client" />
                <img className="w-9 h-9 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=40&q=80" alt="Client" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                  <span className="text-slate-800 font-bold text-sm ml-1">5.0 / 5.0</span>
                </div>
                <p className="text-xs text-slate-500 font-medium">Trusted by founders globally</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative mt-8 lg:mt-0"
          >
            <div className="relative p-[3px] rounded-3xl overflow-hidden bg-slate-900/5 shadow-2xl aspect-video w-full group">
              {/* Rotating glowing border stroke */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#2563eb,#06b6d4,#4f46e5,#3b82f6,#2563eb)] animate-[spin_4s_linear_infinite]" />
              
              <div className="relative w-full h-full rounded-[21px] bg-slate-100 overflow-hidden">
                <img 
                  src="https://plain-apac-prod-public.komododecks.com/202607/18/h9ZnRPy74noxtpTgubQF/image.png" 
                  alt="MD TAHMID ISLAM Digital Office Team" 
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              
              {/* Floating Element 1: Bobbing Animation for Conversion Boost */}
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-auto sm:right-4 sm:w-72 bg-slate-900/90 backdrop-blur-md py-2 px-3.5 rounded-xl border border-slate-800 text-white flex items-center justify-between gap-3 shadow-xl"
              >
                <div>
                  <p className="text-[8px] sm:text-[9px] font-mono tracking-widest text-blue-400 uppercase font-bold">TDS Conversion Engine</p>
                  <p className="text-xs sm:text-sm font-display font-semibold mt-0.5">Scale Your Campaigns Safely</p>
                </div>
                <div className="bg-blue-600 p-1.5 sm:p-2 rounded-lg text-white shrink-0">
                  <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </motion.div>
            </div>
          </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted Brands Panel */}
      <section className="bg-slate-50 border-y border-slate-100 py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6"
          >
            Empowering Dynamic Organizations Globally
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
          >
            {trustedBrands.map((brand, i) => (
              <motion.span 
                key={i} 
                whileHover={{ scale: 1.05, color: "#1e40af" }}
                className="font-display font-bold text-lg text-slate-400 cursor-default transition-colors duration-200"
              >
                {brand}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Statistics Section with Scroll triggered Counters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
              className="text-center p-6 bg-white border border-slate-100 rounded-2xl transition-all shadow-sm"
            >
              <p className="font-display font-extrabold text-4xl md:text-5xl text-blue-600 tracking-tight">{stat.value}</p>
              <h3 className="font-semibold text-slate-800 mt-2 text-base">{stat.label}</h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-widest text-blue-400 uppercase font-semibold">TDS METHODOLOGY</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-3">
              How We Engineer Your Scaling System
            </h2>
            <p className="text-sm text-slate-400 mt-4 leading-relaxed">
              We reject guess-work. Every project handles structured quality protocols to secure reliable growth, backed by founder MD TAHMID ISLAM's direction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, borderColor: "#2563eb" }}
                className="bg-slate-950 p-8 rounded-2xl border border-slate-800 transition-all duration-300 relative group"
              >
                <span className="font-display font-black text-5xl text-slate-800 group-hover:text-blue-500/10 transition-colors absolute top-4 right-6">
                  {step.num}
                </span>
                <h3 className="font-display font-semibold text-lg text-white mt-4 relative z-10">{step.title}</h3>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed relative z-10">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">THE TDS ADVANTAGE</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              We design digital environments that pay for themselves.
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              Most digital agencies want to talk about clicks and design medals. We prioritize conversion numbers, clean engineering parameters, and lifetime relationship loops.
            </p>
            
            <div className="pt-4">
              <button 
                onClick={() => setTab("about")}
                className="inline-flex items-center gap-2 font-semibold text-sm text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
              >
                <span>Read Our Corporate Journey</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, boxShadow: "0 12px 30px -5px rgba(37,99,235,0.08)" }}
                className="p-6 bg-white border border-slate-200/80 shadow-sm hover:border-blue-600 rounded-2xl transition-all cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-base text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section with Height AnimatePresence */}
      <section className="bg-slate-50 border-t border-slate-100 py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">FAQ CENTRE</span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900 tracking-tight mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {GENERAL_FAQS.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white border border-slate-200/60 rounded-xl overflow-hidden shadow-sm transition-colors"
                >
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 font-semibold text-slate-800 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base">{faq.question}</span>
                    <motion.span 
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className="text-blue-600 font-mono text-lg font-bold shrink-0 block"
                    >
                      {isOpen ? "−" : "+"}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-slate-500 border-t border-slate-100 pt-3 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Panel */}
      <section className="bg-slate-900 py-16 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-semibold">TDS DIGEST</span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
            Get High-Converting Optimization Tips Directly In Your Inbox
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            No spam. Strictly technical strategies, conversion secrets, and digital analysis published by founder MD TAHMID ISLAM.
          </p>

          <form onSubmit={handleSubscribeSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm px-4 py-3 rounded-xl focus:outline-none"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0"
            >
              <span>Subscribe</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          {subscribeSuccess && (
            <motion.p 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-emerald-400 font-semibold flex items-center justify-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Subscription successful! Welcome to the TDS circle.</span>
            </motion.p>
          )}
        </div>
      </section>
    </div>
  );
}
