"use client";

import React, { useState } from "react";
import { TEAM_MEMBERS } from "@/data/team";
import {
  Users,
  ShieldCheck,
  Code,
  Share2,
  Search,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { StudioTile, StudioCornerCluster, StudioRibbon } from "@/components/studio/StudioMarks";

export const CleanTeamDirectory: React.FC<{ defaultExpanded?: boolean }> = ({
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "All", label: "All Members", count: TEAM_MEMBERS.length, icon: Users },
    {
      id: "Leadership",
      label: "Leadership & Advisory",
      count: TEAM_MEMBERS.filter((m) => m.category === "Leadership").length,
      icon: ShieldCheck,
    },
    {
      id: "Community Management",
      label: "Community Management",
      count: TEAM_MEMBERS.filter((m) => m.category === "Community Management").length,
      icon: Users,
    },
    {
      id: "Technical",
      label: "Technical Team",
      count: TEAM_MEMBERS.filter((m) => m.category === "Technical").length,
      icon: Code,
    },
    {
      id: "Social Media & Management",
      label: "Social Media",
      count: TEAM_MEMBERS.filter((m) => m.category === "Social Media & Management").length,
      icon: Share2,
    },
  ];

  const filteredMembers = TEAM_MEMBERS.filter((member) => {
    const matchesCategory =
      selectedCategory === "All" || member.category === selectedCategory;
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.focusAreas.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getTierBadge = (tier?: string) => {
    return "bg-white/5 text-slate-300 border-white/10";
  };

  const getAvatarBg = (cat: string) => {
    return "bg-slate-800 text-slate-200 border border-white/10";
  };

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    setIsExpanded(true);
  };

  return (
    <section id="directory" className="bg-black scroll-mt-16">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        {/* Section Header */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10 cursor-pointer select-none group"
          title="Click to toggle team directory"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <StudioTile color="green" glyph="cross" size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                06 // Core Directory (2026–27) • {isExpanded ? "Expanded" : "Click to Expand"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white flex items-center gap-3">
              <span>Leadership & Team Directory</span>
              <span className="inline-flex p-2 bg-[#0a0a0a] border border-[#262626] text-neutral-300 group-hover:border-white transition-colors">
                <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              Meet the 17 student organizers, technical builders, and creative leads spearheading
              the chapter at IIT Jodhpur.
            </p>
          </div>
          <StudioCornerCluster variant="c" />
        </div>

        {/* Category Filters, Search & Expand Controls */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 bg-[#0a0a0a] p-3 border border-[#262626]">
          {/* Category Tabs */}
          <div className="flex items-center gap-0 overflow-x-auto w-full lg:w-auto no-scrollbar border border-[#262626] bg-black">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`px-3.5 py-2 text-xs font-mono font-medium whitespace-nowrap transition-colors flex items-center gap-2 border-r last:border-r-0 border-[#262626] cursor-pointer shrink-0 ${
                    isActive
                      ? "bg-[#6BE63E] text-black font-semibold"
                      : "text-neutral-400 hover:bg-[#141414] hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                  <span className={`text-[10px] tabular-nums ${isActive ? "text-black/75" : "text-neutral-500"}`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search bar & Expand / Collapse Toggle Button */}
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
                placeholder="Search member or focus"
                className="w-full bg-black border border-[#262626] pl-10 pr-4 py-2 text-xs font-mono text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-3.5 py-2 text-xs font-mono font-semibold transition-colors flex items-center gap-2 border bg-black hover:bg-[#141414] text-white border-[#262626] cursor-pointer shrink-0"
            >
              <span>{isExpanded ? "Collapse" : "Expand Roster"}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* Collapsed State Teaser Banner */}
        {!isExpanded && (
          <div
            onClick={() => setIsExpanded(true)}
            className="p-6 sm:p-8 bg-[#0a0a0a] border border-[#262626] hover:border-white cursor-pointer transition-colors group flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="flex -space-x-1 overflow-hidden shrink-0">
                {[
                  { init: "VB", bg: "bg-[#FF5A00]" },
                  { init: "AD", bg: "bg-white" },
                  { init: "QA", bg: "bg-[#A855F7]" },
                  { init: "BS", bg: "bg-[#007BFF]" },
                  { init: "RW", bg: "bg-[#FF3B8B]" },
                ].map((item) => (
                  <div
                    key={item.init}
                    className={`w-10 h-10 ${item.bg} text-black flex items-center justify-center font-semibold text-xs font-mono border border-black`}
                  >
                    {item.init}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-semibold text-white">
                  All 17 Members & Team Leads at IIT Jodhpur
                </h4>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Leadership (2) • Community (5) • Technical (5) • Social Media (5)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-black bg-[#6BE63E] group-hover:bg-white px-4 py-2.5 transition-colors shrink-0">
              <span>View Full Directory</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* Expanded Member Cards Grid */}
        {isExpanded && (
          <div>
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-6 font-mono px-1">
              <span>Showing {filteredMembers.length} of {TEAM_MEMBERS.length} members ({selectedCategory})</span>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-neutral-300 hover:text-white font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Collapse Roster</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
              {filteredMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 flex flex-col justify-between hover:bg-[#101010] transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 flex items-center justify-center font-semibold text-sm font-mono bg-black text-[#6BE63E] border border-[#262626]">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>

                      <span className="px-2.5 py-1 text-[11px] font-mono font-medium border bg-black text-neutral-300 border-[#262626]">
                        {member.tier || "Core Team"}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {member.name}
                    </h3>
                    <div className="text-xs font-medium text-[#6BE63E] font-mono mt-0.5">
                      {member.role}
                    </div>
                    <div className="text-[11px] text-neutral-400 font-mono mt-0.5">
                      {member.department || member.category}
                    </div>

                    {member.bio && (
                      <p className="mt-3 text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                        {member.bio}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#262626]">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {member.focusAreas.slice(0, 3).map((focus, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-slate-300 border border-white/10"
                        >
                          {focus}
                        </span>
                      ))}
                      {member.focusAreas.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/5 text-slate-400">
                          +{member.focusAreas.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="truncate text-[11px] font-mono">
                        {member.institute.replace("Indian Institute of Technology", "IIT")}
                      </span>
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                          title={member.email}
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Collapse Button */}
            <div className="mt-12 text-center">
              <button
                onClick={() => {
                  setIsExpanded(false);
                  document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="ag-btn-light text-xs sm:text-sm px-6 py-2.5 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Collapse Directory</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Full-Bleed Studio Ribbon Divider */}
      <StudioRibbon label="06 // 17 Core Builders • IIT Jodhpur" offset={5} />
    </section>
  );
};
