"use client";

import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AwsWordmark, BuilderGridMark } from "@/components/studio/StudioMarks";

interface CleanNavbarProps {
  onOpenJoinModal: () => void;
}

export const CleanNavbar: React.FC<CleanNavbarProps> = ({ onOpenJoinModal }) => {
  const [teamsDropdownOpen, setTeamsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-[#262626]">
      <div className="max-w-[1440px] mx-auto flex items-stretch justify-between h-16">
        {/* Left: Studio Corner Cell matching Reference Image 5 */}
        <a
          href="#"
          className="flex items-center gap-3 px-4 sm:px-6 border-r border-[#262626] group focus:outline-none shrink-0 hover:bg-[#0a0a0a] transition-colors"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <AwsWordmark width={34} />
          <BuilderGridMark size={32} />
          <div className="hidden sm:flex flex-col leading-none pl-1">
            <span className="font-mono text-xs font-semibold text-white tracking-tight">
              Student Builder Group
            </span>
            <span className="font-mono text-[11px] text-[#6BE63E] mt-0.5">
              IIT Jodhpur
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 px-6 text-xs font-mono text-neutral-300">
          {/* Teams Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setTeamsDropdownOpen(true)}
            onMouseLeave={() => setTeamsDropdownOpen(false)}
          >
            <button
              onClick={() => setTeamsDropdownOpen(!teamsDropdownOpen)}
              className="flex items-center gap-1.5 hover:text-white py-2 focus:outline-none cursor-pointer transition-colors"
            >
              <span>Teams</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  teamsDropdownOpen ? "rotate-180 text-[#6BE63E]" : "text-neutral-500"
                }`}
              />
            </button>

            {teamsDropdownOpen && (
              <div className="absolute top-full left-0 mt-0 w-72 bg-[#0a0a0a] border border-[#262626] shadow-2xl">
                <a
                  href="#team-technical"
                  onClick={() => setTeamsDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs border-b border-[#262626] hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">Technical Team</div>
                    <div className="text-[11px] text-neutral-400">Lead: Bishal Saha</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#007BFF]" />
                </a>
                <a
                  href="#team-community"
                  onClick={() => setTeamsDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs border-b border-[#262626] hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">Community Management</div>
                    <div className="text-[11px] text-neutral-400">Lead: Quazi Arqam</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#A855F7]" />
                </a>
                <a
                  href="#team-social"
                  onClick={() => setTeamsDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs border-b border-[#262626] hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">Social Media Team</div>
                    <div className="text-[11px] text-neutral-400">Lead: Rahul Wakhale</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#FF3B8B]" />
                </a>
                <a
                  href="#team-leadership"
                  onClick={() => setTeamsDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs border-b border-[#262626] hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">Leadership & Advisory</div>
                    <div className="text-[11px] text-neutral-400">Vishwanath Barve • Ashwani Dwivedi Sir</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#FF5A00]" />
                </a>
                <a
                  href="#about"
                  onClick={() => setTeamsDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">About IITJ Chapter</div>
                    <div className="text-[11px] text-neutral-400">Campus Cloud Excellence</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#6BE63E]" />
                </a>
              </div>
            )}
          </div>

          <a href="#lectures" className="hover:text-white transition-colors">
            Lectures
          </a>
          <a href="#curriculum" className="hover:text-white transition-colors">
            Curriculum
          </a>
          <a href="#research" className="hover:text-white transition-colors">
            Research
          </a>
          <a href="#certifications" className="hover:text-white transition-colors">
            Certifications
          </a>
          <a href="#directory" className="hover:text-white transition-colors">
            Directory
          </a>
        </nav>

        {/* Right: Studio Action Cell */}
        <div className="flex items-stretch shrink-0 border-l border-[#262626]">
          <button
            onClick={onOpenJoinModal}
            className="bg-[#6BE63E] hover:bg-white text-black font-mono text-xs sm:text-sm font-semibold px-5 sm:px-7 flex items-center justify-center transition-colors cursor-pointer"
          >
            Join AWS SBG
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden px-4 border-l border-[#262626] text-neutral-300 hover:text-white hover:bg-[#0a0a0a] focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#6BE63E]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#262626] bg-[#0a0a0a] divide-y divide-[#262626] font-mono text-xs">
          <a
            href="#lectures"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-[#6BE63E] font-semibold"
          >
            Free AWS Lectures (50 Courses)
          </a>
          <a
            href="#team-technical"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            Technical Team (Bishal Saha)
          </a>
          <a
            href="#team-community"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            Community Management (Quazi Arqam)
          </a>
          <a
            href="#team-social"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            Social Media Team (Rahul Wakhale)
          </a>
          <a
            href="#curriculum"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            Curriculum Roadmap
          </a>
          <a
            href="#research"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            Research Papers & CLI Labs
          </a>
          <a
            href="#certifications"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            100 Free Badges & Certifications
          </a>
          <a
            href="#directory"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-5 py-3.5 text-neutral-200"
          >
            All 17 Members Directory
          </a>
        </div>
      )}
    </header>
  );
};
