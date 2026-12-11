"use client";

import React, { useState } from "react";
import { RESEARCH_PAPERS, ResearchPaper } from "@/data/researchPapers";
import {
  Terminal,
  ExternalLink,
  Copy,
  Check,
  Search,
  Layers,
  Cpu,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { StudioTile, StudioCornerCluster, StudioRibbon } from "@/components/studio/StudioMarks";

export const CloudResearchPapers: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPapers = RESEARCH_PAPERS.filter((paper) => {
    const matchesLevel =
      selectedLevel === "All" || paper.level === selectedLevel;
    const matchesQuery =
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.awsServices.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesLevel && matchesQuery;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 2000);
  };

  const getLevelDot = (level: ResearchPaper["level"]) => {
    switch (level) {
      case "Foundations":
        return "bg-[#6BE63E]";
      case "Intermediate":
        return "bg-[#007BFF]";
      case "Expert":
        return "bg-[#FF5A00]";
    }
  };

  return (
    <section id="research" className="bg-black scroll-mt-16">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <StudioTile color="purple" glyph="metaball-diag" size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                04 // Distributed Systems & Cloud Papers • Level 100–400
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Seminal Research Papers for Cloud Builders
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              Peer-reviewed literature behind Amazon Dynamo, Firecracker microVMs, Aurora, and
              Bedrock AI agents—paired with interactive CLI labs.
            </p>
          </div>
          <StudioCornerCluster variant="a" />
        </div>

        {/* Controls: Level Switcher & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          {/* Level Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-0 border border-[#262626] bg-[#0a0a0a] w-full md:w-auto">
            {["All", "Foundations", "Intermediate", "Expert"].map((level) => {
              const count =
                level === "All"
                  ? RESEARCH_PAPERS.length
                  : RESEARCH_PAPERS.filter((p) => p.level === level).length;
              return (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2.5 text-xs font-mono font-medium transition-colors cursor-pointer border-r last:border-r-0 border-[#262626] ${
                    selectedLevel === level
                      ? "bg-[#6BE63E] text-black font-semibold"
                      : "text-neutral-400 hover:text-white hover:bg-[#141414]"
                  }`}
                >
                  <span>{level === "All" ? "All Papers" : level}</span>
                  <span
                    className={`ml-2 text-[11px] tabular-nums ${
                      selectedLevel === level ? "text-black/75" : "text-neutral-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search papers, topics, AWS"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs font-mono bg-[#0a0a0a] border border-[#262626] text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
            />
          </div>
        </div>

        {/* Papers Grid */}
        <div className="space-y-6">
          {filteredPapers.map((paper) => {
            const isCopied = copiedId === paper.id;
            return (
              <div
                key={paper.id}
                className="p-6 sm:p-8 bg-[#0a0a0a] border border-[#262626] hover:border-[#404040] transition-colors flex flex-col lg:flex-row gap-8 items-start"
              >
                {/* Left Side: Paper Details & Key Insights */}
                <div className="flex-1 space-y-4">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-medium border border-[#262626] bg-black text-white">
                      <span className={`w-1.5 h-1.5 ${getLevelDot(paper.level)}`} />
                      {paper.levelCode} • {paper.level}
                    </span>
                    <span className="px-2.5 py-1 text-xs font-mono bg-black border border-[#262626] text-neutral-400">
                      {paper.venue} ({paper.year})
                    </span>
                    {paper.awsServices.map((svc) => (
                      <span
                        key={svc}
                        className="px-2 py-1 text-[11px] font-mono bg-black text-neutral-300 border border-[#262626]"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>

                  {/* Title & Authors */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                      {paper.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-400 font-mono">
                      By {paper.authors}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {paper.summary}
                  </p>

                  {/* Key Takeaways */}
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-mono font-semibold text-neutral-300 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#A855F7]" />
                      Core Architecture Principles
                    </div>
                    <ul className="space-y-1.5">
                      {paper.keyInsights.map((insight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-neutral-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#6BE63E] shrink-0 mt-0.5" />
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* PDF Download Button */}
                  <div className="pt-2">
                    <a
                      href={paper.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-4 py-2 bg-black hover:bg-[#141414] text-neutral-200 hover:text-white border border-[#262626] hover:border-white transition-colors cursor-pointer"
                    >
                      <Terminal className="w-3.5 h-3.5 text-[#A855F7]" />
                      <span>Read Original Whitepaper (PDF)</span>
                      <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
                    </a>
                  </div>
                </div>

                {/* Right Side: Hands-On Terminal CLI Lab */}
                <div className="w-full lg:w-[480px] shrink-0 bg-black border border-[#262626] overflow-hidden">
                  {/* Terminal Header */}
                  <div className="px-4 py-2.5 bg-[#0a0a0a] border-b border-[#262626] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-[#FF5A00]" />
                        <div className="w-2 h-2 bg-[#6BE63E]" />
                        <div className="w-2 h-2 bg-[#007BFF]" />
                      </div>
                      <span className="text-[11px] font-mono text-neutral-400 ml-2 flex items-center gap-1.5">
                        <Terminal className="w-3 h-3 text-[#6BE63E]" />
                        terminal lab
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopy(paper.id, paper.cliSnippet.command)}
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 bg-[#0a0a0a] hover:bg-[#1a1a1a] text-neutral-300 border border-[#262626] transition-colors cursor-pointer"
                      title="Copy CLI command"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3 text-[#6BE63E]" />
                          <span className="text-[#6BE63E]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-4 space-y-3 font-mono text-xs">
                    <div>
                      <div className="text-[11px] text-neutral-300 font-semibold mb-1.5">
                        # {paper.cliSnippet.title}
                      </div>
                      <pre className="p-3 bg-[#0a0a0a] border border-[#262626] text-[#6BE63E] overflow-x-auto text-[11px] leading-relaxed select-all">
                        <code>{paper.cliSnippet.command}</code>
                      </pre>
                    </div>

                    <p className="text-[11px] text-neutral-400 leading-normal border-l-2 border-[#A855F7] pl-2.5 font-sans">
                      <span className="font-semibold text-white">Systems Takeaway: </span>
                      {paper.cliSnippet.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredPapers.length === 0 && (
            <div className="text-center py-12 bg-[#0a0a0a] border border-[#262626] text-neutral-400 text-xs font-mono">
              No research papers found matching &quot;{searchQuery}&quot;.
            </div>
          )}
        </div>

        {/* Semester-wise Builder Reading Track Banner */}
        <div className="mt-12 p-8 bg-[#0a0a0a] border border-[#262626] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#A855F7]">
              <Cpu className="w-4 h-4" />
              AWS SBG IITJ Academic Reading Groups
            </div>
            <h4 className="text-xl sm:text-2xl font-semibold text-white">
              Join the Weekly Cloud Systems Paper Discussion Circle
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Every Sunday at IIT Jodhpur, student builders deconstruct one seminal computer systems paper,
              trace the algorithms, and reproduce the benchmarks on AWS free tier.
            </p>
          </div>

          <a
            href="https://chat.whatsapp.com/EDN3Vn9QyJpB9zVn8Hw8tH"
            target="_blank"
            rel="noopener noreferrer"
            className="ag-btn-black shrink-0 text-xs px-5 py-3"
          >
            <span>Join Reading Circle</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Full-Bleed Studio Ribbon Divider */}
      <StudioRibbon label="04 // Cloud Research & CLI Labs • IIT Jodhpur" offset={8} />
    </section>
  );
};

