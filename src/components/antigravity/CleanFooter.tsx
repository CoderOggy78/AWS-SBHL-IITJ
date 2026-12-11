"use client";

import React from "react";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/config/socials";
import { ExternalLink, ArrowUp, MessageCircle, Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { AwsWordmark, BuilderGridMark } from "@/components/studio/StudioMarks";

export const CleanFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="about" className="border-t border-[#262626] bg-black text-neutral-400 text-xs font-sans">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-6 sm:px-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Col 1: Brand & Bio */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <AwsWordmark width={34} />
              <BuilderGridMark size={32} />
              <div className="flex flex-col">
                <span className="font-mono font-semibold text-white text-sm tracking-tight">
                  Student Builder Group
                </span>
                <span className="text-[11px] font-mono text-[#6BE63E]">
                  IIT Jodhpur • 2026–27
                </span>
              </div>
            </div>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              Student-led AWS developer community at Indian Institute of Technology Jodhpur
              building cloud-native systems, AI applications, and open technical fluency.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#0a0a0a] hover:bg-[#141414] text-neutral-300 hover:text-white border border-[#262626] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#0a0a0a] hover:bg-[#141414] text-neutral-300 hover:text-white border border-[#262626] transition-colors"
                aria-label="WhatsApp Community"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                className="p-2 bg-[#0a0a0a] hover:bg-[#141414] text-neutral-300 hover:text-white border border-[#262626] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Explore Ecosystem */}
          <div>
            <div className="font-mono text-white text-xs font-semibold mb-3">
              Ecosystem
            </div>
            <ul className="space-y-2 text-neutral-400 font-mono">
              <li>
                <Link href="/" className="hover:text-[#6BE63E] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-aws" className="hover:text-[#6BE63E] transition-colors">
                  About AWS
                </Link>
              </li>
              <li>
                <Link href="/about-sbg" className="hover:text-[#6BE63E] transition-colors">
                  About Student Builder Groups
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-[#6BE63E] transition-colors">
                  AWS SBG IIT Jodhpur
                </Link>
              </li>
              <li>
                <Link href="/iit-jodhpur" className="hover:text-[#6BE63E] transition-colors">
                  About IIT Jodhpur
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Programs & Directory */}
          <div>
            <div className="font-mono text-white text-xs font-semibold mb-3">
              Programs & Hub
            </div>
            <ul className="space-y-2 text-neutral-400 font-mono">
              <li>
                <Link href="/activities" className="hover:text-[#6BE63E] transition-colors">
                  Activities & CLI Labs
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#6BE63E] transition-colors">
                  Events & Hack-to-Ween
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-[#6BE63E] transition-colors">
                  Our Team (17 Builders)
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[#6BE63E] transition-colors">
                  Learning Resources
                </Link>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.iitj}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#6BE63E] transition-colors inline-flex items-center gap-1"
                >
                  <span>IIT Jodhpur Official</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div className="text-[11px] text-neutral-500 text-center sm:text-left">
            © 2026 AWS Student Builder Group — IIT Jodhpur. Student-led community; independent of IITJ administration.
          </div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0a0a] hover:bg-[#6BE63E] text-neutral-300 hover:text-black border border-[#262626] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
