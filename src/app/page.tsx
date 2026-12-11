"use client";

import React, { useState, useEffect } from "react";
import { CleanNavbar } from "@/components/antigravity/CleanNavbar";
import { CleanHero } from "@/components/antigravity/CleanHero";
import { TeamFeatureShowcases } from "@/components/antigravity/TeamFeatureShowcases";
import { CleanTeamDirectory } from "@/components/antigravity/CleanTeamDirectory";
import { CleanCurriculum } from "@/components/antigravity/CleanCurriculum";
import { AwsLecturesSection } from "@/components/antigravity/AwsLecturesSection";
import { CloudResearchPapers } from "@/components/antigravity/CloudResearchPapers";
import { CleanCertifications } from "@/components/antigravity/CleanCertifications";
import { CleanFooter } from "@/components/antigravity/CleanFooter";
import { CleanJoinModal } from "@/components/antigravity/CleanJoinModal";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

export default function HomePage() {
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  // Guarantee that refreshing the page always lands at the top main screen
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash) {
        try {
          window.history.replaceState(null, "", window.location.pathname);
        } catch {
          // ignore
        }
      }
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-[#6BE63E] selection:text-black">
        {/* Top Architectural Studio Navbar */}
        <CleanNavbar onOpenJoinModal={() => setJoinModalOpen(true)} />

        <main className="flex-1 w-full overflow-x-hidden">
          {/* Hero: Lockup, Headline, ASCII Mountain & Checkerboard Mosaic */}
          <CleanHero onOpenJoinModal={() => setJoinModalOpen(true)} />

          {/* 01 // Four Chapter Squads Grid */}
          <TeamFeatureShowcases onOpenJoinModal={() => setJoinModalOpen(true)} />

          {/* 02 // Zero-to-Hero Cloud Curriculum Roadmap */}
          <CleanCurriculum />

          {/* 03 // 50 Free AWS Video Lectures */}
          <AwsLecturesSection />

          {/* 04 // Seminal Cloud Research Papers + CLI Labs */}
          <CloudResearchPapers />

          {/* 05 // 100 Free Badges & Certifications */}
          <CleanCertifications />

          {/* 06 // Complete 17-Member Chapter Directory */}
          <CleanTeamDirectory />
        </main>

        {/* Studio Footer */}
        <CleanFooter />

        {/* Community Onboarding Modal */}
        <CleanJoinModal
          isOpen={joinModalOpen}
          onClose={() => setJoinModalOpen(false)}
        />
      </div>
    </SmoothScroll>
  );
}
