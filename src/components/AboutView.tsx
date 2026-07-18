import React from "react";
import { Compass, Eye, Award, Users, GraduationCap, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { AGENCY_INFO } from "../data";

export default function AboutView() {
  // Stagger variants for the values grid
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Intro Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">ABOUT THE COMPANY</span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight mt-3">
            Bespoke Digital Performance, Rooted in Integrity.
          </h1>
          <p className="text-lg text-slate-600 mt-6 leading-relaxed">
            Tahmid Digital Solutions is an award-winning digital agency in Gazipur, Dhaka, Bangladesh. We provide professional search engine optimization, web development, corporate branding, and high-retention video systems for startups and enterprises worldwide.
          </p>
        </motion.div>

        {/* Agency Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              The Journey of Tahmid Digital Solutions
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {AGENCY_INFO.story}
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              From our fully responsive Gazipur engineering node, we analyze global algorithm changes, track conversion funnels in the US and UK, and assemble visual frameworks that turn silent web visits into highly valuable leads and consistent sales operations.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative p-[3px] rounded-2xl overflow-hidden bg-slate-900/5 shadow-xl aspect-video w-full group">
              {/* Rotating glowing border stroke */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#2563eb,#06b6d4,#4f46e5,#3b82f6,#2563eb)] animate-[spin_4s_linear_infinite]" />
              
              <div className="relative w-full h-full rounded-[13px] bg-slate-100 overflow-hidden">
                <img 
                  src="https://plain-apac-prod-public.komododecks.com/202607/18/C95pTwXgkMQ0Mz2KI8ch/image.png" 
                  alt="MD TAHMID ISLAM Office Operations" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-600/5 mix-blend-multiply" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Founder & Director Message Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-slate-900 rounded-3xl text-white p-8 sm:p-12 relative overflow-hidden shadow-xl"
        >
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Founder Avatar */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
              <div className="w-32 h-32 rounded-2xl bg-slate-800 border-2 border-blue-500 overflow-hidden relative shadow-lg">
                <img 
                  src="https://plain-apac-prod-public.komododecks.com/202607/18/kHE3WSMppcOsEJ3DcVTD/image.jpg" 
                  alt={AGENCY_INFO.founder} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">{AGENCY_INFO.founder}</h3>
                <p className="text-xs text-blue-400 font-mono tracking-widest uppercase">{AGENCY_INFO.role}</p>
              </div>
            </div>

            {/* Founder Message */}
            <div className="lg:col-span-8 space-y-4">
              <p className="text-blue-400 font-mono text-xs uppercase tracking-widest font-semibold">MESSAGE FROM THE FOUNDER</p>
              <h4 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                "Our relationship doesn't end with a completed sitemap or ad report; it begins there."
              </h4>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                As the Director of Tahmid Digital Solutions, my objective has always been straightforward: to deliver absolute visual craftsmanship and technical performance that represents real-world business value. We reject high-level corporate jargon. Every line of code we compile, every ad audience hook we formulate, and every logo vector we export is rigorously designed to grow your business presence and deliver a verifiable return on your effort. Let's scale your operations today.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -4, border: "1px solid rgba(59, 130, 246, 0.2)" }}
            className="p-8 sm:p-10 bg-slate-50 rounded-2xl border border-slate-100 space-y-4 hover:bg-slate-50/50 hover:shadow-md transition-all cursor-default"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900">Our Mission</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {AGENCY_INFO.mission}
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -4, border: "1px solid rgba(6, 182, 212, 0.2)" }}
            className="p-8 sm:p-10 bg-slate-50 rounded-2xl border border-slate-100 space-y-4 hover:bg-slate-50/50 hover:shadow-md transition-all cursor-default"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900">Our Vision</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {AGENCY_INFO.vision}
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">TDS PILLARS</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-2">Our Core Values</h2>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {AGENCY_INFO.values.map((val, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                whileHover={{ y: -6, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)", borderColor: "#bfdbfe" }}
                className="p-6 bg-white border border-slate-100 rounded-xl transition-all flex flex-col gap-3 cursor-default"
              >
                <span className="font-mono text-xs text-blue-500 font-bold">0{idx + 1}.</span>
                <h4 className="font-display font-bold text-base text-slate-900">{val.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
