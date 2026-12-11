"use client";

import React from "react";
import {
  ChevronDown,
  Plus,
  Mic,
  Folder,
  GitBranch,
  Laptop,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { StudioTile } from "@/components/studio/StudioMarks";

export const TeamFeatureShowcases: React.FC<{ onOpenJoinModal: () => void }> = ({
  onOpenJoinModal,
}) => {
  return (
    <section className="bg-black text-white border-b border-[#262626] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-20 sm:py-24">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <StudioTile color="purple" glyph="aperture" size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                02 // Chapter Teams & Leads
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Four specialized builder squads
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md leading-relaxed">
            Student-led engineering, community, creative media, and advisory wings
            operating together at IIT Jodhpur.
          </p>
        </div>

        <div className="space-y-20">
          {/* Showcase 1: Technical Team */}
          <div id="team-technical" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-24 pb-20 border-b border-[#262626]">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="blue" glyph="aperture" size={28} />
                <span className="font-mono text-xs text-[#007BFF] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1">
                  Squad 01 // Technical
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Technical Team
              </h3>

              <div className="space-y-1 border-l-2 border-[#007BFF] pl-3">
                <div className="text-sm font-medium text-neutral-300">
                  Lead: <span className="text-white font-semibold">Bishal Saha</span>
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  Core: Satyam Mishra • Aryan Vishwakarma • Yash Gogawale • Tanmay Damre
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Leading core cloud engineering initiatives at IIT Jodhpur. We architect serverless
                microservices, build generative AI pipelines with Amazon Bedrock, and run hands-on
                code reviews and developer cohorts.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button onClick={onOpenJoinModal} className="ag-btn-light text-xs px-5 py-2.5">
                  Join Technical Track
                </button>
                <a
                  href="#directory"
                  className="text-xs font-mono text-neutral-300 hover:text-[#6BE63E] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>View Full Roster</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-5 sm:p-8 bg-[#0a0a0a] border border-[#262626]">
                <div className="bg-black border border-[#262626] p-5 space-y-4 text-neutral-200">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-300 border-b border-[#262626] pb-3">
                    <div className="flex items-center gap-2">
                      <Folder className="w-4 h-4 text-[#007BFF]" />
                      <span className="text-white">aws-bedrock-rag-agent</span>
                      <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                    </div>
                    <span className="text-[11px] text-[#6BE63E]">ap-south-1</span>
                  </div>

                  <div className="border border-[#262626] bg-[#0a0a0a] p-3.5 space-y-3">
                    <div className="text-xs font-mono text-neutral-400">
                      Ask anything, @ to mention, / for cloud actions
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#262626] text-xs font-mono">
                      <div className="flex items-center gap-2 text-neutral-200">
                        <Plus className="w-3.5 h-3.5 text-[#007BFF]" />
                        <span>Amazon Bedrock (Claude 3.7)</span>
                      </div>
                      <Mic className="w-3.5 h-3.5 text-neutral-500" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                    <span className="px-2.5 py-1 bg-[#0a0a0a] border border-[#262626] text-neutral-300">
                      Lambda + API Gateway
                    </span>
                    <span className="px-2.5 py-1 bg-[#0a0a0a] border border-[#262626] text-neutral-300">
                      Kubernetes EKS
                    </span>
                    <span className="px-2.5 py-1 bg-[#0a0a0a] border border-[#262626] text-[#007BFF]">
                      CDK TypeScript
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Showcase 2: Community Management */}
          <div id="team-community" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-24 pb-20 border-b border-[#262626]">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="p-5 sm:p-8 bg-[#0a0a0a] border border-[#262626]">
                <div className="bg-black border border-[#262626] p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#262626] pb-3 text-xs font-mono">
                    <span className="text-white">IITJ Builder Sprint #04</span>
                    <span className="px-2 py-0.5 bg-[#A855F7] text-black font-semibold">
                      Active Cohort
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center font-mono">
                    <div className="p-3 bg-[#0a0a0a] border border-[#262626]">
                      <div className="text-xl font-semibold text-white tabular-nums">120+</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">Campus Devs</div>
                    </div>
                    <div className="p-3 bg-[#0a0a0a] border border-[#262626]">
                      <div className="text-xl font-semibold text-[#A855F7] tabular-nums">18</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">Study Jams</div>
                    </div>
                    <div className="p-3 bg-[#0a0a0a] border border-[#262626]">
                      <div className="text-xl font-semibold text-[#6BE63E] tabular-nums">100%</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">Peer Mentored</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="purple" glyph="metaball-double" size={28} />
                <span className="font-mono text-xs text-[#A855F7] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1">
                  Squad 02 // Community
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Community Management
              </h3>

              <div className="space-y-1 border-l-2 border-[#A855F7] pl-3">
                <div className="text-sm font-medium text-neutral-300">
                  Lead: <span className="text-white font-semibold">Quazi Arqam</span>
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  Core: Divyansh Singh • Sarthak Goyal • Aarjav Jain
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Orchestrating campus-wide AWS GameDays, hackathons, speaker sessions, and weekly
                peer study circles so every student builder at IIT Jodhpur has a clear launchpad.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button onClick={onOpenJoinModal} className="ag-btn-light text-xs px-5 py-2.5">
                  Join Community Ops
                </button>
                <a
                  href="#directory"
                  className="text-xs font-mono text-neutral-300 hover:text-[#6BE63E] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>View Full Roster</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Showcase 3: Social Media Team */}
          <div id="team-social" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-24 pb-20 border-b border-[#262626]">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="pink" glyph="halfmoon" size={28} />
                <span className="font-mono text-xs text-[#FF3B8B] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1">
                  Squad 03 // Social & Design
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Social Media Team
              </h3>

              <div className="space-y-1 border-l-2 border-[#FF3B8B] pl-3">
                <div className="text-sm font-medium text-neutral-300">
                  Lead: <span className="text-white font-semibold">Rahul Wakhale</span>
                </div>
                <div className="text-xs text-neutral-400 font-mono">
                  Core: Kunal Sharma • Manasvi • Devansh
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Crafting the visual identity, technical storytelling, event coverage, and builder
                spotlights that connect IIT Jodhpur&apos;s cloud ecosystem with the wider AWS community.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button onClick={onOpenJoinModal} className="ag-btn-light text-xs px-5 py-2.5">
                  Join Creative & Media
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-5 sm:p-8 bg-[#0a0a0a] border border-[#262626]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-black border border-[#262626] p-5 space-y-2">
                    <div className="text-xs font-mono text-[#FF3B8B]">01 // Visual Identity</div>
                    <div className="text-sm font-semibold text-white">Design Studio System</div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Swiss grid posters, builder badges, and motion reels for every campus meetup.
                    </p>
                  </div>
                  <div className="bg-black border border-[#262626] p-5 space-y-2">
                    <div className="text-xs font-mono text-[#6BE63E]">02 // Student Stories</div>
                    <div className="text-sm font-semibold text-white">Builder Spotlights</div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Highlighting student projects, AWS certifications, and open-source launches.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Showcase 4: Leadership & Advisory */}
          <div id="team-leadership" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-mt-24">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="p-5 sm:p-8 bg-[#0a0a0a] border border-[#262626]">
                <div className="bg-black border border-[#262626] p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#262626] pb-3 text-xs font-mono">
                    <span className="text-white flex items-center gap-2">
                      <GitBranch className="w-3.5 h-3.5 text-[#FF5A00]" />
                      <span>chapter-governance // iitj</span>
                    </span>
                    <span className="text-[#6BE63E]">Verified 2026–27</span>
                  </div>
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="flex items-center justify-between p-3 bg-[#0a0a0a] border border-[#262626]">
                      <span className="text-white">Vishwanath Barve</span>
                      <span className="text-[#FF5A00]">Club Lead & Organizer</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-[#0a0a0a] border border-[#262626]">
                      <span className="text-white">Ashwani Dwivedi Sir</span>
                      <span className="text-neutral-400">Faculty Co-Ordinator</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="orange" glyph="triangle-3" size={28} />
                <span className="font-mono text-xs text-[#FF5A00] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1">
                  Squad 04 // Leadership
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Leadership & Advisory
              </h3>

              <div className="space-y-1 border-l-2 border-[#FF5A00] pl-3">
                <div className="text-sm font-medium text-neutral-300">
                  Club Lead & Organizer: <span className="text-white font-semibold">Vishwanath Barve</span>
                </div>
                <div className="text-sm font-medium text-neutral-300">
                  Club Co-Ordinator: <span className="text-white font-semibold">Ashwani Dwivedi Sir</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Guiding strategic partnerships with AWS Cloud Clubs, academic alignment at IIT Jodhpur,
                and long-term mentorship for student builders across all batches.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a href="#directory" className="ag-btn-black text-xs px-5 py-2.5">
                  <span>Explore All 17 Members</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
