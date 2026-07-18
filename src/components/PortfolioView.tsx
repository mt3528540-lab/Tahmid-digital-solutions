import React, { useState } from "react";
import { Filter, Eye, ArrowUpRight, Check, X, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { INITIAL_PROJECTS } from "../data";
import { Project } from "../types";

export default function PortfolioView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ["All", "Digital Marketing", "Website Design & Development", "Graphics Design", "Video Editing"];

  const filteredProjects = selectedCategory === "All"
    ? INITIAL_PROJECTS
    : INITIAL_PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">TDS PORTFOLIO</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Our Proven Success Stories
          </h1>
          <p className="text-sm text-slate-600">
            Explore our recent client implementations spanning local startups and global enterprises. We turn strategic goals into high-converting, premium realities.
          </p>
        </motion.div>

        {/* Categories Filtering tabs with sliding background pill */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto bg-slate-50 p-2.5 rounded-full border border-slate-100/80">
          <LayoutGroup id="categories-filter">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer z-10 ${
                    isActive ? "text-white" : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-blue-600 rounded-full -z-10 shadow-md shadow-blue-600/10"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </LayoutGroup>
        </div>

        {/* Project Gallery Grid */}
        <LayoutGroup id="projects-grid">
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 min-h-[300px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                >
                  <div className="aspect-[16/10] w-full relative overflow-hidden p-[2.5px] rounded-t-3xl">
                    {/* Rotating glowing border stroke */}
                    <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#2563eb,#06b6d4,#4f46e5,#3b82f6,#2563eb)] animate-[spin_4s_linear_infinite]" />
                    
                    <div className="relative w-full h-full overflow-hidden rounded-t-[21px] bg-slate-200">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                        <div className="bg-white text-slate-900 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <Eye className="w-4 h-4" />
                          <span>View Project Details</span>
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-slate-900 px-3 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-sm z-10">
                        {project.category}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-3 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-blue-600 font-extrabold uppercase tracking-widest">{project.clientName}</p>
                      <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="bg-slate-200/55 text-slate-600 px-2.5 py-1 rounded-md text-[10px] font-semibold font-mono">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="bg-slate-200/55 text-slate-600 px-2 py-1 rounded-md text-[10px] font-semibold font-mono">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center max-w-sm mx-auto space-y-4"
          >
            <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No Projects Found</h3>
            <p className="text-xs text-slate-500">We are currently updating our portfolio library. Please check back shortly.</p>
          </motion.div>
        )}

        {/* Detailed Project Modal with entrance overlay */}
        <AnimatePresence>
          {activeProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.45 }}
                className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm text-slate-700 hover:text-slate-900 p-2 rounded-full shadow border border-slate-100 cursor-pointer animate-none"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="aspect-[16/9] w-full relative overflow-hidden p-[2.5px] rounded-t-3xl">
                  {/* Rotating glowing border stroke */}
                  <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#2563eb,#06b6d4,#4f46e5,#3b82f6,#2563eb)] animate-[spin_4s_linear_infinite]" />
                  
                  <div className="relative w-full h-full overflow-hidden rounded-t-[21px] bg-slate-200">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-sm">
                        {activeProject.category}
                      </span>
                      <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mt-3 shadow-text">
                        {activeProject.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Meta details */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs text-slate-500 font-medium">
                    <div>
                      <span className="block text-[10px] uppercase font-mono text-slate-400 font-semibold">Client Name</span>
                      <span className="text-slate-800 font-bold mt-1 block">{activeProject.clientName}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-mono text-slate-400 font-semibold">Location</span>
                      <span className="text-slate-800 font-bold mt-1 block">{activeProject.location}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-mono text-slate-400 font-semibold">Completed</span>
                      <span className="text-slate-800 font-bold mt-1 block">{activeProject.completedAt}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-mono text-slate-400 font-semibold">Preview Link</span>
                      {activeProject.liveUrl ? (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          referrerPolicy="no-referrer"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline font-bold mt-1 flex items-center gap-1"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-slate-400 mt-1 block italic font-semibold">Confidential NDA</span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-3">
                    <h4 className="font-display font-semibold text-lg text-slate-900 border-b border-slate-100 pb-2">
                      Project Overview
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Work Scope Checklists */}
                  <div className="space-y-4">
                    <h4 className="font-display font-semibold text-lg text-slate-900 border-b border-slate-100 pb-2">
                      Work Scope & Technical Accomplishments
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 font-medium">
                      {activeProject.scope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech specifications */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">Engineered with:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-mono font-bold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
