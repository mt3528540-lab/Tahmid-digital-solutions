import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, Lock, Mail, Users, MessageSquare, BarChart3, Edit, Trash2, 
  Plus, Check, Save, Eye, EyeOff, LayoutDashboard, FileText, Briefcase, 
  Star, Settings, LogOut, CheckCircle2, TrendingUp, AlertCircle, FileEdit 
} from "lucide-react";
import { BlogPost, Project, Testimonial, ContactMessage, Subscriber, Service } from "../types";

interface AdminDashboardProps {
  posts: BlogPost[];
  projects: Project[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  subscribers: Subscriber[];
  services: Service[];
  onSavePosts: (posts: BlogPost[]) => void;
  onSaveProjects: (projects: Project[]) => void;
  onSaveTestimonials: (testimonials: Testimonial[]) => void;
  onSaveMessages: (messages: ContactMessage[]) => void;
  onSaveSubscribers: (subscribers: Subscriber[]) => void;
  onSaveServices: (services: Service[]) => void;
  isAuthenticated: boolean;
  onAuthenticateChange: (auth: boolean) => void;
}

export default function AdminDashboard({
  posts, projects, testimonials, messages, subscribers, services,
  onSavePosts, onSaveProjects, onSaveTestimonials, onSaveMessages, onSaveSubscribers, onSaveServices,
  isAuthenticated: isAuthenticatedProp, onAuthenticateChange
}: AdminDashboardProps) {
  
  // Authentication State
  const [isAuthenticated, setIsAuthenticatedLocal] = useState(isAuthenticatedProp);
  
  useEffect(() => {
    setIsAuthenticatedLocal(isAuthenticatedProp);
  }, [isAuthenticatedProp]);

  const setIsAuthenticated = (val: boolean) => {
    setIsAuthenticatedLocal(val);
    onAuthenticateChange(val);
  };

  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Admin Active Tab
  const [activeAdminTab, setActiveAdminTab] = useState<"analytics" | "blogs" | "projects" | "testimonials" | "messages" | "subscribers" | "services">("analytics");

  // Editing state variables
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Markdown Editor Live Preview
  const [showEditorPreview, setShowEditorPreview] = useState(false);

  // Demo credential hints
  const DEMO_EMAIL = "tahmiddigitalsolutions@gmail.com";
  const DEMO_PASS = "tahmid2026";

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let registeredUsers = [];
    try {
      const localUsers = localStorage.getItem("tds_registered_users");
      registeredUsers = localUsers ? JSON.parse(localUsers) : [];
    } catch (err) {
      registeredUsers = [];
    }

    const matchedUser = registeredUsers.find(
      (u: any) => u.email.toLowerCase() === authEmail.toLowerCase().trim() && u.password === authPassword
    );

    const emailToUse = authEmail.toLowerCase().trim();
    
    if (emailToUse === "mt3528540@gmail.com") {
      const isCorrectPassword = matchedUser || (authPassword === "tahmid2026");
      if (isCorrectPassword) {
        setIsAuthenticated(true);
        setAuthError("");
        localStorage.setItem("tds_logged_in_user_email", "mt3528540@gmail.com");
        localStorage.setItem("tds_logged_in_user_name", matchedUser?.name || "MD TAHMID ISLAM");
        localStorage.setItem("tds_admin_logged_in", "true");
      } else {
        setAuthError("Incorrect credentials. Please verify your admin password.");
      }
    } else {
      setAuthError("Access Denied: Only registered system administrators are authorized to view or manage the Admin Control Panel.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthEmail("");
    setAuthPassword("");
  };

  // Auto-generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();
  };

  // --- BLOGS CRUD ---
  const handleAddNewPost = () => {
    const newPost: BlogPost = {
      id: "post-" + Date.now(),
      title: "New Marketing Guide",
      slug: "new-marketing-guide",
      summary: "Short summarizing meta description here.",
      content: "## Core Strategy Header\nWrite your blog details in standard **Markdown** markup syntax here.",
      category: "Digital Marketing",
      tags: ["Marketing", "Growth"],
      coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      readingTime: "3 min read",
      author: {
        name: "MD TAHMID ISLAM",
        role: "Founder & Director",
        avatar: "https://plain-apac-prod-public.komododecks.com/202607/18/kHE3WSMppcOsEJ3DcVTD/image.jpg"
      },
      views: 0,
      likes: 0,
      comments: [],
      isFeatured: false,
      status: "draft",
      seoTitle: "New Marketing Guide | Tahmid Digital Solutions",
      metaDescription: "Read the latest strategy from MD TAHMID ISLAM.",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setEditingPost(newPost);
  };

  const handleSavePostForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    const exists = posts.some(p => p.id === editingPost.id);
    let updatedPosts: BlogPost[] = [];
    if (exists) {
      updatedPosts = posts.map(p => p.id === editingPost.id ? { ...editingPost, updatedAt: new Date().toISOString() } : p);
    } else {
      updatedPosts = [editingPost, ...posts];
    }
    onSavePosts(updatedPosts);
    setEditingPost(null);
  };

  const handleDeletePost = (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      onSavePosts(posts.filter(p => p.id !== id));
    }
  };

