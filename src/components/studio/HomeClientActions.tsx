"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CleanHero } from "@/components/antigravity/CleanHero";
import { CleanJoinModal } from "@/components/antigravity/CleanJoinModal";

export const HomeClientHero: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CleanHero onOpenJoinModal={() => setOpen(true)} />
      <CleanJoinModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export const HomeJoinCta: React.FC<{ meetupUrl: string }> = ({ meetupUrl }) => {
  const [open, setOpen] = useState(false);
  return (
    <section className="bg-black">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        <div className="bg-[#0a0a0a] border border-[#262626] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-xs text-[#6BE63E]">
              Open Membership • IIT Jodhpur Builders
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Ready to build on AWS with fellow IITJ students?
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Join our WhatsApp discussion hub, RSVP on Meetup, and start learning through
              hands-on CLI labs, weekly study circles, and campus buildathons.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button onClick={() => setOpen(true)} className="ag-btn-black">
              <span>Join AWS SBG IITJ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={meetupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn-light"
            >
              <span>AWS Meetup Chapter</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link href="/community" className="ag-btn-light">
              <span>About Chapter</span>
            </Link>
          </div>
        </div>
      </div>
      <CleanJoinModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  );
};
