"use client";

import React from "react";
import { ArrowRight, Terminal } from "lucide-react";
import {
  SteppedBrandLockup,
  StudioTile,
  StudioRibbon,
} from "@/components/studio/StudioMarks";

interface CleanHeroProps {
  onOpenJoinModal: () => void;
}

export const CleanHero: React.FC<CleanHeroProps> = ({ onOpenJoinModal }) => {
  return (
    <section className="relative w-full bg-black border-b border-[#262626] overflow-hidden">
      {/* Main Architectural Grid Container matching Reference Image 5 */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Architectural Rail (1 col on desktop) */}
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

        {/* Main Hero Content Area (11 cols on desktop) */}
        <div className="lg:col-span-11 min-w-0 relative flex flex-col justify-between">
          {/* Top Grid Content */}
          <div className="px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-12 grid grid-cols-1 xl:grid-cols-12 gap-10 items-end">
            {/* Left: Stepped Lockup + Headline + Actions */}
            <div className="xl:col-span-8 min-w-0 space-y-8">
              {/* Signature Stepped Diagonal Lockup from Reference Image 4 */}
              <div className="overflow-x-auto no-scrollbar pb-2">
                <SteppedBrandLockup />
              </div>

              <div className="space-y-4 max-w-3xl">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.06]">
                  Build cloud systems together at IIT Jodhpur
                </h1>
                <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
                  The student-led AWS developer chapter at IIT Jodhpur. Learn distributed
                  architecture, DevOps, cloud security, and generative AI through hands-on
                  CLI labs, curated lectures, and peer reading circles.
                </p>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onOpenJoinModal}
                  className="ag-btn-black"
                >
                  <span>Join AWS SBG</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a href="#curriculum" className="ag-btn-light">
                  <Terminal className="w-4 h-4 text-[#6BE63E]" />
                  <span>Explore Curriculum</span>
                </a>
              </div>

              {/* Compact Tabular Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#262626] bg-[#0a0a0a] max-w-2xl mt-4">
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

            {/* Right: Stepped Geometric Tile Cluster matching Reference Image 5 */}
            <div className="xl:col-span-4 flex justify-end items-end">
              <div className="grid grid-cols-3 gap-0 border border-[#262626] bg-black">
                {/* Row 1 */}
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black border-r border-b border-[#262626]" />
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black border-r border-b border-[#262626]" />
                <StudioTile color="green" glyph="nodes-5" size={84} className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px]" />

                {/* Row 2 */}
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black border-r border-b border-[#262626]" />
                <StudioTile color="pink" glyph="arc" size={84} className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px]" />
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black border-b border-[#262626]" />

                {/* Row 3 */}
                <StudioTile color="blue" glyph="aperture" size={84} className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px]" />
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black border-b border-[#262626]" />
                <StudioTile color="purple" glyph="metaball-double" size={84} className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px]" />

                {/* Row 4 */}
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black border-r border-[#262626]" />
                <StudioTile color="orange" glyph="triangle-3" size={84} className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px]" />
                <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-black" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Horizontal Studio Tile Ribbon matching Reference Image 3 */}
      <StudioRibbon />
    </section>
  );
};
