import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, Clock, User, X, Check, ShieldCheck, Mail, Send, 
  Sparkles, Globe, MapPin, CheckCircle, ChevronRight, Phone 
} from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import PortfolioView from "./components/PortfolioView";
import BlogView from "./components/BlogView";
import ContactView from "./components/ContactView";
import AdminDashboard from "./components/AdminDashboard";

import { 
  subscribeToBlogPosts, saveBlogPost,
  subscribeToProjects, saveProject,
  subscribeToTestimonials, saveTestimonial,
  subscribeToServices, saveService,
  subscribeToContactMessages, saveContactMessage,
  subscribeToSubscribers, saveSubscriber,
  saveRegisteredUser, subscribeToRegisteredUsers,
  deleteFirestoreDoc
} from "./firebase";

import { 
  INITIAL_SERVICES, INITIAL_PROJECTS, INITIAL_TESTIMONIALS, INITIAL_BLOG_POSTS, AGENCY_INFO 
} from "./data";
import { BlogPost, Project, Testimonial, ContactMessage, Subscriber, Service } from "./types";

export default function App() {
  // Virtual Sitemaps Routing
  const [currentTab, setTab] = useState<string>("home");
  const [activeServiceSlug, setActiveServiceSlug] = useState<string>("");

  // Shared Authentication & Identity States
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => {
    return localStorage.getItem("tds_logged_in_user_email") || null;
  });
  const [currentUserDisplayName, setCurrentUserDisplayName] = useState<string | null>(() => {
    return localStorage.getItem("tds_logged_in_user_name") || null;
  });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("tds_logged_in_user_email") === "mt3528540@gmail.com" && localStorage.getItem("tds_admin_logged_in") === "true";
  });
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Sign up toggle and name fields
  const [isSignUp, setIsSignUp] = useState(false);
  const [signUpName, setSignUpName] = useState("");

  // Seed default credentials on mount
  useEffect(() => {
    const existingUsers = localStorage.getItem("tds_registered_users");
    if (!existingUsers) {
      const defaultUsers = [
        { email: "mt3528540@gmail.com", password: "tahmid2026", name: "MD TAHMID ISLAM" },
        { email: "tahmiddigitalsolutions@gmail.com", password: "tahmid2026", name: "Tahmid Founder" }
      ];
      localStorage.setItem("tds_registered_users", JSON.stringify(defaultUsers));
    }
  }, []);

  // Storage State Arrays
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  // Overlay States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  // Login Modal Form Fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    
    let registeredUsers = [];
    try {
      const localUsers = localStorage.getItem("tds_registered_users");
      registeredUsers = localUsers ? JSON.parse(localUsers) : [];
    } catch (err) {
      registeredUsers = [];
    }

    // Safety checks for defaults
    if (!registeredUsers.some((u: any) => u.email === "mt3528540@gmail.com")) {
      registeredUsers.push({ email: "mt3528540@gmail.com", password: "tahmid2026", name: "MD TAHMID ISLAM" });
    }
    if (!registeredUsers.some((u: any) => u.email === "tahmiddigitalsolutions@gmail.com")) {
      registeredUsers.push({ email: "tahmiddigitalsolutions@gmail.com", password: "tahmid2026", name: "Tahmid Founder" });
    }
    localStorage.setItem("tds_registered_users", JSON.stringify(registeredUsers));

    if (isSignUp) {
      // SIGN UP FLOW
      if (!signUpName.trim()) {
        setLoginError("Please enter your full name.");
        return;
      }
      if (registeredUsers.some((u: any) => u.email.toLowerCase() === loginEmail.toLowerCase().trim())) {
        setLoginError("An account with this email address already exists.");
        return;
      }

      const newUser = {
        email: loginEmail.toLowerCase().trim(),
        password: loginPassword,
        name: signUpName.trim()
      };

      saveRegisteredUser(newUser);

      setLoginSuccess(true);
      const isAdmin = newUser.email === "mt3528540@gmail.com";
      setCurrentUserEmail(newUser.email);
      setCurrentUserDisplayName(newUser.name);
      setIsAdminAuthenticated(isAdmin);

      localStorage.setItem("tds_logged_in_user_email", newUser.email);
      localStorage.setItem("tds_logged_in_user_name", newUser.name);
      if (isAdmin) {
        localStorage.setItem("tds_admin_logged_in", "true");
      } else {
        localStorage.removeItem("tds_admin_logged_in");
      }

      setTimeout(() => {
        setIsLoginOpen(false);
        setLoginSuccess(false);
        setLoginEmail("");
        setLoginPassword("");
        setSignUpName("");
        setIsSignUp(false);
        if (isAdmin) {
          setTab("admin");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 1000);

    } else {
      // LOGIN FLOW
      const matchedUser = registeredUsers.find(
        (u: any) => u.email.toLowerCase() === loginEmail.toLowerCase().trim() && u.password === loginPassword
      );

      if (matchedUser) {
        setLoginSuccess(true);
        const isAdmin = matchedUser.email === "mt3528540@gmail.com";
        setCurrentUserEmail(matchedUser.email);
        setCurrentUserDisplayName(matchedUser.name);
        setIsAdminAuthenticated(isAdmin);

        localStorage.setItem("tds_logged_in_user_email", matchedUser.email);
        localStorage.setItem("tds_logged_in_user_name", matchedUser.name);
        if (isAdmin) {
          localStorage.setItem("tds_admin_logged_in", "true");
        } else {
          localStorage.removeItem("tds_admin_logged_in");
        }

        setTimeout(() => {
          setIsLoginOpen(false);
          setLoginSuccess(false);
          setLoginEmail("");
          setLoginPassword("");
          if (isAdmin) {
            setTab("admin");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }, 1000);
      } else {
        setLoginError("Invalid email or password. Please verify your credentials or register a new account.");
      }
    }
  };

  // Booking Form Fields
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingService, setBookingService] = useState("Website Design & Development");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Load & Sync from Firestore
  useEffect(() => {
    // 1. Blog Posts
    const unsubBlogs = subscribeToBlogPosts(async (fetched) => {
      if (fetched.length === 0) {
        // Seed default posts
        for (const post of INITIAL_BLOG_POSTS) {
          await saveBlogPost(post);
        }
      } else {
        setPosts(fetched);
      }
    });

    // 2. Projects
    const unsubProjects = subscribeToProjects(async (fetched) => {
      if (fetched.length === 0) {
        for (const proj of INITIAL_PROJECTS) {
          await saveProject(proj);
        }
      } else {
        setProjects(fetched);
      }
    });

    // 3. Testimonials
    const unsubTestimonials = subscribeToTestimonials(async (fetched) => {
      if (fetched.length === 0) {
        for (const test of INITIAL_TESTIMONIALS) {
          await saveTestimonial(test);
        }
      } else {
        setTestimonials(fetched);
      }
    });

    // 4. Services
    const unsubServices = subscribeToServices(async (fetched) => {
      if (fetched.length === 0) {
        for (const srv of INITIAL_SERVICES) {
          await saveService(srv);
        }
      } else {
        setServices(fetched);
      }
    });

    // 5. Contact Messages
    const unsubMessages = subscribeToContactMessages(async (fetched) => {
      if (fetched.length === 0) {
        const demoMsgs: ContactMessage[] = [
          { id: "msg-1", name: "Md. Arif Rahman", email: "arif@aura.bd", phone: "+8801812345678", subject: "Website Speed Audit", message: "Hi Tahmid, our WordPress site is loading very slowly (takes around 6s in Dhaka). Can you rebuild it in custom React as discussed in your blog post?", status: "unread", createdAt: new Date().toISOString() },
          { id: "msg-2", name: "Sarah Jenkins", email: "sarah@siennaluxe.com", phone: "+14159876543", subject: "Meta Ad Funnel Audit", message: "Hello! We are looking to scale our skincare brand's Facebook Ad budget to $5,000 daily next month and would love a strategic consultation.", status: "read", createdAt: new Date().toISOString() }
        ];
        for (const m of demoMsgs) {
          await saveContactMessage(m);
        }
      } else {
        setMessages(fetched);
      }
    });

    // 6. Subscribers
    const unsubSubscribers = subscribeToSubscribers(async (fetched) => {
      if (fetched.length === 0) {
        const demoSubs: Subscriber[] = [
          { id: "sub-1", email: "client.partner@gmail.com", status: "active", createdAt: new Date().toISOString() },
          { id: "sub-2", email: "info@horizonlogistics.com", status: "active", createdAt: new Date().toISOString() }
        ];
        for (const s of demoSubs) {
          await saveSubscriber(s);
        }
      } else {
        setSubscribers(fetched);
      }
    });

    // 7. Registered Users
    const unsubUsers = subscribeToRegisteredUsers(async (fetched) => {
      if (fetched.length === 0) {
        const defaultUsers = [
          { email: "mt3528540@gmail.com", password: "tahmid2026", name: "MD TAHMID ISLAM" },
          { email: "tahmiddigitalsolutions@gmail.com", password: "tahmid2026", name: "Tahmid Founder" }
        ];
        for (const u of defaultUsers) {
          await saveRegisteredUser(u);
        }
      }
    });

    return () => {
      unsubBlogs();
      unsubProjects();
      unsubTestimonials();
      unsubServices();
      unsubMessages();
      unsubSubscribers();
      unsubUsers();
    };
  }, []);

  // --- PERSISTENCE HANDLERS (AUTOMATIC REAL-TIME FIREBASE SYNC) ---
  const savePosts = async (newPosts: BlogPost[]) => {
    setPosts(newPosts);
    const deleted = posts.filter(p => !newPosts.some(np => np.id === p.id));
    for (const del of deleted) {
      await deleteFirestoreDoc("blogs", del.id);
    }
    const addedOrUpdated = newPosts.filter(np => {
      const existing = posts.find(p => p.id === np.id);
      return !existing || JSON.stringify(existing) !== JSON.stringify(np);
    });
    for (const item of addedOrUpdated) {
      await saveBlogPost(item);
    }
  };

  const saveProjects = async (newProj: Project[]) => {
    setProjects(newProj);
    const deleted = projects.filter(p => !newProj.some(np => np.id === p.id));
    for (const del of deleted) {
      await deleteFirestoreDoc("projects", del.id);
    }
    const addedOrUpdated = newProj.filter(np => {
      const existing = projects.find(p => p.id === np.id);
      return !existing || JSON.stringify(existing) !== JSON.stringify(np);
    });
    for (const item of addedOrUpdated) {
      await saveProject(item);
    }
  };

  const saveTestimonials = async (newTests: Testimonial[]) => {
    setTestimonials(newTests);
    const deleted = testimonials.filter(p => !newTests.some(np => np.id === p.id));
    for (const del of deleted) {
      await deleteFirestoreDoc("testimonials", del.id);
    }
    const addedOrUpdated = newTests.filter(np => {
      const existing = testimonials.find(p => p.id === np.id);
      return !existing || JSON.stringify(existing) !== JSON.stringify(np);
    });
    for (const item of addedOrUpdated) {
      await saveTestimonial(item);
    }
  };

  const saveServices = async (newSrv: Service[]) => {
    setServices(newSrv);
    const deleted = services.filter(p => !newSrv.some(np => np.id === p.id));
    for (const del of deleted) {
      await deleteFirestoreDoc("services", del.id);
    }
    const addedOrUpdated = newSrv.filter(np => {
      const existing = services.find(p => p.id === np.id);
      return !existing || JSON.stringify(existing) !== JSON.stringify(np);
    });
    for (const item of addedOrUpdated) {
      await saveService(item);
    }
  };

  const saveMessages = async (newMsg: ContactMessage[]) => {
    setMessages(newMsg);
    const deleted = messages.filter(p => !newMsg.some(np => np.id === p.id));
    for (const del of deleted) {
      await deleteFirestoreDoc("messages", del.id);
    }
    const addedOrUpdated = newMsg.filter(np => {
      const existing = messages.find(p => p.id === np.id);
      return !existing || JSON.stringify(existing) !== JSON.stringify(np);
    });
    for (const item of addedOrUpdated) {
      await saveContactMessage(item);
    }
  };

  const saveSubscribers = async (newSub: Subscriber[]) => {
    setSubscribers(newSub);
    const deleted = subscribers.filter(p => !newSub.some(np => np.id === p.id));
    for (const del of deleted) {
      await deleteFirestoreDoc("subscribers", del.id);
    }
    const addedOrUpdated = newSub.filter(np => {
      const existing = subscribers.find(p => p.id === np.id);
      return !existing || JSON.stringify(existing) !== JSON.stringify(np);
    });
    for (const item of addedOrUpdated) {
      await saveSubscriber(item);
    }
  };

  // --- ACTION TRIGGERS ---
  const handleAddNewMessage = async (msg: ContactMessage) => {
    setMessages(prev => [msg, ...prev]);
    await saveContactMessage(msg);
  };

  const handleAddNewSubscriber = async (email: string) => {
    const exists = subscribers.some(s => s.email.toLowerCase() === email.toLowerCase());
    if (!exists) {
      const newSub: Subscriber = {
        id: "sub-" + Date.now(),
        email: email,
        status: "active",
        createdAt: new Date().toISOString()
      };
      setSubscribers(prev => [...prev, newSub]);
      await saveSubscriber(newSub);
    }
  };

  const handleAddBlogComment = async (postId: string, comment: any) => {
    const updated = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...(p.comments || []), comment]
        };
      }
      return p;
    });
    setPosts(updated);
    const postToUpdate = updated.find(p => p.id === postId);
    if (postToUpdate) {
      await saveBlogPost(postToUpdate);
    }
  };

  const handleAddBlogPost = async (newPost: BlogPost) => {
    setPosts(prev => [newPost, ...prev]);
    await saveBlogPost(newPost);
  };

  const handleLikeBlogPost = async (postId: string) => {
    const updated = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: (p.likes || 0) + 1
        };
      }
      return p;
    });
    setPosts(updated);
    const postToUpdate = updated.find(p => p.id === postId);
    if (postToUpdate) {
      await saveBlogPost(postToUpdate);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingName.trim() && bookingEmail.trim()) {
      const newBookingLead: ContactMessage = {
        id: "msg-" + Date.now(),
        name: bookingName,
        email: bookingEmail,
        phone: bookingPhone || "Not Provided",
        subject: `Booked Consultation: ${bookingService}`,
        message: `SCHEDULED CONSULTATION:\nPreferred Date: ${bookingDate}\nRequested Category: ${bookingService}`,
        status: "unread",
        createdAt: new Date().toISOString()
      };
      
      handleAddNewMessage(newBookingLead);
      setBookingName("");
      setBookingEmail("");
      setBookingPhone("");
      setBookingDate("");
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setIsBookingOpen(false);
      }, 3500);
    }
  };

  const handleSelectService = (slug: string) => {
    setActiveServiceSlug(slug);
    setTab(slug ? `service-${slug}` : "services");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Dynamic SEO Meta Header Mockup for Developer Preview / Search Crawlers */}
      <div className="hidden">
        <h1 className="select-none">Tahmid Digital Solutions - Premium Agency</h1>
        <p className="select-none">MD TAHMID ISLAM - Founder and Brand Strategist</p>
        <span className="select-none">Gazipur, Dhaka, Bangladesh, phone: +8801723684031</span>
      </div>

      {/* Header component */}
      <Header 
        currentTab={currentTab} 
        setTab={(id) => {
          if (id.startsWith("service-")) {
            const slug = id.replace("service-", "");
            setActiveServiceSlug(slug);
            setTab(id);
          } else {
            setActiveServiceSlug("");
            setTab(id);
          }
        }} 
        onOpenBooking={() => setIsBookingOpen(true)} 
        isAdminAuthenticated={isAdminAuthenticated}
        currentUserEmail={currentUserEmail}
        currentUserDisplayName={currentUserDisplayName}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={() => {
          setIsAdminAuthenticated(false);
          setCurrentUserEmail(null);
          setCurrentUserDisplayName(null);
          localStorage.removeItem("tds_admin_logged_in");
          localStorage.removeItem("tds_logged_in_user_email");
          localStorage.removeItem("tds_logged_in_user_name");
          if (currentTab === "admin") {
            setTab("home");
          }
        }}
      />

      {/* Main routing area */}
      <main className="flex-grow overflow-x-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="min-h-full"
          >
            {currentTab === "home" && (
              <Hero 
                setTab={(id) => {
                  if (id.startsWith("service-")) {
                    const slug = id.replace("service-", "");
                    setActiveServiceSlug(slug);
                    setTab(id);
                  } else {
                    setActiveServiceSlug("");
                    setTab(id);
                  }
                }} 
                onOpenBooking={() => setIsBookingOpen(true)}
                onSubscribe={handleAddNewSubscriber}
              />
            )}

            {currentTab === "about" && <AboutView />}

            {(currentTab === "services" || currentTab.startsWith("service-")) && (
              <ServicesView 
                activeServiceSlug={activeServiceSlug}
                onSelectService={handleSelectService}
                onOpenBooking={() => setIsBookingOpen(true)}
              />
            )}

            {currentTab === "portfolio" && <PortfolioView />}

            {currentTab === "pricing" && (
              <div className="py-8 bg-white">
                <ServicesView 
                  activeServiceSlug="web-development" // default to web-dev pricing comparing, but allows full sitemap selection
                  onSelectService={handleSelectService}
                  onOpenBooking={() => setIsBookingOpen(true)}
                />
              </div>
            )}

            {currentTab === "blog" && (
              <BlogView 
                posts={posts} 
                onAddComment={handleAddBlogComment}
                onSubscribe={handleAddNewSubscriber}
                onAddPost={handleAddBlogPost}
                onLikePost={handleLikeBlogPost}
              />
            )}

            {currentTab === "contact" && (
              <ContactView onSubmitMessage={handleAddNewMessage} />
            )}

            {currentTab === "admin" && (
              currentUserEmail === "mt3528540@gmail.com" ? (
                <AdminDashboard 
                  posts={posts}
                  projects={projects}
                  testimonials={testimonials}
                  messages={messages}
                  subscribers={subscribers}
                  services={services}
                  onSavePosts={savePosts}
                  onSaveProjects={saveProjects}
                  onSaveTestimonials={saveTestimonials}
                  onSaveMessages={saveMessages}
                  onSaveSubscribers={saveSubscribers}
                  onSaveServices={saveServices}
                  isAuthenticated={isAdminAuthenticated}
                  onAuthenticateChange={(auth) => {
                    setIsAdminAuthenticated(auth);
                    if (auth) {
                      localStorage.setItem("tds_admin_logged_in", "true");
                    } else {
                      localStorage.removeItem("tds_admin_logged_in");
                    }
                  }}
                />
              ) : (
                <div className="max-w-md mx-auto my-16 p-8 bg-white border border-slate-200 rounded-3xl text-center shadow-sm">
                  <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-600 font-bold text-2xl">
                    🚫
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Access Denied</h3>
                  <p className="text-slate-500 text-xs mb-6 font-medium">
                    Only the registered system administrator (mt3528540@gmail.com) can access or view the administrative control panel.
                  </p>
                  <button 
                    onClick={() => setTab("home")}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    Return to Homepage
                  </button>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer 
        setTab={(id) => {
          if (id.startsWith("service-")) {
            const slug = id.replace("service-", "");
            setActiveServiceSlug(slug);
            setTab(id);
          } else {
            setActiveServiceSlug("");
            setTab(id);
          }
        }} 
        onOpenPolicy={(policy) => setActivePolicy(policy)} 
      />

      {/* --- CONSULTATION BOOKING MODAL OVERLAY --- */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white rounded-3xl max-w-md w-full relative shadow-2xl p-6 sm:p-8 space-y-6"
            >
              <button
                onClick={() => setIsBookingOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-50 cursor-pointer animate-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-900 tracking-tight">
                  Book Free Strategic Consultation
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Choose your parameters. This logs an active priority briefing ticket directly in our admin node.
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="MD TAHMID ISLAM"
                    className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      placeholder="email@partner.com"
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-3 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-400">WhatsApp / Phone</label>
                    <input
                      type="tel"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="+88017..."
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-3 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Select Solution</label>
                    <select
                      value={bookingService}
                      onChange={(e) => setBookingService(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-2.5 py-3 rounded-xl focus:outline-none"
                    >
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Website Design & Development">Web Development</option>
                      <option value="Graphics Design">Corporate Branding</option>
                      <option value="Video Editing">Video Editing</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-xl focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-4 rounded-xl shadow-lg shadow-blue-600/10 cursor-pointer transition-colors"
                >
                  Schedule Briefing Now
                </button>

                {bookingSuccess && (
                  <p className="text-xs text-emerald-600 font-bold flex items-center justify-center gap-1.5 mt-2">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Success! Consultation booked. Close...</span>
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- LEGAL POLICIES DIALOGUE MODAL --- */}
      <AnimatePresence>
        {activePolicy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto relative shadow-2xl p-6 sm:p-8 space-y-6"
            >
              <button
                onClick={() => setActivePolicy(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-50 cursor-pointer animate-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1 border-b border-slate-100 pb-3">
                <span className="text-[10px] font-mono text-blue-600 font-extrabold uppercase tracking-widest">TDS COMPLIANCE BOARD</span>
                <h3 className="font-display font-extrabold text-xl text-slate-900 uppercase">
                  {activePolicy.replace("-", " ")}
                </h3>
              </div>

              {/* DYNAMIC COMPLIANCE CONTENTS RENDERER */}
              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                {activePolicy === "privacy" && (
                  <>
                    <p><strong>Effective Date:</strong> July 18, 2026</p>
                    <p>At Tahmid Digital Solutions, operating from Gazipur, Dhaka, Bangladesh, we prioritize your data privacy. We strictly monitor how data is processed across our channels.</p>
                    <h4 className="font-bold text-slate-900">1. Data Collected</h4>
                    <p>When you subscribe to our newsletter digest or send us a strategic audit request, we store name coordinates, emails, phone directories, and project description metadata to facilitate optimization services.</p>
                    <h4 className="font-bold text-slate-900">2. Security Invariants</h4>
                    <p>All collected contact logs are isolated securely in local nodes or secure database instances. We do not transmit, rent, or lease your emails to third-party ad brokers.</p>
                  </>
                )}

                {activePolicy === "terms" && (
                  <>
                    <p><strong>Last Updated:</strong> July 18, 2026</p>
                    <p>Welcome to Tahmid Digital Solutions. By utilizing our custom React development, digital marketing, graphics manual, and video editing services, you agree to comply with our Terms of Contract.</p>
                    <h4 className="font-bold text-slate-900">1. Service Delivery & Revisions</h4>
                    <p>Project parameters (including specific revisions limits and delivery durations) are structured securely in the respective selected billing tier packages. Revisions are executed strictly within the active project milestones boundary.</p>
                    <h4 className="font-bold text-slate-900">2. Intellectual Ownership</h4>
                    <p>Finalized design concepts, vector logo files, assembled sitemaps, and custom React source files are transferred to 100% Client ownership upon settlement of active billing contracts.</p>
                  </>
                )}

                {activePolicy === "refund" && (
                  <>
                    <p><strong>Last Updated:</strong> July 18, 2026</p>
                    <p>At TDS, we endeavor to satisfy clients by completing custom parameters to pristine standards. Our refund policy is structured fairly:</p>
                    <h4 className="font-bold text-slate-900">1. Pre-Production phase</h4>
                    <p>A full refund (minus credit-processing fees) is applicable if requested prior to the discovery phase starting.</p>
                    <h4 className="font-bold text-slate-900">2. Development & Active Milestones</h4>
                    <p>Once draft mockups, branding monograms, or initial React sitemaps are presented for audit, we process partial refunds proportional to remaining unfinished milestones. Refund paths are evaluated on a case-by-case protocol.</p>
                  </>
                )}

                {activePolicy === "cookie" && (
                  <>
                    <p>Tahmid Digital Solutions utilizes basic cookies to enhance viewport scaling, memorize your selected virtual navigation tabs, and record safe admin authorization flags to bypass security checkpoints on authorized devices.</p>
                    <p>We do not run intrusive tracking trackers that record keyboard actions or background tabs history.</p>
                  </>
                )}

                {activePolicy === "sitemap" && (
                  <div className="space-y-4">
                    <p>Structured HTML Sitemaps compiled for index bots optimization:</p>
                    <ul className="grid grid-cols-2 gap-2 text-xs font-mono font-semibold text-slate-800">
                      <li className="bg-slate-50 p-2 rounded">/home</li>
                      <li className="bg-slate-50 p-2 rounded">/about-agency</li>
                      <li className="bg-slate-50 p-2 rounded">/services-overview</li>
                      <li className="bg-slate-50 p-2 rounded">/service-digital-marketing</li>
                      <li className="bg-slate-50 p-2 rounded">/service-web-development</li>
                      <li className="bg-slate-50 p-2 rounded">/service-graphics-design</li>
                      <li className="bg-slate-50 p-2 rounded">/service-video-editing</li>
                      <li className="bg-slate-50 p-2 rounded">/portfolio-grid</li>
                      <li className="bg-slate-50 p-2 rounded">/service-pricing</li>
                      <li className="bg-slate-50 p-2 rounded">/blogging-platform</li>
                      <li className="bg-slate-50 p-2 rounded">/contact-us</li>
                      <li className="bg-slate-50 p-2 rounded">/secure-admin-cms</li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setActivePolicy(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  I Understand
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- PREMIUM ADMIN/PARTNER LOGIN MODAL --- */}
      <AnimatePresence>
        {isLoginOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="glowing-border-container p-[3px] rounded-[24px] max-w-md w-full relative shadow-2xl"
            >
              <div className="bg-white rounded-[21px] p-6 sm:p-8 space-y-6 relative z-10 w-full h-full">
                <button
                  onClick={() => setIsLoginOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-50 cursor-pointer animate-none"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-slate-900">
                    {isSignUp ? "Create Partnership Account" : "Partner Portal Sign In"}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    {isSignUp 
                      ? "Register your agency profile credentials to stream custom project requirements."
                      : "Sign in to access corporate workspace utilities & client inquiry metrics."
                    }
                  </p>
                </div>

                {/* Secure Authentication Tab Switcher */}
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUp(false);
                      setLoginError("");
                    }}
                    className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      !isSignUp ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUp(true);
                      setLoginError("");
                    }}
                    className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      isSignUp ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {isSignUp && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Full Name</label>
                      <input
                        type="text"
                        required
                        value={signUpName}
                        onChange={(e) => setSignUpName(e.target.value)}
                        placeholder="MD TAHMID ISLAM"
                        className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Email Address</label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Password</label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-mono"
                    />
                  </div>

                  <p className="text-[10px] text-slate-400 leading-snug flex items-start gap-1 p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-blue-500 font-bold">ℹ️</span>
                    <span>Only registered system administrators receive administrative access. Other registrations gain client/partner access privileges.</span>
                  </p>

                  {loginError && (
                    <p className="text-xs text-red-600 font-bold flex items-center gap-1.5 bg-red-50 p-2 rounded-xl border border-red-100">
                      <span>⚠️ {loginError}</span>
                    </p>
                  )}

                  {loginSuccess && (
                    <p className="text-xs text-emerald-600 font-bold flex items-center justify-center gap-1.5 py-2.5 bg-emerald-50 rounded-xl border border-emerald-100">
                      <Check className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                      <span>{isSignUp ? "Account registered successfully! Logging in..." : "Login successful! Loading session..."}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loginSuccess}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3.5 rounded-xl shadow-lg shadow-blue-600/10 cursor-pointer transition-colors flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isSignUp ? "Create Partner Account" : "Authenticate Session"}</span>
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
