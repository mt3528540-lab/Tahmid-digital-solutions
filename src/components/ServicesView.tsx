import React, { useState, useEffect } from "react";
import { Megaphone, Code, Palette, Video, Check, ArrowRight, MessageCircle, AlertCircle, Sparkles, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INITIAL_SERVICES } from "../data";
import { Service, ServicePackage } from "../types";

interface ServicesViewProps {
  activeServiceSlug?: string;
  onSelectService: (slug: string) => void;
  onOpenBooking: () => void;
}

export default function ServicesView({ activeServiceSlug, onSelectService, onOpenBooking }: ServicesViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    // Reset FAQ accordion state when switching services
    setActiveFaq(null);
  }, [activeServiceSlug]);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Megaphone":
        return <Megaphone className="w-8 h-8" />;
      case "Code":
        return <Code className="w-8 h-8" />;
      case "Palette":
        return <Palette className="w-8 h-8" />;
      case "Video":
        return <Video className="w-8 h-8" />;
      default:
        return <Code className="w-8 h-8" />;
    }
  };

  // If no service slug is selected, render the MASTER index page
  if (!activeServiceSlug) {
    return (
      <div className="bg-white py-16 sm:py-24 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">TDS CORE COMPETENCIES</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Premium Solutions Tailored for Global Success
            </h1>
            <p className="text-sm text-slate-600">
              We focus on building long-term relationships through quality work, professional communication, and excellent customer support. Select a core service to view detailed benefits, processes, and pricing.
            </p>
          </div>

          {/* Grid list of services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            {INITIAL_SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.id}
                onClick={() => onSelectService(srv.slug)}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, type: "spring", stiffness: 100, damping: 15 }}
                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.08)" }}
                className="group p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-slate-900 hover:border-slate-900 hover:text-white cursor-pointer transition-colors duration-300 flex flex-col justify-between gap-6"
              >
                <div className="space-y-6">
                  {/* Icon Card */}
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-sm">
                    {getIconComponent(srv.icon)}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl text-slate-900 group-hover:text-white tracking-tight">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-slate-500 group-hover:text-slate-400 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:text-cyan-400 pt-4">
                  <span>View Full Service & Pricing</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Find the selected service
  const service = INITIAL_SERVICES.find((s) => s.slug === activeServiceSlug);

  if (!service) {
    return (
      <div className="py-24 text-center max-w-md mx-auto space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h3 className="text-xl font-bold text-slate-900">Service Not Found</h3>
        <p className="text-sm text-slate-500">The selected digital solution could not be located in our catalog.</p>
        <button onClick={() => onSelectService("")} className="text-blue-600 hover:underline text-sm font-semibold">
          Return to Service Overview
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white py-12 sm:py-20 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 font-mono">
          <button onClick={() => onSelectService("")} className="hover:text-blue-600">SERVICES</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 uppercase">{service.title}</span>
        </div>

        {/* Detailed Service Heading Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-md">
              {getIconComponent(service.icon)}
            </div>
            
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
              {service.title}
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              {service.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-blue-600/15 cursor-pointer transition-colors"
              >
                Discuss This Service
              </button>
              <button
                onClick={() => onSelectService("")}
                className="border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
              >
                Back to All Services
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 p-8 rounded-3xl border border-slate-100 space-y-6">
            <h3 className="font-display font-bold text-lg text-slate-900">Key Outcomes & Benefits</h3>
            <ul className="space-y-4">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <span className="bg-blue-50 text-blue-600 p-1 rounded-md shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Step-by-Step Delivery Process */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">THE BLUEPRINT</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-2">Our Execution Roadmap</h2>
            <p className="text-sm text-slate-500 mt-2">Transparent steps MD TAHMID ISLAM's team follows to guarantee clean output.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {service.process.map((step, idx) => (
              <div key={idx} className="bg-white p-6 border border-slate-100 rounded-2xl relative shadow-sm hover:border-blue-100 transition-colors">
                <span className="font-mono text-[10px] text-blue-600 font-extrabold tracking-widest uppercase block mb-3">STEP 0{idx + 1}</span>
                <h4 className="font-display font-semibold text-base text-slate-900 mb-2">{step}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">System-aligned strategy checks ensuring pixel-grade precision.</p>
              </div>
            ))}
            <div className="bg-blue-50/50 p-6 border border-dashed border-blue-200 rounded-2xl flex flex-col justify-center items-center text-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600 animate-spin" />
              <p className="text-xs font-bold text-slate-900">Ready To Launch?</p>
              <button onClick={onOpenBooking} className="text-[10px] font-mono font-extrabold text-blue-600 hover:underline uppercase tracking-wider">Start Discovery</button>
            </div>
          </div>
        </div>

        {/* Tailored Packages & Pricing Comparison */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">TDS CONTRACTS</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-2">Service Pricing Packages</h2>
            <p className="text-sm text-slate-500 mt-2">Choose the scope that aligns with your active marketing goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter */}
            <div className="border border-slate-100 bg-slate-50 rounded-3xl p-8 flex flex-col justify-between gap-8 hover:shadow-md transition-shadow">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">{service.packages.starter.name}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">Starting Tier</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold text-slate-900">{service.packages.starter.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/ flat</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-600 border-t border-slate-200/60 pt-6">
                  {service.packages.starter.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[2.5]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  <span>Delivery: {service.packages.starter.deliveryTime}</span>
                  <span>{service.packages.starter.revisions}</span>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  Select Starter Scope
                </button>
              </div>
            </div>

            {/* Professional (Featured) */}
            <div className="border-2 border-blue-600 bg-white rounded-3xl p-8 flex flex-col justify-between gap-8 shadow-xl relative scale-105">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Most Popular
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">{service.packages.professional.name}</h3>
                  <p className="text-xs text-blue-600 font-mono mt-1">Best Choice for Scale</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold text-slate-900">{service.packages.professional.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/ flat</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-600 border-t border-slate-200 pt-6">
                  {service.packages.professional.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[2.5]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  <span>Delivery: {service.packages.professional.deliveryTime}</span>
                  <span>{service.packages.professional.revisions}</span>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/10 cursor-pointer"
                >
                  Book Professional Scope
                </button>
              </div>
            </div>

            {/* Enterprise */}
            <div className="border border-slate-100 bg-slate-50 rounded-3xl p-8 flex flex-col justify-between gap-8 hover:shadow-md transition-shadow">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">{service.packages.enterprise.name}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">Full Organization Scale</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold text-slate-900">{service.packages.enterprise.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/ flat</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-600 border-t border-slate-200/60 pt-6">
                  {service.packages.enterprise.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[2.5]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  <span>Delivery: {service.packages.enterprise.deliveryTime}</span>
                  <span>{service.packages.enterprise.revisions}</span>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-3.5 rounded-xl transition-colors cursor-pointer"
                >
                  Select Enterprise Scope
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Service-Level FAQ */}
        <div className="max-w-3xl mx-auto space-y-8 pt-8">
          <div className="text-center">
            <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">SPECIFICATION FAQS</span>
            <h3 className="font-display font-bold text-2xl text-slate-900 mt-2">Service-Specific FAQs</h3>
          </div>

          <div className="space-y-4">
            {service.faq.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden shadow-sm bg-slate-50">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 font-semibold text-slate-800 flex items-center justify-between gap-4 cursor-pointer text-sm"
                  >
                    <span>{item.question}</span>
                    <span className="text-blue-600 font-bold font-mono">{isOpen ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100 bg-white">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
