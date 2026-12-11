"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { AwsWordmark, BuilderGridMark } from "@/components/studio/StudioMarks";

interface CleanNavbarProps {
  onOpenJoinModal: () => void;
}

export const CleanNavbar: React.FC<CleanNavbarProps> = ({ onOpenJoinModal }) => {
  const pathname = usePathname();
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAboutActive =
    pathname === "/about-aws" ||
    pathname === "/about-sbg" ||
    pathname === "/iit-jodhpur";

  const navLinkClass = (href: string) =>
    `transition-colors py-2 ${
      pathname === href
        ? "text-[#6BE63E] font-semibold"
        : "text-neutral-300 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-[#262626]">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] flex items-stretch justify-between h-16">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 px-4 sm:px-6 border-r border-[#262626] group focus:outline-none shrink-0 hover:bg-[#0a0a0a] transition-colors"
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
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 px-6 text-xs font-mono">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setAboutDropdownOpen(true)}
            onMouseLeave={() => setAboutDropdownOpen(false)}
          >
            <button
              onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
              className={`flex items-center gap-1.5 py-2 focus:outline-none cursor-pointer transition-colors ${
                isAboutActive
                  ? "text-[#6BE63E] font-semibold"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  aboutDropdownOpen ? "rotate-180 text-[#6BE63E]" : "text-neutral-500"
                }`}
              />
            </button>

            {aboutDropdownOpen && (
              <div className="absolute top-full left-0 mt-0 w-72 bg-[#0a0a0a] border border-[#262626] shadow-2xl z-50">
                <Link
                  href="/about-aws"
                  onClick={() => setAboutDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs border-b border-[#262626] hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">About AWS</div>
                    <div className="text-[11px] text-neutral-400">Cloud infrastructure & services</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#FF5A00]" />
                </Link>
                <Link
                  href="/about-sbg"
                  onClick={() => setAboutDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs border-b border-[#262626] hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">About Student Builder Groups</div>
                    <div className="text-[11px] text-neutral-400">Global program & student leadership</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#A855F7]" />
                </Link>
                <Link
                  href="/iit-jodhpur"
                  onClick={() => setAboutDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-xs hover:bg-[#141414] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">About IIT Jodhpur</div>
                    <div className="text-[11px] text-neutral-400">Campus, academics & innovation</div>
                  </div>
                  <span className="w-2.5 h-2.5 bg-[#6BE63E]" />
                </Link>
              </div>
            )}
          </div>

          <Link href="/community" className={navLinkClass("/community")}>
            AWS SBG IITJ
          </Link>
          <Link href="/activities" className={navLinkClass("/activities")}>
            Activities
          </Link>
          <Link href="/events" className={navLinkClass("/events")}>
            Events
          </Link>
          <Link href="/team" className={navLinkClass("/team")}>
            Team
          </Link>
          <Link href="/resources" className={navLinkClass("/resources")}>
            Resources
          </Link>
        </nav>

        {/* Right: Join CTA + Mobile Toggle */}
        <div className="flex items-stretch shrink-0 border-l border-[#262626]">
          <button
            onClick={onOpenJoinModal}
            className="bg-[#6BE63E] hover:bg-white text-black font-mono text-xs sm:text-sm font-semibold px-4 sm:px-6 flex items-center justify-center transition-colors cursor-pointer"
          >
            Join AWS SBG
          </button>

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
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-white">
            Home
          </Link>
          <Link href="/about-aws" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            About AWS
          </Link>
          <Link href="/about-sbg" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            About Student Builder Groups
          </Link>
          <Link href="/iit-jodhpur" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            About IIT Jodhpur
          </Link>
          <Link href="/community" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-[#6BE63E] font-semibold">
            AWS SBG IITJ
          </Link>
          <Link href="/activities" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            Activities & Labs
          </Link>
          <Link href="/events" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            Events & Hack-to-Ween 2026
          </Link>
          <Link href="/team" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            Our Team (17 Builders)
          </Link>
          <Link href="/resources" onClick={() => setMobileMenuOpen(false)} className="block px-5 py-3.5 text-neutral-300">
            Learning Resources
          </Link>
        </div>
      )}
    </header>
  );
};
