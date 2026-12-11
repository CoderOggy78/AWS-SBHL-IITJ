"use client";

import React, { useState } from "react";
import {
  FREE_CERTIFICATIONS_DATA,
  CERTIFICATION_CATEGORIES,
} from "@/data/certifications";
import { Search, ExternalLink, Clock } from "lucide-react";
import { StudioTile, StudioCornerCluster, StudioRibbon } from "@/components/studio/StudioMarks";

export const CleanCertifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCerts = FREE_CERTIFICATIONS_DATA.filter((cert) => {
    const matchesCat =
      selectedCategory === "All" || cert.category === selectedCategory;
    const matchesQuery =
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const getLevelDot = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-[#6BE63E]";
      case "Intermediate":
        return "bg-[#007BFF]";
      case "Advanced":
        return "bg-[#FF5A00]";
      default:
        return "bg-neutral-400";
    }
  };

  return (
    <section id="certifications" className="bg-black scroll-mt-16">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <StudioTile color="blue" glyph="ring-4" size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                05 // 100 Free Cloud Credentials
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Free Official AWS Badges & Certifications
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              Earn globally recognized cloud credentials from AWS Skill Builder, AWS Educate,
              and leading academic partners without exam fees.
            </p>
          </div>
          <StudioCornerCluster variant="b" />
        </div>

        {/* Filter categories & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-0 overflow-x-auto max-w-full min-w-0 no-scrollbar border border-[#262626] bg-[#0a0a0a]">
            {CERTIFICATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 text-xs font-mono font-medium whitespace-nowrap transition-colors border-r last:border-r-0 border-[#262626] cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#6BE63E] text-black font-semibold"
                    : "text-neutral-400 hover:bg-[#141414] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search badges (ML, Security, Cloud)"
              className="w-full bg-[#0a0a0a] border border-[#262626] pl-10 pr-4 py-2.5 text-xs font-mono text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
            />
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
          {filteredCerts.slice(0, 9).map((cert) => (
            <div
              key={cert.id}
              className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 flex flex-col justify-between hover:bg-[#101010] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono text-neutral-400 font-medium">
                    {cert.provider}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-medium border border-[#262626] bg-black text-neutral-300">
                    <span className={`w-1.5 h-1.5 ${getLevelDot(cert.level)}`} />
                    {cert.level}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-white mb-2 leading-snug">
                  {cert.title}
                </h3>

                <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed mb-5">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#262626]">
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-4 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{cert.duration}</span>
                  </span>
                  <span className="px-2 py-0.5 bg-black text-[10px] text-[#6BE63E] border border-[#262626]">
                    {cert.credentialType}
                  </span>
                </div>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-btn-light text-xs w-full py-2.5 flex items-center justify-center gap-1.5"
                >
                  <span>Start Free Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredCerts.length === 0 && (
          <div className="text-center py-12 border border-t-0 border-[#262626] bg-[#0a0a0a] text-neutral-400 text-xs font-mono">
            No certifications found matching &quot;{searchQuery}&quot;.
          </div>
        )}
      </div>

      {/* Full-Bleed Studio Ribbon Divider */}
      <StudioRibbon label="05 // 100 Free Badges & Certs • IIT Jodhpur" offset={3} />
    </section>
  );
};