  // --- PROJECTS CRUD ---
  const handleAddNewProject = () => {
    const newProject: Project = {
      id: "proj-" + Date.now(),
      title: "Premium Website Overhaul",
      category: "Website Design & Development",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://tahmiddigital.com",
      clientName: "Global Logistics Group",
      location: "Dhaka, Bangladesh",
      technologies: ["React", "Vite", "Tailwind CSS"],
      description: "A state-of-the-art landing page rebrand optimizing search visibility and dynamic speeds.",
      scope: ["Figma UI/UX Mockups", "Responsive design", "Deployment to cloud"],
      completedAt: "July 2026"
    };
    setEditingProject(newProject);
  };

  const handleSaveProjectForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const exists = projects.some(p => p.id === editingProject.id);
    let updatedProjects: Project[] = [];
    if (exists) {
      updatedProjects = projects.map(p => p.id === editingProject.id ? editingProject : p);
    } else {
      updatedProjects = [editingProject, ...projects];
    }
    onSaveProjects(updatedProjects);
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this portfolio project?")) {
      onSaveProjects(projects.filter(p => p.id !== id));
    }
  };

  // --- TESTIMONIALS CRUD ---
  const handleAddNewTestimonial = () => {
    const newTest: Testimonial = {
      id: "test-" + Date.now(),
      name: "Client Partner",
      role: "CEO",
      company: "Startup Co",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      content: "Excellent deliverables, highly recommended!",
      rating: 5,
      serviceCategory: "Digital Marketing"
    };
    setEditingTestimonial(newTest);
  };

  const handleSaveTestimonialForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;

    const exists = testimonials.some(t => t.id === editingTestimonial.id);
    let updatedTests: Testimonial[] = [];
    if (exists) {
      updatedTests = testimonials.map(t => t.id === editingTestimonial.id ? editingTestimonial : t);
    } else {
      updatedTests = [editingTestimonial, ...testimonials];
    }
    onSaveTestimonials(updatedTests);
    setEditingTestimonial(null);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm("Are you sure you want to delete this testimonial?")) {
      onSaveTestimonials(testimonials.filter(t => t.id !== id));
    }
  };

  // Message read status switcher
  const handleToggleMessageRead = (id: string) => {
    const updatedMessages = messages.map(m => m.id === id ? { ...m, status: (m.status === "unread" ? "read" : "unread") as "read" | "unread" } : m);
    onSaveMessages(updatedMessages);
  };

  const handleDeleteMessage = (id: string) => {
    if (confirm("Delete this message log?")) {
      onSaveMessages(messages.filter(m => m.id !== id));
    }
  };

  const handleDeleteSubscriber = (id: string) => {
    if (confirm("Unsubscribe this email address?")) {
      onSaveSubscribers(subscribers.filter(s => s.id !== id));
    }
  };

  // --- SERVICES CRUD ---
  const handleAddNewService = () => {
    const newService: Service = {
      id: "service-" + Date.now(),
      title: "New Custom Service/Course",
      category: "Website Design & Development",
      slug: "new-custom-service-course",
      description: "A comprehensive digital course or optimization service tailored to build professional capability.",
      icon: "Code",
      benefits: [
        "Interactive lesson plans or project milestone models",
        "Direct direct-to-expert consult support channel",
        "Comprehensive certificate or high-converting platform launch"
      ],
      process: [
        "Requirement Audit & Initial Scope",
        "Milestone Drafting & Prototyping",
        "Final Deployment & Performance Scaling"
      ],
      packages: {
        starter: {
          name: "Standard Pack",
          price: "$199",
          deliveryTime: "5 Days",
          revisions: "3 Revisions",
          features: ["Standard features", "Community group channel", "Core reference templates"]
        },
        professional: {
          name: "Premium Pack",
          price: "$399",
          deliveryTime: "10 Days",
          revisions: "Unlimited",
          features: ["Premium features", "Direct consultant sessions", "Advanced pipeline modules"]
        },
        enterprise: {
          name: "Ultimate Elite",
          price: "$799",
          deliveryTime: "20 Days",
          revisions: "Unlimited",
          features: ["Elite features", "1-on-1 private mentoring", "Lifetime custom source codebase"]
        }
      },
      faq: [
        { question: "Can I upgrade or downgrade anytime?", answer: "Yes, you can easily shift or adjust active subscription terms by pinging our coordinators." }
      ]
    };
    setEditingService(newService);
  };

  const handleSaveServiceForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    const exists = services.some(s => s.id === editingService.id);
    let updatedServices: Service[] = [];
    if (exists) {
      updatedServices = services.map(s => s.id === editingService.id ? editingService : s);
    } else {
      updatedServices = [...services, editingService];
    }
    onSaveServices(updatedServices);
    setEditingService(null);
  };

  const handleDeleteService = (id: string) => {
    if (confirm("Are you sure you want to delete this service/course?")) {
      onSaveServices(services.filter(s => s.id !== id));
    }
  };

  // --- RENDER SECURE GATE ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <div className="text-center space-y-2">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h2 className="mt-6 text-center font-display text-3xl font-extrabold text-slate-900 tracking-tight">
              TDS Security Gateway
            </h2>
            <p className="text-xs text-slate-500">
              Authorized admin credentials required to access corporate list managers & analytics indicators.
            </p>
          </div>

          <form className="mt-8 space-y-4" onSubmit={handleLoginSubmit}>
            <div className="rounded-md space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Official Email</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Access Key</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {authError && (
              <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer transition-colors"
              >
                <span>Authorize Portal Access</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // --- RENDER ADMIN MAIN WORKSPACE ---
  return (
    <div className="min-h-[85vh] bg-slate-50 grid grid-cols-1 lg:grid-cols-12 gap-8 py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Sidebar navigation */}
      <aside className="lg:col-span-3 bg-white p-6 rounded-3xl shadow-md border border-slate-100 flex flex-col justify-between gap-8 h-max">
        <div className="space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-display font-extrabold text-slate-900 text-lg">TDS Portal</h3>
            <p className="text-[10px] font-mono text-blue-600 font-extrabold uppercase mt-0.5">Control Center</p>
          </div>

          <nav className="space-y-1.5 text-xs font-semibold text-slate-600">
            {[
              { id: "analytics", label: "Analytics Overview", icon: LayoutDashboard },
              { id: "blogs", label: `Blogging Platform (${posts.length})`, icon: FileText },
              { id: "projects", label: `Portfolio Grid (${projects.length})`, icon: Briefcase },
              { id: "services", label: `Services & Courses (${services.length})`, icon: Settings },
              { id: "testimonials", label: `Client Reviews (${testimonials.length})`, icon: Star },
              { id: "messages", label: `Incoming Leads (${messages.filter(m=>m.status==="unread").length} new)`, icon: MessageSquare },
              { id: "subscribers", label: `Subscribers (${subscribers.length})`, icon: Users }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveAdminTab(tab.id as any);
                    setEditingPost(null);
                    setEditingProject(null);
                    setEditingTestimonial(null);
                    setEditingService(null);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                    activeAdminTab === tab.id
                      ? "bg-slate-900 text-white shadow"
                      : "hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700">MT</div>
            <div className="text-[10px] font-medium text-slate-500">
              <span className="font-bold text-slate-800 block">MD TAHMID</span>
              <span>Director Node</span>
            </div>
          </div>
          <button onClick={handleLogout} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg" title="Log Out">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="lg:col-span-9 space-y-6">
        
        {/* EDITING BLOG FORM MODAL VIEW */}
        {editingPost && (
          <form onSubmit={handleSavePostForm} className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Blog Writer CMS</h3>
                <p className="text-xs text-slate-400">Compile SEO parameters & Markdown text nodes</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="text-slate-400 hover:text-slate-700 text-xs font-semibold"
              >
                Cancel Writer
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Post Title</label>
                <input
                  type="text"
                  required
                  value={editingPost.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditingPost({ ...editingPost, title, slug: generateSlug(title) });
                  }}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Slug (Auto-generated)</label>
                <input
                  type="text"
                  required
                  value={editingPost.slug}
                  onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Category</label>
                <select
                  value={editingPost.category}
                  onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Facebook Marketing">Facebook Marketing</option>
                  <option value="SEO">SEO Optimizer</option>
                  <option value="Web Development">Web Development</option>
                  <option value="WordPress">WordPress Core</option>
                  <option value="Graphics Design">Graphics Design</option>
                  <option value="Video Editing">Video Editing</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Tags (comma separated)</label>
                <input
                  type="text"
                  value={editingPost.tags.join(", ")}
                  onChange={(e) => setEditingPost({ ...editingPost, tags: e.target.value.split(",").map(t => t.trim()) })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Cover Image URL</label>
                <input
                  type="text"
                  required
                  value={editingPost.coverImage}
                  onChange={(e) => setEditingPost({ ...editingPost, coverImage: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Publish Status</label>
                <select
                  value={editingPost.status}
                  onChange={(e) => setEditingPost({ ...editingPost, status: e.target.value as any })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="draft">Draft (Private)</option>
                  <option value="published">Published (Public)</option>
                </select>
              </div>
            </div>

            {/* Content Field + Live Preview Switcher */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Article Content (Markdown syntax supported)</label>
                <button
                  type="button"
                  onClick={() => setShowEditorPreview(!showEditorPreview)}
                  className="text-xs text-blue-600 hover:underline font-bold"
                >
                  {showEditorPreview ? "View Source Text" : "Preview Content Layout"}
                </button>
              </div>

              {showEditorPreview ? (
                <div className="border border-slate-200 rounded-xl p-4 bg-white min-h-[250px] prose prose-slate max-w-none">
                  {/* Simplistic preview rendering */}
                  <h3 className="font-display font-bold text-xl mb-4">{editingPost.title}</h3>
                  <p className="text-slate-500 text-sm italic mb-4">{editingPost.summary}</p>
                  <div className="text-sm space-y-2">
                    {editingPost.content.split("\n").map((ln, i) => <p key={i}>{ln}</p>)}
                  </div>
                </div>
              ) : (
                <textarea
                  rows={8}
                  required
                  value={editingPost.content}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value, readingTime: Math.max(1, Math.ceil(e.target.value.split(/\s+/).length / 150)) + " min read" })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              )}
            </div>

            {/* SEO Specific Subsections */}
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100/60 space-y-4">
              <span className="text-[10px] font-mono text-blue-600 font-extrabold uppercase">TDS On-Page SEO Engine Guard</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase font-bold text-slate-500">SEO Meta Title</label>
                  <input
                    type="text"
                    value={editingPost.seoTitle}
                    onChange={(e) => setEditingPost({ ...editingPost, seoTitle: e.target.value })}
                    placeholder="Title for Google rank indexes"
                    className="w-full bg-white border border-slate-200 text-xs px-3 py-2 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase font-bold text-slate-500">Meta Description</label>
                  <input
                    type="text"
                    value={editingPost.metaDescription}
                    onChange={(e) => setEditingPost({ ...editingPost, metaDescription: e.target.value })}
                    placeholder="Short snip for rank results"
                    className="w-full bg-white border border-slate-200 text-xs px-3 py-2 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 py-3.5 rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Blog Document</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs px-6 py-3.5 rounded-xl transition-colors"
              >
                Discard Change
              </button>
            </div>
          </form>
        )}

        {/* EDITING PORTFOLIO PROJECT FORM VIEW */}
        {editingProject && (
          <form onSubmit={handleSaveProjectForm} className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6">
            <h3 className="font-display font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">Portfolio Project CMS</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Project Title</label>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Client Name</label>
                <input
                  type="text"
                  required
                  value={editingProject.clientName}
                  onChange={(e) => setEditingProject({ ...editingProject, clientName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Category</label>
                <select
                  value={editingProject.category}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none"
                >
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Website Design & Development">Website Design & Development</option>
                  <option value="Graphics Design">Graphics Design</option>
                  <option value="Video Editing">Video Editing</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Technologies (comma separated)</label>
                <input
                  type="text"
                  value={editingProject.technologies.join(", ")}
                  onChange={(e) => setEditingProject({ ...editingProject, technologies: e.target.value.split(",").map(t=>t.trim()) })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Location</label>
                <input
                  type="text"
                  value={editingProject.location}
                  onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Completed Date</label>
                <input
                  type="text"
                  value={editingProject.completedAt}
                  onChange={(e) => setEditingProject({ ...editingProject, completedAt: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Image Asset URL</label>
                <input
                  type="text"
                  value={editingProject.image}
                  onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Live URL</label>
                <input
                  type="text"
                  value={editingProject.liveUrl}
                  onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">Project Description</label>
              <textarea
                rows={3}
                value={editingProject.description}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-sm p-4 rounded-xl focus:outline-none"
              />
            </div>

            <div className="flex gap-4">
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-3 rounded-xl flex items-center gap-2">
                <Save className="w-4 h-4" />
                <span>Save Project</span>
              </button>
              <button type="button" onClick={() => setEditingProject(null)} className="border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs px-5 py-3 rounded-xl">
                Discard
              </button>
            </div>
          </form>
        )}

        {/* EDITING SERVICE FORM VIEW */}
        {editingService && (
          <form onSubmit={handleSaveServiceForm} className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Service & Course CMS</h3>
                <p className="text-xs text-slate-400">Configure public service cards, course details, benefits, pricing packages & FAQs</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="text-slate-400 hover:text-slate-700 text-xs font-semibold"
              >
                Cancel Edit
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Service / Course Title</label>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditingService({ ...editingService, title, slug: generateSlug(title) });
                  }}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Slug (Auto-generated)</label>
                <input
                  type="text"
                  required
                  value={editingService.slug}
                  onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Category</label>
                <select
                  value={editingService.category}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Website Design & Development">Website Design & Development</option>
                  <option value="Graphics Design">Graphics Design</option>
                  <option value="Video Editing">Video Editing</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Lucide Icon Class</label>
                <select
                  value={editingService.icon}
                  onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="Code">Code (Web Development)</option>
                  <option value="Megaphone">Megaphone (Digital Marketing)</option>
                  <option value="Palette">Palette (Graphics Design)</option>
                  <option value="Video">Video (Video Editing)</option>
                  <option value="Sparkles">Sparkles (Agency Core)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Service Outline Description</label>
              <textarea
                rows={3}
                required
                value={editingService.description}
                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-sm p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Benefits & Process lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Benefits */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-500 font-extrabold uppercase">Core Benefits</span>
                  <button
                    type="button"
                    onClick={() => {
                      const benefits = [...editingService.benefits, "New Service/Course Benefit Outcome"];
                      setEditingService({ ...editingService, benefits });
                    }}
                    className="text-xs text-blue-600 hover:underline font-bold"
                  >
                    + Add Benefit
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {editingService.benefits.map((benefit, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={benefit}
                        onChange={(e) => {
                          const benefits = [...editingService.benefits];
                          benefits[i] = e.target.value;
                          setEditingService({ ...editingService, benefits });
                        }}
                        className="w-full bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const benefits = editingService.benefits.filter((_, idx) => idx !== i);
                          setEditingService({ ...editingService, benefits });
                        }}
                        className="text-rose-500 hover:bg-rose-50 px-2 rounded-lg text-[10px] font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-500 font-extrabold uppercase">Operational Process Steps</span>
                  <button
                    type="button"
                    onClick={() => {
                      const process = [...editingService.process, "New execution roadmap milestone"];
                      setEditingService({ ...editingService, process });
                    }}
                    className="text-xs text-blue-600 hover:underline font-bold"
                  >
                    + Add Step
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {editingService.process.map((step, i) => (
                    <div key={i} className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={step}
                        onChange={(e) => {
                          const process = [...editingService.process];
                          process[i] = e.target.value;
                          setEditingService({ ...editingService, process });
                        }}
                        className="w-full bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const process = editingService.process.filter((_, idx) => idx !== i);
                          setEditingService({ ...editingService, process });
                        }}
                        className="text-rose-500 hover:bg-rose-50 px-2 rounded-lg text-[10px] font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Packages Editors */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-blue-600 font-extrabold uppercase block border-b border-slate-100 pb-1">Service Pricing Package Configurator</span>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {(["starter", "professional", "enterprise"] as const).map((pkgKey) => {
                  const pkg = editingService.packages[pkgKey];
                  return (
                    <div key={pkgKey} className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 space-y-3">
                      <span className="text-xs font-bold text-slate-700 capitalize font-mono block border-b border-slate-200 pb-1">{pkgKey} Package</span>
                      
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Package Name</label>
                        <input
                          type="text"
                          required
                          value={pkg.name}
                          onChange={(e) => {
                            const packages = { ...editingService.packages };
                            packages[pkgKey] = { ...pkg, name: e.target.value };
                            setEditingService({ ...editingService, packages });
                          }}
                          className="w-full bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Price tag</label>
                        <input
                          type="text"
                          required
                          value={pkg.price}
                          onChange={(e) => {
                            const packages = { ...editingService.packages };
                            packages[pkgKey] = { ...pkg, price: e.target.value };
                            setEditingService({ ...editingService, packages });
                          }}
                          className="w-full bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Delivery timeframe</label>
                        <input
                          type="text"
                          required
                          value={pkg.deliveryTime}
                          onChange={(e) => {
                            const packages = { ...editingService.packages };
                            packages[pkgKey] = { ...pkg, deliveryTime: e.target.value };
                            setEditingService({ ...editingService, packages });
                          }}
                          className="w-full bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Revisions Allowed</label>
                        <input
                          type="text"
                          required
                          value={pkg.revisions}
                          onChange={(e) => {
                            const packages = { ...editingService.packages };
                            packages[pkgKey] = { ...pkg, revisions: e.target.value };
                            setEditingService({ ...editingService, packages });
                          }}
                          className="w-full bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-[9px] font-mono uppercase font-bold text-slate-400">Features Checklist</label>
                          <button
                            type="button"
                            onClick={() => {
                              const packages = { ...editingService.packages };
                              packages[pkgKey] = { ...pkg, features: [...pkg.features, "New feature inclusion line"] };
                              setEditingService({ ...editingService, packages });
                            }}
                            className="text-[10px] text-blue-600 hover:underline font-bold"
                          >
                            + Add Feature
                          </button>
                        </div>
                        <div className="space-y-1.5 max-h-36 overflow-y-auto">
                          {pkg.features.map((feat, fi) => (
                            <div key={fi} className="flex gap-1">
                              <input
                                type="text"
                                required
                                value={feat}
                                onChange={(e) => {
                                  const packages = { ...editingService.packages };
                                  const features = [...pkg.features];
                                  features[fi] = e.target.value;
                                  packages[pkgKey] = { ...pkg, features };
                                  setEditingService({ ...editingService, packages });
                                }}
                                className="w-full bg-white border border-slate-200 text-[10px] px-2 py-1 rounded-md"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const packages = { ...editingService.packages };
                                  packages[pkgKey] = { ...pkg, features: pkg.features.filter((_, idx) => idx !== fi) };
                                  setEditingService({ ...editingService, packages });
                                }}
                                className="text-rose-500 hover:bg-rose-50 px-1 text-[10px]"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FAQ Editor */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-slate-500 font-extrabold uppercase">Service FAQ accordion list</span>
                <button
                  type="button"
                  onClick={() => {
                    const faq = [...editingService.faq, { question: "What is your typical question text?", answer: "We deliver full-suite optimization answers here." }];
                    setEditingService({ ...editingService, faq });
                  }}
                  className="text-xs text-blue-600 hover:underline font-bold"
                >
                  + Add FAQ Item
                </button>
              </div>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {editingService.faq.map((item, fi) => (
                  <div key={fi} className="bg-white p-3 rounded-xl border border-slate-200 space-y-2 relative">
                    <button
                      type="button"
                      onClick={() => {
                        const faq = editingService.faq.filter((_, idx) => idx !== fi);
                        setEditingService({ ...editingService, faq });
                      }}
                      className="absolute top-2 right-2 text-xs font-bold text-rose-500 hover:bg-rose-50 px-2 py-0.5 rounded-md"
                    >
                      Delete FAQ
                    </button>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase font-bold text-slate-400 block">Question</label>
                      <input
                        type="text"
                        required
                        value={item.question}
                        onChange={(e) => {
                          const faq = [...editingService.faq];
                          faq[fi] = { ...item, question: e.target.value };
                          setEditingService({ ...editingService, faq });
                        }}
                        className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase font-bold text-slate-400 block">Answer</label>
                      <textarea
                        rows={2}
                        required
                        value={item.answer}
                        onChange={(e) => {
                          const faq = [...editingService.faq];
                          faq[fi] = { ...item, answer: e.target.value };
                          setEditingService({ ...editingService, faq });
                        }}
                        className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 py-3.5 rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Service & Course</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs px-6 py-3.5 rounded-xl transition-colors"
              >
                Discard Change
              </button>
            </div>
          </form>
        )}

        {/* EDITING TESTIMONIAL FORM VIEW */}
        {editingTestimonial && (
          <form onSubmit={handleSaveTestimonialForm} className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Client Review CMS</h3>
                <p className="text-xs text-slate-400">Edit or add custom credentials and review statements from corporate clients</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingTestimonial(null)}
                className="text-slate-400 hover:text-slate-700 text-xs font-semibold"
              >
                Cancel Edit
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Client Name</label>
                <input
                  type="text"
                  required
                  value={editingTestimonial.name}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Role / Designation</label>
                <input
                  type="text"
                  required
                  value={editingTestimonial.role}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, role: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Company Name</label>
                <input
                  type="text"
                  required
                  value={editingTestimonial.company}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, company: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Avatar Image URL</label>
                <input
                  type="text"
                  required
                  value={editingTestimonial.avatar}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, avatar: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Rating Scale (1-5)</label>
                <select
                  value={editingTestimonial.rating}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value={5}>5 Stars (Excellent)</option>
                  <option value={4}>4 Stars (Very Good)</option>
                  <option value={3}>3 Stars (Good)</option>
                  <option value={2}>2 Stars (Fair)</option>
                  <option value={1}>1 Star (Poor)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Service Category</label>
                <select
                  value={editingTestimonial.serviceCategory}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, serviceCategory: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Website Design & Development">Website Design & Development</option>
                  <option value="Graphics Design">Graphics Design</option>
                  <option value="Video Editing">Video Editing</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase font-bold text-slate-500">Review Feedback Content</label>
              <textarea
                rows={4}
                required
                value={editingTestimonial.content}
                onChange={(e) => setEditingTestimonial({ ...editingTestimonial, content: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 text-sm p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 py-3.5 rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Review</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingTestimonial(null)}
                className="border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs px-6 py-3.5 rounded-xl transition-colors"
              >
                Discard Change
              </button>
            </div>
          </form>
        )}

        {/* TAB WORKSPACE: ANALYTICS OVERVIEW */}
        {activeAdminTab === "analytics" && !editingPost && !editingProject && !editingTestimonial && !editingService && (
          <div className="space-y-6 animate-fade-in">
            {/* Header banner */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 rounded-3xl relative overflow-hidden shadow-md">
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-600/15 rounded-full blur-2xl" />
              <h2 className="font-display font-extrabold text-2xl">Good Morning, MD TAHMID ISLAM</h2>
              <p className="text-xs text-slate-400 mt-1">Here is how your Gazipur-Dhaka node is serving traffic parameters today.</p>
            </div>

            {/* Stats list */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Total Views", value: "3,480", inc: "+12%", desc: "Page views this month", icon: Eye },
                { label: "High-Tier Leads", value: messages.length, inc: "+8%", desc: "Consultation forms submitted", icon: MessageSquare },
                { label: "Active Subscriptions", value: subscribers.length, inc: "+25%", desc: "In newsletter lists", icon: Users },
                { label: "Blogs Status", value: posts.length, inc: "Stable", desc: "Total published strategies", icon: FileText }
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between gap-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-slate-400 font-extrabold uppercase">{stat.label}</span>
                      <Icon className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-display font-extrabold text-2xl text-slate-900 mt-1">{stat.value}</p>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>{stat.inc} vs last week</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Analytical Graph Placeholder Mockup */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <h4 className="font-display font-semibold text-slate-900 text-base">Traffic & Core Conversions Pipeline</h4>
                  <p className="text-[10px] font-mono text-slate-400 uppercase mt-0.5">Continuous GMT+6 metrics trackers</p>
                </div>
                <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full font-bold">● LIVE TRACKING ACTIVE</span>
              </div>

              {/* Graphic Mock */}
              <div className="aspect-[21/9] w-full bg-slate-50 rounded-2xl flex items-end justify-between p-6 pt-12 relative overflow-hidden border border-slate-100">
                <div className="absolute top-4 left-6 text-[10px] font-mono text-slate-400">Y-axis: Daily Visitor Nodes</div>
                
                {[30, 45, 35, 60, 75, 50, 90, 85, 110, 130, 100, 145].map((val, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 w-full">
                    <div 
                      className="w-4 sm:w-6 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-md hover:from-blue-700 transition-all cursor-pointer relative group"
                      style={{ height: `${val}px` }}
                    >
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] px-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity font-mono font-bold mb-1">
                        {val * 10}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-slate-400 font-bold">{idx + 1} Jul</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: BLOGS LIST MANAGER */}
        {activeAdminTab === "blogs" && !editingPost && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Published Strategy Logs</h3>
                <p className="text-xs text-slate-400">Publish, modify, or archive articles in dynamic lists</p>
              </div>
              <button
                onClick={handleAddNewPost}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Post</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {posts.map((post) => (
                <div key={post.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                      post.status === "published" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-amber-50 text-amber-600 border border-amber-100"
                    }`}>
                      {post.status}
                    </span>
                    <h4 className="font-display font-semibold text-slate-900 text-sm mt-1">{post.title}</h4>
                    <p className="text-xs text-slate-400 font-mono">Slug: /{post.slug} | Views: {post.views}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setEditingPost(post)}
                      className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg"
                      title="Edit Post"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                      title="Delete Post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: PORTFOLIO LIST MANAGER */}
        {activeAdminTab === "projects" && !editingProject && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Portfolio Showcase CMS</h3>
                <p className="text-xs text-slate-400">Manage client references shown on public galleries</p>
              </div>
              <button
                onClick={handleAddNewProject}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project Reference</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {projects.map((proj) => (
                <div key={proj.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold uppercase">{proj.category}</span>
                    <h4 className="font-display font-semibold text-slate-900 text-sm mt-1">{proj.title}</h4>
                    <p className="text-xs text-slate-400 font-medium">Client: {proj.clientName} | Location: {proj.location}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setEditingProject(proj)}
                      className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: SERVICES & COURSES LIST MANAGER */}
        {activeAdminTab === "services" && !editingService && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Services & Courses CMS</h3>
                <p className="text-xs text-slate-400">Manage, modify, add, or delete your agency service offerings and digital courses</p>
              </div>
              <button
                onClick={handleAddNewService}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Service / Course</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {services.map((srv) => (
                <div key={srv.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold uppercase">{srv.category}</span>
                    <h4 className="font-display font-semibold text-slate-900 text-sm mt-1">{srv.title}</h4>
                    <p className="text-xs text-slate-400 font-medium">Slug: /{srv.slug} | Icon: {srv.icon} | FAQs: {srv.faq.length}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setEditingService(srv)}
                      className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg"
                      title="Edit Service/Course"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteService(srv.id)}
                      className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                      title="Delete Service/Course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {services.length === 0 && (
              <div className="py-12 text-center text-slate-400 font-medium italic">No services or courses found. Click the button to create one!</div>
            )}
          </div>
        )}

        {/* TAB WORKSPACE: TESTIMONIALS LIST MANAGER */}
        {activeAdminTab === "testimonials" && !editingTestimonial && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl">Client Reviews CMS</h3>
                <p className="text-xs text-slate-400">Add, modify, or delete review cards shown across the platform</p>
              </div>
              <button
                onClick={handleAddNewTestimonial}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Review</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {testimonials.map((test) => (
                <div key={test.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={test.avatar} alt={test.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover shrink-0 bg-slate-100" />
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold uppercase">{test.serviceCategory}</span>
                      <h4 className="font-display font-semibold text-slate-900 text-sm mt-0.5">{test.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{test.role} at {test.company} | Rating: {test.rating}★</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setEditingTestimonial(test)}
                      className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg"
                      title="Edit Review"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(test.id)}
                      className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                      title="Delete Review"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {testimonials.length === 0 && (
              <div className="py-12 text-center text-slate-400 font-medium italic">No client reviews found. Click the button to create one!</div>
            )}
          </div>
        )}

        {/* TAB WORKSPACE: INCOMING LEAD MESSAGES */}
        {activeAdminTab === "messages" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div>
              <h3 className="font-display font-extrabold text-slate-900 text-xl">Leads Capture Inbox</h3>
              <p className="text-xs text-slate-400">Secure listing of prospective partner inquiries</p>
            </div>

            <div className="space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`border rounded-2xl p-6 space-y-4 shadow-sm transition-all ${
                    msg.status === "unread" ? "bg-blue-50/40 border-blue-100" : "bg-white border-slate-100"
                  }`}
                >
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                          msg.status === "unread" ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"
                        }`}>
                          {msg.status}
                        </span>
                        <span className="text-xs font-bold text-slate-400 font-mono">{new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                      <h4 className="font-display font-semibold text-slate-900 text-sm">{msg.subject}</h4>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleToggleMessageRead(msg.id)}
                        className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-[10px] font-mono uppercase px-3 py-1.5 rounded-xl shadow-sm transition-colors cursor-pointer"
                      >
                        {msg.status === "unread" ? "Mark Read" : "Mark Unread"}
                      </button>
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-1.5 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-transparent hover:border-rose-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Client Data Node */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-3 rounded-xl border border-slate-100 text-xs text-slate-600 font-medium">
                    <div>
                      <span className="block text-[9px] uppercase font-mono text-slate-400 font-semibold">Sender</span>
                      <span className="text-slate-900 font-bold mt-0.5 block">{msg.name}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-mono text-slate-400 font-semibold">Email</span>
                      <span className="text-slate-900 font-bold mt-0.5 block select-all truncate">{msg.email}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase font-mono text-slate-400 font-semibold">Phone</span>
                      <span className="text-slate-900 font-bold mt-0.5 block select-all">{msg.phone}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {msg.message}
                  </p>
                </div>
              ))}

              {messages.length === 0 && (
                <div className="py-20 text-center max-w-sm mx-auto space-y-4">
                  <ShieldCheck className="w-12 h-12 text-slate-200 mx-auto" />
                  <p className="text-xs text-slate-400 font-semibold">No leads log detected yet. Share your applet to begin collecting consultation requests!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB WORKSPACE: SUBSCRIBERS */}
        {activeAdminTab === "subscribers" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6 animate-fade-in">
            <div>
              <h3 className="font-display font-extrabold text-slate-900 text-xl">Newsletter Subscriber Databases</h3>
              <p className="text-xs text-slate-400">Listing of emails configured for corporate digest logs</p>
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-[10px] font-mono uppercase font-bold text-slate-500">Subscribed Email</th>
                    <th className="px-6 py-4 text-left text-[10px] font-mono uppercase font-bold text-slate-500">Date Added</th>
                    <th className="px-6 py-4 text-left text-[10px] font-mono uppercase font-bold text-slate-500">Status</th>
                    <th className="px-6 py-4 text-right text-[10px] font-mono uppercase font-bold text-slate-500">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100 text-xs text-slate-700">
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-semibold select-all text-slate-900">{sub.email}</td>
                      <td className="px-6 py-4 font-medium text-slate-400 font-mono">{new Date(sub.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase">
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteSubscriber(sub.id)}
                          className="p-1 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4 inline-block" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {subscribers.length === 0 && (
                <div className="p-8 text-center text-slate-400 font-medium italic">No active newsletter subscriber logs found.</div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
