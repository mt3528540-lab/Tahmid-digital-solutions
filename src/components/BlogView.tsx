import React, { useState, useMemo } from "react";
import { 
  Search, Calendar, Clock, User, ArrowRight, Share2, MessageSquare, Send, 
  CheckCircle2, ChevronRight, Hash, Bookmark, Heart, Image as ImageIcon, Plus, Sparkles, ThumbsUp
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INITIAL_BLOG_POSTS } from "../data";
import { BlogPost, BlogComment } from "../types";
import Markdown from "./Markdown";

interface BlogViewProps {
  posts: BlogPost[];
  onAddComment: (postId: string, comment: BlogComment) => void;
  onSubscribe: (email: string) => void;
  onAddPost?: (newPost: BlogPost) => void;
  onLikePost?: (postId: string) => void;
}

export default function BlogView({ posts, onAddComment, onSubscribe, onAddPost, onLikePost }: BlogViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activePostSlug, setActivePostSlug] = useState<string | null>(null);

  // New Comment form states
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSuccess, setCommentSuccess] = useState(false);

  // Social Media Post Composer States
  const [composerOpen, setComposerOpen] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("Marketing");
  const [newPostImage, setNewPostImage] = useState("");
  const [newPostAuthor, setNewPostAuthor] = useState("MD TAHMID ISLAM");
  const [newPostRole, setNewPostRole] = useState("Founder & Brand Strategist");
  const [newPostTags, setNewPostTags] = useState("Updates, Scaling");
  const [composerSuccess, setComposerSuccess] = useState(false);
  
  // Track open comments inside individual social cards
  const [openCommentsPostId, setOpenCommentsPostId] = useState<string | null>(null);
  const [socialCommentAuthor, setSocialCommentAuthor] = useState("");
  const [socialCommentText, setSocialCommentText] = useState("");
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  const handleCreatePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    // Generate a unique slug and title
    const title = newPostTitle.trim() || `${newPostAuthor}'s Update - ${new Date().toLocaleDateString()}`;
    const slug = "update-" + Date.now();
    const summary = newPostContent.slice(0, 150) + (newPostContent.length > 150 ? "..." : "");
    const tagsArray = newPostTags.split(",").map(t => t.trim()).filter(Boolean);

    // Default covers if empty
    const coverImage = newPostImage.trim() || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"; // Premium abstract

    const newPost: BlogPost = {
      id: "post-" + Date.now(),
      title,
      slug,
      summary,
      content: newPostContent,
      category: newPostCategory,
      tags: tagsArray.length > 0 ? tagsArray : ["Update"],
      coverImage,
      readingTime: `${Math.max(1, Math.ceil(newPostContent.split(/\s+/).length / 200))} min read`,
      author: {
        name: newPostAuthor,
        role: newPostRole,
        avatar: newPostAuthor === "MD TAHMID ISLAM" 
          ? "https://plain-apac-prod-public.komododecks.com/202607/18/kHE3WSMppcOsEJ3DcVTD/image.jpg"
          : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
      },
      views: 12,
      likes: 0,
      comments: [],
      isFeatured: false,
      status: "published",
      seoTitle: `${title} | Tahmid Digital Solutions`,
      metaDescription: summary,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (onAddPost) {
      onAddPost(newPost);
    }
    
    // Reset Composer
    setNewPostTitle("");
    setNewPostContent("");
    setNewPostImage("");
    setComposerSuccess(true);
    setComposerOpen(false);
    setTimeout(() => setComposerSuccess(false), 4000);
  };

  const handleSocialCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!socialCommentAuthor.trim() || !socialCommentText.trim()) return;

    const newComment: BlogComment = {
      id: "c-" + Date.now(),
      author: socialCommentAuthor.trim(),
      text: socialCommentText.trim(),
      createdAt: new Date().toISOString()
    };

    onAddComment(postId, newComment);
    setSocialCommentAuthor("");
    setSocialCommentText("");
  };

  const triggerCopyLink = (postId: string, slug: string) => {
    const shareLink = `${window.location.origin}${window.location.pathname}?post=${slug}`;
    navigator.clipboard.writeText(shareLink).then(() => {
      setCopiedPostId(postId);
      setTimeout(() => setCopiedPostId(null), 2500);
    });
  };

  // Inline Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Categories & Tags Extractor
  const categories = useMemo(() => {
    const list = new Set<string>();
    posts.forEach(p => {
      if (p.status === "published") list.add(p.category);
    });
    return ["All", ...Array.from(list)];
  }, [posts]);

  const allTags = useMemo(() => {
    const list = new Set<string>();
    posts.forEach(p => {
      if (p.status === "published") p.tags.forEach(t => list.add(t));
    });
    return Array.from(list);
  }, [posts]);

  // Filtered posts list
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      if (post.status !== "published") return false;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);
      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [posts, searchQuery, selectedCategory, selectedTag]);

  // Find active post
  const activePost = useMemo(() => {
    if (!activePostSlug) return null;
    return posts.find(p => p.slug === activePostSlug && p.status === "published") || null;
  }, [posts, activePostSlug]);

  // Extract headings from active post for Table of Contents (TOC)
  const tableOfContents = useMemo(() => {
    if (!activePost) return [];
    const lines = activePost.content.split("\n");
    const headings: { text: string; level: number }[] = [];
    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith("# ")) {
        headings.push({ text: trimmed.slice(2), level: 1 });
      } else if (trimmed.startsWith("## ")) {
        headings.push({ text: trimmed.slice(3), level: 2 });
      } else if (trimmed.startsWith("### ")) {
        headings.push({ text: trimmed.slice(4), level: 3 });
      }
    });
    return headings;
  }, [activePost]);

  // Find related posts
  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    return posts.filter(p => p.id !== activePost.id && p.category === activePost.category && p.status === "published").slice(0, 2);
  }, [posts, activePost]);

  // Handle Comment Submission
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activePost && commentAuthor.trim() && commentText.trim()) {
      const newComment: BlogComment = {
        id: "c-" + Date.now(),
        author: commentAuthor,
        text: commentText,
        createdAt: new Date().toISOString()
      };
      onAddComment(activePost.id, newComment);
      setCommentAuthor("");
      setCommentText("");
      setCommentSuccess(true);
      setTimeout(() => setCommentSuccess(false), 4000);
    }
  };

  // Handle newsletter subscription
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      onSubscribe(newsletterEmail);
      setNewsletterSuccess(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSuccess(false), 5000);
    }
  };

  // Social Share helpers
  const handleShare = (platform: string) => {
    if (!activePost) return;
    const url = encodeURIComponent(window.location.href + "#/blog/" + activePost.slug);
    const text = encodeURIComponent(activePost.title);
    
    let shareUrl = "";
    if (platform === "facebook") {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    } else if (platform === "twitter") {
      shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    } else if (platform === "whatsapp") {
      shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
    } else if (platform === "linkedin") {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Return to lists view
  const handleBackToBlog = () => {
    setActivePostSlug(null);
    setSelectedTag(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Find Featured post
  const featuredPost = useMemo(() => {
    return posts.find(p => p.isFeatured && p.status === "published") || posts.find(p => p.status === "published") || null;
  }, [posts]);

  // List of standard articles (excluding the main featured article for elegant contrast)
  const secondaryPosts = useMemo(() => {
    if (!featuredPost) return filteredPosts;
    return filteredPosts.filter(p => p.id !== featuredPost.id);
  }, [filteredPosts, featuredPost]);

  return (
    <div className="bg-white min-h-screen">
      <AnimatePresence mode="wait">
        {activePost ? (
          /* --- DETAILED POST VIEW (SLIDE TRANSITION) --- */
          <motion.div
            key="post-reader"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="py-12 sm:py-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Breadcrumb Sitemaps */}
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 font-mono mb-8">
                <button onClick={handleBackToBlog} className="hover:text-blue-600 cursor-pointer">BLOG</button>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="uppercase text-slate-500">{activePost.category}</span>
                <ChevronRight className="w-3.5 h-3.5 hidden sm:inline" />
                <span className="text-slate-900 uppercase truncate max-w-xs hidden sm:inline">{activePost.title}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Main Article Stream */}
                <article className="lg:col-span-8 space-y-8">
                  {/* Cover Image */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="aspect-[21/9] w-full relative overflow-hidden p-[2.5px] rounded-3xl bg-slate-900/5 shadow-sm"
                  >
                    {/* Rotating glowing border stroke */}
                    <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#2563eb,#06b6d4,#4f46e5,#3b82f6,#2563eb)] animate-[spin_4s_linear_infinite]" />
                    
                    <div className="relative w-full h-full overflow-hidden rounded-[21px] bg-slate-100">
                      <img
                        src={activePost.coverImage}
                        alt={activePost.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Title & Metadata */}
                  <div className="space-y-4">
                    <span className="bg-blue-50 text-blue-600 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
                      {activePost.category}
                    </span>
                    
                    <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 leading-tight tracking-tight">
                      {activePost.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-400 font-semibold border-y border-slate-100 py-3.5 font-mono">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>{new Date(activePost.createdAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>{activePost.readingTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-blue-500" />
                        <span>By {activePost.author.name}</span>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Markdown Content */}
                  <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600">
                    <Markdown>{activePost.content}</Markdown>
                  </div>

                  {/* Article Tags */}
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-100">
                    {activePost.tags.map((tag, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-semibold font-mono">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Social Sharing Component */}
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <Share2 className="w-4 h-4 text-blue-600" />
                      <span>Share this master article with your network:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => handleShare("facebook")} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer">Facebook</button>
                      <button onClick={() => handleShare("twitter")} className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer">Twitter</button>
                      <button onClick={() => handleShare("whatsapp")} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer">WhatsApp</button>
                      <button onClick={() => handleShare("linkedin")} className="bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer">LinkedIn</button>
                    </div>
                  </div>

                  {/* Related Posts Recommendations */}
                  {relatedPosts.length > 0 && (
                    <div className="space-y-6 pt-6">
                      <h3 className="font-display font-bold text-xl text-slate-900 border-b border-slate-100 pb-3">Related Strategy Insights</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {relatedPosts.map(p => (
                          <motion.div 
                            key={p.id} 
                            onClick={() => { setActivePostSlug(p.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                            whileHover={{ y: -4, borderColor: "#bfdbfe" }}
                            className="bg-slate-50 border border-slate-100 p-5 rounded-2xl cursor-pointer transition-all space-y-3"
                          >
                            <span className="text-[10px] font-mono text-blue-600 font-bold uppercase">{p.category}</span>
                            <h4 className="font-display font-bold text-base text-slate-900 line-clamp-2 hover:text-blue-600 transition-colors">{p.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold font-mono">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{p.readingTime}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Comments Segment */}
                  <div className="space-y-8 pt-8">
                    <h3 className="font-display font-bold text-2xl text-slate-900 border-b border-slate-100 pb-4">
                      Discussion ({activePost.comments.length})
                    </h3>

                    {/* List of comments */}
                    <div className="space-y-4">
                      {activePost.comments.map((comm) => (
                        <div key={comm.id} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-2">
                          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 font-mono">
                            <span className="text-slate-900 font-bold flex items-center gap-1.5">
                              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-mono font-bold uppercase">
                                {comm.author.charAt(0)}
                              </div>
                              <span>{comm.author}</span>
                            </span>
                            <span>{new Date(comm.createdAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed pl-7">
                            {comm.text}
                          </p>
                        </div>
                      ))}

                      {activePost.comments.length === 0 && (
                        <p className="text-sm text-slate-400 italic pl-2">No comments published yet. Be the first to start the conversation!</p>
                      )}
                    </div>

                    {/* Comment Form */}
                    <form onSubmit={handleCommentSubmit} className="space-y-4 bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Join the Discussion</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          value={commentAuthor}
                          onChange={(e) => setCommentAuthor(e.target.value)}
                          placeholder="Your Name"
                          required
                          className="w-full bg-white border border-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <textarea
                        rows={4}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Write your constructive thoughts..."
                        required
                        className="w-full bg-white border border-slate-200 text-sm p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <span>Publish Comment</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>

                      {commentSuccess && (
                        <p className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 mt-2">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Thank you! Your comment was published.</span>
                        </p>
                      )}
                    </form>
                  </div>

                </article>

                {/* Right Widget Sidebar */}
                <aside className="lg:col-span-4 space-y-8 sticky top-24">
                  
                  {/* Dynamic Table of Contents (TOC) */}
                  {tableOfContents.length > 0 && (
                    <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-4 shadow-sm">
                      <h4 className="font-display font-bold text-sm uppercase tracking-wide text-slate-800 border-b border-slate-200/60 pb-3">
                        Table of Contents
                      </h4>
                      <nav className="space-y-2.5 text-xs text-slate-500 font-medium">
                        {tableOfContents.map((head, idx) => (
                          <div 
                            key={idx} 
                            className={`hover:text-blue-600 cursor-pointer transition-colors leading-normal ${
                              head.level === 1 ? "font-bold text-slate-800" : head.level === 2 ? "pl-3 text-slate-600" : "pl-6 text-slate-400"
                            }`}
                          >
                            • {head.text}
                          </div>
                        ))}
                      </nav>
                    </div>
                  )}

                  {/* Author Profile Panel */}
                  <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-4 shadow-sm text-center">
                    <div className="w-20 h-20 rounded-2xl bg-slate-200 mx-auto overflow-hidden border-2 border-blue-500 relative shadow-sm">
                      <img
                        src={activePost.author.avatar}
                        alt={activePost.author.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-slate-900 text-base">{activePost.author.name}</h4>
                      <p className="text-[10px] font-mono text-blue-600 font-extrabold uppercase tracking-widest">{activePost.author.role}</p>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed px-2">
                      MD TAHMID ISLAM publishes continuous data analyses, performance tips, and web architecture strategies to support online client scaling.
                    </p>
                  </div>

                  {/* Widget Newsletter Subscription */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl text-white space-y-4 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
                    <h4 className="font-display font-bold text-base text-white">Subscribe to TDS Digest</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Join dynamic business leaders globally to obtain exclusive digital marketing optimization parameters.
                    </p>

                    <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-2">
                      <input
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="Your email address"
                        required
                        className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-xs px-3 py-2.5 rounded-xl focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        Subscribe Now
                      </button>
                    </form>

                    {newsletterSuccess && (
                      <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5 mt-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Subscribed successfully!</span>
                      </p>
                    )}
                  </div>

                  {/* Navigation Back Panel */}
                  <button
                    onClick={handleBackToBlog}
                    className="w-full border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs py-3.5 rounded-xl transition-colors cursor-pointer"
                  >
                    ← Return to Blog Home
                  </button>
                </aside>

              </div>
            </div>
          </motion.div>
        ) : (
          /* --- BLOG LISTINGS VIEW (FADE CONTRAST) --- */
          <motion.div
            key="blog-catalog"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 25 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="py-12 sm:py-16"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              
              {/* Header Title */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-xl mx-auto space-y-3"
              >
                <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">TDS DIGITAL SOCIAL STREAM</span>
                <h1 className="font-display font-extrabold text-3xl text-slate-900 tracking-tight">
                  TDS Social Hub & Insights
                </h1>
                <p className="text-xs sm:text-sm text-slate-500">
                  Read dynamic strategy updates, digital engineering blueprints, and exclusive insights shared directly by founder MD TAHMID ISLAM and our agency team.
                </p>
              </motion.div>

              {/* Search & Filtering bar */}
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-y border-slate-100 py-5">
                {/* Categories Selector */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setSelectedTag(null); }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                        selectedCategory === cat && !selectedTag
                          ? "bg-slate-900 text-white"
                          : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Search Box */}
                <div className="relative w-full md:w-72">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search posts..."
                    className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
                </div>
              </div>

              {/* SOCIAL POST COMPOSER */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-55 border border-slate-200/80 bg-slate-50 p-5 rounded-3xl space-y-4 shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <img 
                      src="https://plain-apac-prod-public.komododecks.com/202607/18/kHE3WSMppcOsEJ3DcVTD/image.jpg" 
                      alt="MD TAHMID ISLAM" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newPostContent}
                      onChange={(e) => {
                        setNewPostContent(e.target.value);
                        if (!composerOpen) setComposerOpen(true);
                      }}
                      placeholder="What is on your mind today, Tahmid? Publish an update, guide, or optimization tactic..."
                      rows={composerOpen ? 4 : 2}
                      className="w-full bg-white border border-slate-200 text-xs sm:text-sm p-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all placeholder-slate-400 text-slate-800"
                    />
                  </div>
                </div>

                {composerOpen ? (
                  <motion.form 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    onSubmit={handleCreatePostSubmit}
                    className="space-y-4 border-t border-slate-200/60 pt-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Post Title */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Post Title / Hook</label>
                        <input
                          type="text"
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="e.g. Scaling Facebook Ads in 2026"
                          className="w-full bg-white border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      {/* Category */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Post Category</label>
                        <select
                          value={newPostCategory}
                          onChange={(e) => setNewPostCategory(e.target.value)}
                          className="w-full bg-white border border-slate-200 text-xs px-3 py-2.5 rounded-xl focus:outline-none"
                        >
                          <option value="Marketing">Marketing Strategy</option>
                          <option value="Technology">Technology & Web</option>
                          <option value="Creative">Creative Systems</option>
                          <option value="Updates">Agency Updates</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Image URL attachment */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-slate-400 flex justify-between">
                          <span>Media / Attachment Image URL</span>
                          <button
                            type="button"
                            onClick={() => setNewPostImage("https://plain-apac-prod-public.komododecks.com/202607/18/kHE3WSMppcOsEJ3DcVTD/image.jpg")}
                            className="text-blue-600 hover:underline hover:text-blue-800 font-bold tracking-normal cursor-pointer"
                          >
                            Use Portrait Preset
                          </button>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={newPostImage}
                            onChange={(e) => setNewPostImage(e.target.value)}
                            placeholder="Paste image link, or use preset..."
                            className="w-full bg-white border border-slate-200 text-xs pl-8 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                          />
                          <ImageIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
                        </div>
                      </div>

                      {/* Custom Tags */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Hash Tags (comma separated)</label>
                        <input
                          type="text"
                          value={newPostTags}
                          onChange={(e) => setNewPostTags(e.target.value)}
                          placeholder="e.g. Scaling, Growth, Blueprints"
                          className="w-full bg-white border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Author Name */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Author Name</label>
                        <input
                          type="text"
                          value={newPostAuthor}
                          onChange={(e) => setNewPostAuthor(e.target.value)}
                          placeholder="MD TAHMID ISLAM"
                          className="w-full bg-white border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      {/* Author Role */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-slate-400">Author Designation</label>
                        <input
                          type="text"
                          value={newPostRole}
                          onChange={(e) => setNewPostRole(e.target.value)}
                          placeholder="Founder & Brand Strategist"
                          className="w-full bg-white border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setComposerOpen(false)}
                        className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/15 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Publish Update</span>
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <div className="flex justify-between items-center pt-1 text-xs font-semibold text-slate-400">
                    <button 
                      onClick={() => setComposerOpen(true)}
                      className="flex items-center gap-2 hover:text-slate-600 cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4 text-emerald-500" />
                      <span>Attach Photo Preset</span>
                    </button>
                    <button 
                      onClick={() => setComposerOpen(true)}
                      className="flex items-center gap-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Write Strategy Post</span>
                    </button>
                  </div>
                )}

                {composerSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 pt-1"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Post published successfully and added to feed timeline!</span>
                  </motion.div>
                )}
              </motion.div>

              {/* TIMELINE SOCIAL FEED */}
              <div className="space-y-6">
                {filteredPosts.map((post, idx) => {
                  const isCommentsOpen = openCommentsPostId === post.id;
                  const isLinkCopied = copiedPostId === post.id;
                  const authorAvatar = post.author.name === "MD TAHMID ISLAM"
                    ? "https://plain-apac-prod-public.komododecks.com/202607/18/kHE3WSMppcOsEJ3DcVTD/image.jpg"
                    : post.author.avatar;

                  return (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-slate-200 transition-all duration-300"
                    >
                      {/* CARD HEADER */}
                      <div className="p-5 flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-slate-50 border border-slate-100 overflow-hidden shrink-0">
                            <img
                              src={authorAvatar}
                              alt={post.author.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-bold text-sm text-slate-900">{post.author.name}</h3>
                              {post.author.name === "MD TAHMID ISLAM" && (
                                <span className="bg-blue-100 text-blue-700 text-[8px] font-mono px-1 rounded font-extrabold uppercase tracking-wide">FOUNDER</span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium">{post.author.role}</p>
                            <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                              {new Date(post.createdAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                        </div>

                        {/* Category Badge */}
                        <span className="bg-slate-100 text-slate-700 text-[9px] font-mono font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {post.category}
                        </span>
                      </div>

                      {/* CARD CONTENT */}
                      <div className="px-5 pb-4 space-y-3.5">
                        <div className="space-y-1">
                          <h2 
                            onClick={() => { setActivePostSlug(post.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                            className="font-display font-extrabold text-base text-slate-900 hover:text-blue-600 transition-colors cursor-pointer tracking-tight"
                          >
                            {post.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {post.summary}
                          </p>
                        </div>

                        {/* Expand Link */}
                        <div className="text-xs">
                          <button
                            onClick={() => { setActivePostSlug(post.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                            className="text-blue-600 hover:text-blue-800 font-bold hover:underline cursor-pointer flex items-center gap-0.5"
                          >
                            <span>Read full analysis article</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Cover Image */}
                        {post.coverImage && (
                          <div 
                            onClick={() => { setActivePostSlug(post.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                            className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 cursor-pointer relative group"
                          >
                            <img
                              src={post.coverImage}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        {/* Post Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {post.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[10px] font-mono text-slate-400 font-semibold bg-slate-50 px-2 py-0.5 rounded">
                              #{tag.replace(/\s+/g, "")}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* CARD INTERACTIONS ACTION BAR */}
                      <div className="px-5 py-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500 font-semibold">
                        <div className="flex items-center gap-4">
                          {/* LIKE BUTTON */}
                          <button
                            onClick={() => onLikePost && onLikePost(post.id)}
                            className="flex items-center gap-1.5 hover:text-red-500 transition-colors cursor-pointer group"
                          >
                            <motion.span whileTap={{ scale: 1.4 }} className="inline-block">
                              <Heart className={`w-4 h-4 ${post.likes > 0 ? "fill-red-500 text-red-500" : "text-slate-400 group-hover:text-red-500"}`} />
                            </motion.span>
                            <span>{post.likes} Likes</span>
                          </button>

                          {/* COMMENTS BUTTON */}
                          <button
                            onClick={() => setOpenCommentsPostId(isCommentsOpen ? null : post.id)}
                            className={`flex items-center gap-1.5 hover:text-blue-600 transition-colors cursor-pointer ${isCommentsOpen ? "text-blue-600" : ""}`}
                          >
                            <MessageSquare className="w-4 h-4 text-slate-400" />
                            <span>{post.comments.length} Comments</span>
                          </button>
                        </div>

                        {/* SHARE (COPY LINK) */}
                        <button
                          onClick={() => triggerCopyLink(post.id, post.slug)}
                          className="flex items-center gap-1.5 hover:text-slate-800 transition-colors cursor-pointer"
                        >
                          <Share2 className="w-4 h-4 text-slate-400" />
                          <span>{isLinkCopied ? "Copied!" : "Share Link"}</span>
                        </button>
                      </div>

                      {/* COLLAPSED INLINE COMMENTS DRAWER */}
                      <AnimatePresence>
                        {isCommentsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t border-slate-100 bg-slate-50/50 rounded-b-3xl overflow-hidden"
                          >
                            <div className="p-5 space-y-4">
                              {/* Comment Form */}
                              <form onSubmit={(e) => handleSocialCommentSubmit(post.id, e)} className="space-y-2.5 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm">
                                <h4 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Leave a thought</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  <input
                                    type="text"
                                    required
                                    value={socialCommentAuthor}
                                    onChange={(e) => setSocialCommentAuthor(e.target.value)}
                                    placeholder="Your Name"
                                    className="sm:col-span-1 bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl focus:outline-none"
                                  />
                                  <input
                                    type="text"
                                    required
                                    value={socialCommentText}
                                    onChange={(e) => setSocialCommentText(e.target.value)}
                                    placeholder="Add a constructive comment..."
                                    className="sm:col-span-2 bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-xl focus:outline-none"
                                  />
                                </div>
                                <div className="flex justify-end pt-1">
                                  <button
                                    type="submit"
                                    className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                                  >
                                    <Send className="w-3 h-3" />
                                    <span>Comment</span>
                                  </button>
                                </div>
                              </form>

                              {/* Comment List */}
                              <div className="space-y-2.5">
                                {post.comments.length > 0 ? (
                                  post.comments.map((comm) => (
                                    <div key={comm.id} className="text-xs bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex gap-2.5">
                                      <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center shrink-0 text-[10px] border border-blue-100">
                                        {comm.author.slice(0, 2).toUpperCase()}
                                      </div>
                                      <div className="space-y-0.5">
                                        <div className="flex items-center gap-2">
                                          <span className="font-bold text-slate-800">{comm.author}</span>
                                          <span className="text-[9px] text-slate-400 font-mono">
                                            {new Date(comm.createdAt).toLocaleDateString()}
                                          </span>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed">{comm.text}</p>
                                      </div>
                                    </div>
                                  ))
                                ) : (
                                  <p className="text-center text-[11px] text-slate-400 py-2">No comment threads active. Be the first to add your perspective!</p>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  );
                })}
              </div>

              {/* Empty State */}
              {filteredPosts.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center max-w-sm mx-auto space-y-4"
                >
                  <Bookmark className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-lg font-bold text-slate-800">No Updates Found</h3>
                  <p className="text-xs text-slate-500">We couldn't locate any dynamic social updates matching your selected categories.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
