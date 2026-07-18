import React, { useState } from "react";
import { Menu, X, ArrowRight, ShieldCheck, PhoneCall, Lock, LogOut, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AGENCY_INFO } from "../data";

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  onOpenBooking: () => void;
  isAdminAuthenticated: boolean;
  currentUserEmail: string | null;
  currentUserDisplayName: string | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export default function Header({ 
  currentTab, 
  setTab, 
  onOpenBooking,
  isAdminAuthenticated,
  currentUserEmail,
  currentUserDisplayName,
  onOpenLogin,
  onLogout
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id: string) => {
    setTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center shadow-md shadow-blue-500/10 border border-slate-100 group-hover:scale-105 transition-transform duration-300 shrink-0">
              <img 
                src="https://plain-apac-prod-public.komododecks.com/202607/18/W0eOMQ8O9UxiAGQa0aSg/image.png" 
                alt="TDS Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex items-baseline"
              >
                {"TAHMID".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    className="font-display font-extrabold text-xl tracking-tight text-slate-900 inline-block select-none"
                    whileHover={{ y: -3, scale: 1.15, color: "#2563eb" }}
                    transition={{ type: "spring", stiffness: 450, damping: 10 }}
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span 
                  className="font-display font-extrabold text-xl tracking-tight text-blue-600 inline-block ml-0.5"
                  animate={{ scale: [1, 1.4, 1], y: [0, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  .
                </motion.span>
              </motion.div>
              <motion.p 
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-[10px] font-mono tracking-widest text-slate-400 uppercase -mt-1 font-semibold"
              >
                Digital Solutions
              </motion.p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id || (item.id === "services" && currentTab.startsWith("service-"));
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 relative ${
                    isActive 
                      ? "text-blue-600 font-semibold" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNav"
                      className="absolute bottom-1 left-4 right-4 h-[2px] bg-blue-600 rounded-full" 
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA & Admin Trigger */}
          <div className="hidden md:flex items-center gap-3">
            {/* Login / Logout option */}
            {currentUserEmail ? (
              <div className="flex items-center gap-2">
                <div className="text-right flex flex-col">
                  <span className="text-[10px] font-extrabold text-slate-800 leading-tight">
                    {currentUserEmail === "mt3528540@gmail.com" ? "MD TAHMID ISLAM" : (currentUserDisplayName || "Partner Account")}
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono tracking-wider uppercase font-bold">
                    {currentUserEmail === "mt3528540@gmail.com" ? "🛡️ Admin" : "👥 Partner"}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="px-3 py-1.5 rounded-xl border border-rose-100 bg-rose-50/40 hover:bg-rose-50 hover:border-rose-200 text-rose-600 hover:text-rose-700 transition-all duration-200 flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                  title="Logout Session"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-all duration-200 flex items-center gap-1.5 text-xs font-bold cursor-pointer shadow-sm"
                title="Login to Account"
              >
                <Lock className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                <span>Login / Sign Up</span>
              </button>
            )}

            {/* Admin Panel option - STRICTLY for mt3528540@gmail.com */}
            {currentUserEmail === "mt3528540@gmail.com" && (
              <button
                onClick={() => handleNavClick("admin")}
                className={`px-3.5 py-1.5 rounded-xl border transition-all duration-200 flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                  currentTab === "admin"
                    ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "bg-blue-50/40 border-blue-100 text-blue-600 hover:bg-blue-50"
                }`}
                title="Admin Control Panel"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            {currentUserEmail === "mt3528540@gmail.com" && (
              <button
                onClick={() => handleNavClick("admin")}
                className={`p-2 rounded-lg ${
                  currentTab === "admin" ? "bg-blue-50 text-blue-600" : "text-slate-400"
                }`}
                title="Admin Panel"
              >
                <LayoutDashboard className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white shadow-xl animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id || (item.id === "services" && currentTab.startsWith("service-"));
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-bold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            {/* Login & Admin options in mobile drawer */}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2">
              {currentUserEmail ? (
                <div className="px-4 py-2 bg-slate-50 rounded-xl space-y-1">
                  <p className="text-[10px] font-mono uppercase font-bold text-slate-400">Logged In As</p>
                  <p className="text-xs font-bold text-slate-800">
                    {currentUserEmail === "mt3528540@gmail.com" ? "MD TAHMID ISLAM" : (currentUserDisplayName || "Partner Account")}
                  </p>
                  <p className="text-[9px] text-blue-600 font-bold">
                    {currentUserEmail === "mt3528540@gmail.com" ? "🛡️ System Administrator" : "👥 Partner Account"}
                  </p>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="mt-2 w-full text-center px-3 py-2 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout Session</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onOpenLogin();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-blue-500" />
                  <span>Login / Sign Up</span>
                </button>
              )}

              {currentUserEmail === "mt3528540@gmail.com" && (
                <button
                  onClick={() => {
                    handleNavClick("admin");
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer ${
                    currentTab === "admin"
                      ? "bg-blue-50 text-blue-600 font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-blue-600" />
                  <span>Admin Panel</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
