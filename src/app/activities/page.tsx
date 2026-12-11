import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Terminal, Layers, Users, Sparkles, BookOpen, Cpu } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { CloudResearchPapers } from "@/components/antigravity/CloudResearchPapers";

export const metadata: Metadata = {
  title: "Activities & Hands-On Labs | AWS SBG IITJ",
  description:
    "Explore AWS SBG IIT Jodhpur workshops, technical sessions, interactive CLI research paper labs, hackathons, and collaborative project cohorts.",
};

export default function ActivitiesPage() {
  const activities = [
    {
      title: "Hands-On Cloud Workshops",
      desc: "Guided live sessions covering VPC networking, IAM least-privilege policies, EC2, S3, and Infrastructure as Code with AWS CDK.",
      icon: Terminal,
      hex: "#6BE63E",
    },
    {
      title: "Systems Paper Reading Circle",
      desc: "Weekly Sunday deconstructions of seminal papers (Dynamo, Aurora, Firecracker, MapReduce) paired with reproducible AWS CLI experiments.",
      icon: BookOpen,
      hex: "#A855F7",
    },
    {
      title: "Buildathons & GameDays",
      desc: "Team-based 24–36 hour rapid prototyping sprints tackling campus, sustainability, and generative AI challenges.",
      icon: Sparkles,
      hex: "#FF5A00",
    },
    {
      title: "Collaborative Project Cohorts",
      desc: "Semester-long engineering pods building open-source tools, RAG agents on Amazon Bedrock, and serverless microservices.",
      icon: Layers,
      hex: "#007BFF",
    },
    {
      title: "Certification Study Jams",
      desc: "Peer-mentored preparation for AWS Cloud Practitioner, Solutions Architect Associate, and AI Practitioner credentials.",
      icon: Cpu,
      hex: "#FF3B8B",
    },
    {
      title: "Community Meetups & Demos",
      desc: "Monthly show-and-tell sessions where IITJ student builders present live architecture diagrams and project demos.",
      icon: Users,
      hex: "#6BE63E",
    },
  ];

  return (
    <StudioShell>
      <PageHero
        index="05"
        eyebrow="Hands-On Learning"
        title="Activities, Workshops & CLI Labs"
        subtitle="Practical workshops, technical sessions, buildathons, and distributed systems CLI labs designed for student builders at IIT Jodhpur."
        color="pink"
        glyph="arc"
        clusterVariant="b"
        ribbonLabel="Activities • Workshops • CLI Paper Labs"
        ribbonOffset={3}
        actions={
          <>
            <Link href="/events" className="ag-btn-black text-xs">
              <span>Upcoming Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/resources" className="ag-btn-light text-xs">
              <span>50 Free Lectures</span>
            </Link>
          </>
        }
      />

      {/* 6 Activity Formats */}
      <section className="bg-black border-b border-[#262626]">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
            {activities.map((act) => {
              const Icon = act.icon;
              return (
                <div
                  key={act.title}
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 space-y-3 relative"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ backgroundColor: act.hex }} />
                  <Icon className="w-5 h-5" style={{ color: act.hex }} />
                  <h2 className="text-lg font-semibold text-white">{act.title}</h2>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{act.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Research Papers & CLI Labs */}
      <CloudResearchPapers />
    </StudioShell>
  );
}
