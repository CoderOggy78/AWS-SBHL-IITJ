"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import {
  IitjStudioLockup,
  AsciiMountainArt,
  StudioCheckerboardMosaic,
  StudioRibbon,
} from "@/components/studio/StudioMarks";

interface CleanHeroProps {
  onOpenJoinModal: () => void;
}

export const CleanHero: React.FC<CleanHeroProps> = ({ onOpenJoinModal }) => {
  return (
    <section className="relative w-full bg-black border-b border-[#262626] overflow-hidden">
      {/* Main Architectural Grid Container */}
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Architectural Rail */}
        <div className="hidden lg:flex lg:col-span-1 border-r border-[#262626] flex-col justify-between py-8 items-center text-[11px] font-mono text-neutral-500 select-none">
          <span className="[writing-mode:vertical-rl] rotate-180 tracking-widest">
            IITJ // AP-SOUTH-1
          </span>
          <div className="flex flex-col gap-1.5">
            <span className="w-2 h-2 bg-[#FF5A00]" />
            <span className="w-2 h-2 bg-[#6BE63E]" />
            <span className="w-2 h-2 bg-[#007BFF]" />
            <span className="w-2 h-2 bg-[#A855F7]" />
            <span className="w-2 h-2 bg-[#FF3B8B]" />
          </div>
          <span className="[writing-mode:vertical-rl] rotate-180">2026–27</span>
        </div>

        {/* Main Hero Content Area */}
        <div className="lg:col-span-11 min-w-0">
          <div className="px-5 sm:px-10 lg:px-14 py-12 sm:py-16 grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Official Lockup + Headline + Actions + Stats */}
            <div className="xl:col-span-7 min-w-0 space-y-8">
              <IitjStudioLockup />

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.06]">
                  Build cloud systems together at IIT Jodhpur
                </h1>
                <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
                  The student-led AWS developer chapter at Indian Institute of Technology Jodhpur.
                  Learn distributed architecture, DevOps, security, and generative AI through
                  CLI labs, curated masterclasses, and peer reading circles.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button onClick={onOpenJoinModal} className="ag-btn-black">
                  <span>Join AWS SBG</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link href="/about-aws" className="ag-btn-light">
                  <Terminal className="w-4 h-4 text-[#6BE63E]" />
                  <span>Explore AWS & Cloud</span>
                </Link>
              </div>

              {/* Clean 4-Cell Tabular Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#262626] bg-[#0a0a0a] max-w-2xl">
                <div className="p-4 border-r border-b sm:border-b-0 border-[#262626]">
                  <div className="font-mono text-2xl font-semibold text-white tabular-nums">17</div>
                  <div className="font-mono text-[11px] text-neutral-400 mt-1">Core Builders</div>
                </div>
                <div className="p-4 border-b sm:border-b-0 sm:border-r border-[#262626]">
                  <div className="font-mono text-2xl font-semibold text-[#6BE63E] tabular-nums">50</div>
                  <div className="font-mono text-[11px] text-neutral-400 mt-1">Free Lectures</div>
                </div>
                <div className="p-4 border-r border-[#262626]">
                  <div className="font-mono text-2xl font-semibold text-[#007BFF] tabular-nums">100</div>
                  <div className="font-mono text-[11px] text-neutral-400 mt-1">Free Badges</div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-2xl font-semibold text-[#FF5A00] tabular-nums">12</div>
                  <div className="font-mono text-[11px] text-neutral-400 mt-1">CLI Paper Labs</div>
                </div>
              </div>
            </div>

            {/* Right Column: Studio ASCII Mountain & Checkerboard Mosaic */}
            <div className="xl:col-span-5 flex flex-col items-start xl:items-end justify-center gap-4">
              <div className="w-full max-w-md border border-[#262626] bg-[#050505] p-5 sm:p-6 flex flex-col items-center justify-center">
                <AsciiMountainArt className="mb-4" />
                <div className="w-full border-t border-[#262626] pt-4 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span>$ aws sbg init --chapter iitj</span>
                  <span className="text-[#6BE63E]">ap-south-1</span>
                </div>
              </div>
              <StudioCheckerboardMosaic className="hidden sm:grid" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Horizontal Studio Tile Ribbon */}
      <StudioRibbon />
    </section>
  );
};
