import React from "react";
import { Mail, Phone, MapPin, Calendar, Clock, Sparkles } from "lucide-react";
import { AGENCY_INFO, INITIAL_SERVICES } from "../data";

interface FooterProps {
  setTab: (tab: string) => void;
  onOpenPolicy: (policyType: string) => void;
}

export default function Footer({ setTab, onOpenPolicy }: FooterProps) {
  const handleLinkClick = (tabId: string) => {
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      {/* Upper Footer: Branding & Info Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div 
              onClick={() => handleLinkClick("home")}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center shadow-lg shadow-blue-500/10 border border-slate-800 shrink-0">
                <img 
                  src="https://plain-apac-prod-public.komododecks.com/202607/18/W0eOMQ8O9UxiAGQa0aSg/image.png" 
                  alt="TDS Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-extrabold text-xl tracking-tight text-white">
                  TAHMID<span className="text-blue-500">.</span>
                </span>
                <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase -mt-1 font-semibold">
                  Digital Solutions
                </p>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Tahmid Digital Solutions is a premium digital agency engineering high-converting web architecture, data-driven marketing funnels, and stellar design packages for local and global enterprises.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-950 px-3 py-1.5 rounded-lg w-max">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Founded by MD TAHMID ISLAM</span>
            </div>
          </div>

          {/* Column 2: Navigation & Resources */}
          <div>
            <h4 className="font-display font-semibold text-white tracking-wide mb-6 text-sm uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About Agency" },
                { id: "portfolio", label: "Portfolio Grid" },
                { id: "pricing", label: "Service Pricing" },
                { id: "blog", label: "Blogging Platform" },
                { id: "contact", label: "Contact Us" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-white transition-colors duration-200 cursor-pointer text-slate-400 text-left hover:translate-x-1 inline-block transform"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Showcase */}
          <div>
            <h4 className="font-display font-semibold text-white tracking-wide mb-6 text-sm uppercase">
              Our Services
            </h4>
            <ul className="space-y-3 text-sm">
              {INITIAL_SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => handleLinkClick(`service-${srv.id}`)}
                    className="hover:text-white transition-colors duration-200 cursor-pointer text-slate-400 text-left hover:translate-x-1 inline-block transform"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-4 text-sm text-slate-400">
            <h4 className="font-display font-semibold text-white tracking-wide mb-2 text-sm uppercase">
              Office HQ
            </h4>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <span>{AGENCY_INFO.address}</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-500 shrink-0" />
              <a href={`mailto:${AGENCY_INFO.email}`} className="hover:text-white transition-colors">
                {AGENCY_INFO.email}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-500 shrink-0" />
              <a href={`tel:${AGENCY_INFO.phone}`} className="hover:text-white transition-colors">
                {AGENCY_INFO.phone}
              </a>
            </div>

            <div className="pt-2">
              <div className="flex items-center gap-2 text-xs bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-slate-400 font-mono">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>GMT+6 Dhaka (Bangladesh)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Footer: Legal & Copyrights */}
      <div className="border-t border-slate-900 bg-slate-950/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-medium">
          <div>
            &copy; {currentYear} <strong>Tahmid Digital Solutions</strong>. All Rights Reserved. Designed for high conversions & stellar SEO performance.
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {[
              { id: "privacy", label: "Privacy Policy" },
              { id: "terms", label: "Terms & Conditions" },
              { id: "refund", label: "Refund Policy" },
              { id: "cookie", label: "Cookie Policy" },
              { id: "sitemap", label: "Sitemap" }
            ].map((policy) => (
              <button
                key={policy.id}
                onClick={() => onOpenPolicy(policy.id)}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                {policy.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
