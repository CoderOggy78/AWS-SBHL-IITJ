import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Users, Compass, Award, Terminal } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { StudioRibbon } from "@/components/studio/StudioMarks";

export const metadata: Metadata = {
  title: "About Student Builder Groups | AWS SBG IITJ",
  description:
    "Discover the AWS Student Builder Groups global program, its evolution from AWS Cloud Clubs, student leadership structure, and member opportunities.",
};

export default function AboutSbgPage() {
  return (
    <StudioShell>
      <PageHero
        index="02"
        eyebrow="Global Student Program"
        title="AWS Student Builder Groups"
        subtitle="Peer-to-peer, student-led campus communities created by AWS to help university developers learn cloud architecture, build real systems, and lead together."
        color="purple"
        glyph="metaball-double"
        clusterVariant="b"
        ribbonLabel="About Student Builder Groups • Global Program"
        ribbonOffset={4}
        actions={
          <>
            <Link href="/community" className="ag-btn-black text-xs">
              <span>Explore AWS SBG IITJ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/about-aws" className="ag-btn-light text-xs">
              <span>About AWS</span>
            </Link>
          </>
        }
      />

      {/* Evolution & Program Structure */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 space-y-4">
              <div className="font-mono text-xs text-[#A855F7]">01 // Program Evolution</div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                From AWS Cloud Clubs to AWS Student Builder Groups
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                AWS Student Builder Groups represent the next evolution of AWS&apos;s campus community
                initiatives (building upon the foundation of AWS Cloud Clubs). While preserving
                peer-to-peer learning and student autonomy, the Student Builder Group model
                places a stronger emphasis on hands-on building, applied engineering projects,
                and collaborative problem solving.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Rather than passive lecture attendance, members form technical cohorts,
                reproduce real cloud architectures, participate in AWS GameDays and buildathons,
                and prepare together for industry-recognized AWS certifications.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 space-y-4">
              <div className="font-mono text-xs text-[#6BE63E]">02 // Eligibility &amp; Access</div>
              <h3 className="text-xl font-semibold text-white">Who Can Participate?</h3>
              <ul className="space-y-3 text-xs sm:text-sm text-neutral-300 font-mono">
                <li className="p-3 bg-black border border-[#262626]">
                  • Undergraduate, Postgraduate &amp; PhD students across all disciplines
                </li>
                <li className="p-3 bg-black border border-[#262626]">
                  • Beginners exploring cloud for the first time (no prior AWS experience required)
                </li>
                <li className="p-3 bg-black border border-[#262626]">
                  • Builders interested in DevOps, Security, Backend Systems &amp; GenAI
                </li>
              </ul>
            </div>
          </div>

          {/* 4 Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#262626]">
            {[
              {
                title: "Student-Led Structure",
                desc: "Organized by student leaders on campus who design the semester roadmap, recruit squad leads, and host technical sessions.",
                icon: Users,
                hex: "#A855F7",
              },
              {
                title: "What Leaders Do",
                desc: "Chapter leaders mentor peers, coordinate with AWS Developer Advocates, and bridge campus talent with the broader AWS community.",
                icon: Compass,
                hex: "#FF5A00",
              },
              {
                title: "Hands-On Building",
                desc: "Every concept is paired with practical labs—deploying containers, serverless APIs, IAM policies, and RAG pipelines.",
                icon: Terminal,
                hex: "#6BE63E",
              },
              {
                title: "AWS Ecosystem Support",
                desc: "Access to AWS Skill Builder pathways, AWS Educate badges, community speaker networks, and hackathon sandboxes.",
                icon: Award,
                hex: "#007BFF",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 space-y-3">
                  <Icon className="w-5 h-5" style={{ color: item.hex }} />
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
        <StudioRibbon label="Student-Led • Peer Mentored • Cloud Native" offset={6} />
      </section>
    </StudioShell>
  );
}
