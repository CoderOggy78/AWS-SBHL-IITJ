"use client";

import React, { useState } from "react";
import { AWS_LECTURES, LECTURE_CATEGORIES, AwsLecture } from "@/data/lectures";
import {
  Play,
  Search,
  Clock,
  ExternalLink,
  X,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";
import { StudioTile, StudioCornerCluster, StudioRibbon } from "@/components/studio/StudioMarks";

export const AwsLecturesSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeLecture, setActiveLecture] = useState<AwsLecture | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  const filteredLectures = AWS_LECTURES.filter((lec) => {
    const matchesCat =
      selectedCategory === "All" || lec.category === selectedCategory;
    const matchesQuery =
      lec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  const getCategoryCount = (cat: string) => {
    if (cat === "All") return AWS_LECTURES.length;
    return AWS_LECTURES.filter((l) => l.category === cat).length;
  };

  const getLevelBadge = (level: string) => {
    return "bg-white/5 text-slate-300 border-white/10";
  };

  const getCategoryBadge = (cat: string) => {
    return "bg-white/5 text-slate-300 border-white/10";
  };

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(12);
    setIsExpanded(true);
  };

  return (
    <section id="lectures" className="bg-black scroll-mt-16">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        {/* Section Header */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10 cursor-pointer select-none group"
          title="Click to toggle lecture library"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <StudioTile color="green" glyph="arc" size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                03 // 50 Curated Free YouTube Masterclasses • {isExpanded ? "Expanded" : "Click to Expand"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white flex items-center gap-3">
              <span>Free AWS Video Lectures & Courses</span>
              <span className="inline-flex p-2 bg-[#0a0a0a] border border-[#262626] text-neutral-300 group-hover:border-white transition-colors">
                <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              Master Cloud Computing, DevOps, Cloud Security, System Design, and Generative AI
              with 50 verified full-length YouTube courses and re:Invent masterclasses.
            </p>
          </div>
          <StudioCornerCluster variant="c" />
        </div>

        {/* Menu Bar Control */}
        <div className="bg-[#0a0a0a] border border-[#262626] p-3 mb-8">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Category Menu Bar Tabs */}
            <div className="flex items-center gap-0 overflow-x-auto w-full lg:w-auto no-scrollbar border border-[#262626] bg-black">
              {LECTURE_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-3.5 py-2 text-xs font-mono font-medium whitespace-nowrap transition-colors flex items-center gap-2 border-r last:border-r-0 border-[#262626] cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-[#6BE63E] text-black font-semibold"
                        : "text-neutral-400 hover:bg-[#141414] hover:text-white"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] font-mono tabular-nums ${
                        isActive ? "text-black/75" : "text-neutral-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input & Expand / Collapse Toggle Button */}
            <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsExpanded(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!isExpanded) setIsExpanded(true);
                  }}
                  placeholder="Search 50 lectures (IAM, Docker)"
                  className="w-full bg-black border border-[#262626] pl-10 pr-4 py-2 text-xs font-mono text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="px-3.5 py-2 text-xs font-mono font-semibold transition-colors flex items-center gap-2 border bg-black hover:bg-[#141414] text-white border-[#262626] cursor-pointer shrink-0"
              >
                <span>{isExpanded ? "Collapse Library" : "Expand 50 Lectures"}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Collapsed State Teaser Banner */}
        {!isExpanded && (
          <div
            onClick={() => setIsExpanded(true)}
            className="p-6 sm:p-8 bg-[#0a0a0a] border border-[#262626] hover:border-white cursor-pointer transition-colors group flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-black border border-[#262626] text-[#6BE63E] flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-semibold text-white">
                  50 Comprehensive AWS Masterclasses Ready to Stream
                </h4>
                <p className="text-xs text-neutral-400 mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono">
                  <span>Cloud Computing (10)</span>
                  <span>•</span>
                  <span>DevOps & Containers (10)</span>
                  <span>•</span>
                  <span>Cloud Security (10)</span>
                  <span>•</span>
                  <span>System Design (10)</span>
                  <span>•</span>
                  <span>Generative AI (10)</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-black bg-[#6BE63E] group-hover:bg-white px-4 py-2.5 transition-colors shrink-0">
              <span>Open 50 Lectures</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* Expanded Lectures Grid */}
        {isExpanded && (
          <div>
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-6 font-mono px-1">
              <span>
                Showing {Math.min(visibleCount, filteredLectures.length)} of {filteredLectures.length} courses in &ldquo;{selectedCategory}&rdquo;
              </span>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-neutral-300 hover:text-white font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Collapse Library</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
              {filteredLectures.slice(0, visibleCount).map((lec) => (
                <div
                  key={lec.id}
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] flex flex-col justify-between hover:bg-[#101010] transition-colors group overflow-hidden"
                >
                  {/* Thumbnail Container */}
                  <div
                    onClick={() => setActiveLecture(lec)}
                    className="relative aspect-video bg-black overflow-hidden cursor-pointer border-b border-[#262626]"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${lec.youtubeId}/hqdefault.jpg`}
                      alt={lec.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="w-11 h-11 bg-[#6BE63E] text-black flex items-center justify-center">
                        <Play className="w-4 h-4 fill-black ml-0.5" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-black/90 text-white border border-[#262626] font-mono text-[10px] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#6BE63E]" />
                      <span>{lec.duration}</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-medium border bg-black text-neutral-300 border-[#262626]">
                          {lec.category}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-mono font-medium border bg-black text-[#6BE63E] border-[#262626]">
                          {lec.level}
                        </span>
                      </div>

                      <h3
                        onClick={() => setActiveLecture(lec)}
                        className="text-base font-semibold text-white line-clamp-2 cursor-pointer mb-1.5"
                      >
                        {lec.title}
                      </h3>

                      <div className="text-xs text-neutral-400 font-mono mb-3">
                        {lec.channel} • {lec.instructor}
                      </div>

                      <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed mb-4">
                        {lec.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {lec.topics.slice(0, 3).map((topic, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] text-slate-300 border border-white/10"
                          >
                            {topic}
                          </span>
                        ))}
                        {lec.topics.length > 3 && (
                          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-slate-400">
                            +{lec.topics.length - 3}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => setActiveLecture(lec)}
                        className="ag-btn-light text-xs w-full py-2 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Free Lecture</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {filteredLectures.length > visibleCount && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="ag-btn-black text-xs sm:text-sm px-8 py-3 cursor-pointer transition-colors"
                >
                  <span>Load More Lectures ({filteredLectures.length - visibleCount} remaining)</span>
                </button>
              </div>
            )}

            {/* Bottom Collapse Button */}
            <div className="mt-12 text-center">
              <button
                onClick={() => {
                  setIsExpanded(false);
                  document.getElementById("lectures")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="ag-btn-light text-xs sm:text-sm px-6 py-2.5 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Collapse Lecture Library</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Video Player Modal */}
        {activeLecture && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div className="relative w-full max-w-4xl bg-[#0a0a0a] overflow-hidden shadow-2xl border border-[#262626] flex flex-col max-h-[92vh]">
              {/* Modal Topbar */}
              <div className="px-6 py-4 border-b border-[#262626] flex items-center justify-between bg-black">
                <div className="flex items-center gap-2.5 truncate pr-4">
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-medium border bg-[#0a0a0a] text-[#6BE63E] border-[#262626]">
                    {activeLecture.category}
                  </span>
                  <span className="text-sm font-semibold text-white truncate">
                    {activeLecture.title}
                  </span>
                </div>
                <button
                  onClick={() => setActiveLecture(null)}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-[#141414] border border-transparent hover:border-[#262626] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* YouTube Iframe Embed */}
              <div className="relative aspect-video w-full bg-black border-b border-[#262626]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeLecture.youtubeId}?autoplay=1&rel=0`}
                  title={activeLecture.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* Modal Bottom Information */}
              <div className="p-6 overflow-y-auto space-y-4 bg-[#0a0a0a]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {activeLecture.title}
                    </h4>
                    <p className="text-xs text-neutral-400 font-mono mt-0.5">
                      Lecturer: <span className="text-[#6BE63E]">{activeLecture.instructor}</span> • {activeLecture.channel} • {activeLecture.duration}
                    </p>
                  </div>

                  <a
                    href={`https://www.youtube.com/watch?v=${activeLecture.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ag-btn-light text-xs px-4 py-2 shrink-0 inline-flex items-center gap-1.5"
                  >
                    <span>Open in YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {activeLecture.description}
                </p>

                <div>
                  <div className="text-xs font-mono text-neutral-400 font-semibold mb-2">
                    Key Topics Covered
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeLecture.topics.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-mono bg-black text-neutral-300 border border-[#262626]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-Bleed Studio Ribbon Divider */}
      <StudioRibbon label="03 // 50 Free AWS Lectures • IIT Jodhpur" offset={6} />
    </section>
  );
};
