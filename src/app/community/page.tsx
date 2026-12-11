import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { TeamFeatureShowcases } from "@/components/antigravity/TeamFeatureShowcases";
import { StudioRibbon } from "@/components/studio/StudioMarks";
import { SOCIAL_LINKS } from "@/config/socials";

export const metadata: Metadata = {
  title: "AWS SBG IIT Jodhpur | Our Chapter Identity",
  description:
    "Main identity page for AWS Student Builder Group at IIT Jodhpur: our mission, vision, verified leadership, technical squads, and how to join.",
};

export default function CommunityPage() {
  return (
    <StudioShell>
      <PageHero
        index="03"
        eyebrow="Campus Chapter Identity"
        title="AWS Student Builder Group — IIT Jodhpur"
        subtitle="Building a rigorous, inclusive, and hands-on cloud engineering culture at Indian Institute of Technology Jodhpur."
        color="blue"
        glyph="aperture"
        clusterVariant="c"
        ribbonLabel="AWS SBG IIT Jodhpur • Build. Learn. Ship."
        ribbonOffset={2}
        actions={
          <>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn-black text-xs"
            >
              <span>Join WhatsApp Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link href="/team" className="ag-btn-light text-xs">
              <span>Meet All 17 Builders</span>
            </Link>
          </>
        }
      />

      {/* Vision, Mission & Culture */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-[#262626]">
            <div className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 sm:p-8 space-y-3">
              <div className="font-mono text-xs text-[#6BE63E]">01 // Vision</div>
              <h2 className="text-xl font-semibold text-white">Cloud Fluency for Every Student</h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Make production-grade cloud architecture, distributed systems, and applied AI
                accessible to every IIT Jodhpur student regardless of year or branch.
              </p>
            </div>
            <div className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 sm:p-8 space-y-3">
              <div className="font-mono text-xs text-[#007BFF]">02 // Mission</div>
              <h2 className="text-xl font-semibold text-white">Learn by Building Real Systems</h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Pair foundational computer systems theory with hands-on AWS CLI labs,
                open-source buildathons, and structured peer cohorts.
              </p>
            </div>
            <div className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 sm:p-8 space-y-3">
              <div className="font-mono text-xs text-[#FF5A00]">03 // Governance</div>
              <h2 className="text-xl font-semibold text-white">Student-Led &amp; Faculty Guided</h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Led by Club Lead &amp; Organizer <span className="text-white">Vishwanath Barve</span> with
                Faculty Co-Ordinator <span className="text-white">Ashwani Dwivedi Sir</span>.
              </p>
            </div>
          </div>

          <div className="mt-10 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white mb-4">How IIT Jodhpur Students Can Participate</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-neutral-300 font-mono">
              {[
                "1. Join the WhatsApp Discussion Hub & Meetup Chapter",
                "2. Pick a Squad (Technical, Community, or Social Media) or Study Cohort",
                "3. Attend Sunday Systems Paper Circles, CLI Labs & Hack-to-Ween",
              ].map((step) => (
                <div key={step} className="p-4 bg-black border border-[#262626] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6BE63E] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <StudioRibbon label="Vision • Mission • Chapter Governance" offset={4} />
      </section>

      {/* Four Squads (Leadership First) */}
      <CommunitySquadsWrapper />
    </StudioShell>
  );
}

import { CommunitySquadsWrapper } from "@/components/studio/PageClientWrappers";
