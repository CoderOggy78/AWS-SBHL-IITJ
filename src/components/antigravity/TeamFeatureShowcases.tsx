"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  StudioTile,
  StudioColor,
  StudioGlyphType,
  StudioCornerCluster,
  StudioRibbon,
  BuilderGridMark,
} from "@/components/studio/StudioMarks";

interface Squad {
  id: string;
  index: string;
  name: string;
  lead: string;
  members: string;
  description: string;
  tags: string[];
  color: StudioColor;
  accentHex: string;
  glyph: StudioGlyphType;
}

const SQUADS: Squad[] = [
  {
    id: "team-leadership",
    index: "01",
    name: "Leadership & Advisory",
    lead: "Vishwanath Barve",
    members: "Faculty Co-Ordinator: Ashwani Dwivedi Sir",
    description:
      "Guiding AWS Cloud Club partnerships, academic alignment at IIT Jodhpur, and long-term mentorship for student builders.",
    tags: ["Governance", "AWS Partnerships", "Mentorship"],
    color: "orange",
    accentHex: "#FF5A00",
    glyph: "triangle-3",
  },
  {
    id: "team-technical",
    index: "02",
    name: "Technical Team",
    lead: "Bishal Saha",
    members: "Satyam Mishra • Aryan Vishwakarma • Yash Gogawale • Tanmay Damre",
    description:
      "Architecting serverless microservices, Amazon Bedrock RAG pipelines, CDK stacks, and weekly developer code reviews.",
    tags: ["Lambda", "Bedrock", "EKS", "CDK"],
    color: "blue",
    accentHex: "#007BFF",
    glyph: "aperture",
  },
  {
    id: "team-community",
    index: "03",
    name: "Community Management",
    lead: "Quazi Arqam",
    members: "Divyansh Singh • Sarthak Goyal • Aarjav Jain",
    description:
      "Orchestrating campus-wide AWS GameDays, buildathons, speaker sessions, and weekly peer study jams across batches.",
    tags: ["GameDays", "Cohorts", "Hackathons"],
    color: "purple",
    accentHex: "#A855F7",
    glyph: "metaball-double",
  },
  {
    id: "team-social",
    index: "04",
    name: "Social Media Team",
    lead: "Rahul Wakhale",
    members: "Kunal Sharma • Manasvi • Devansh",
    description:
      "Crafting visual identity, builder spotlights, event coverage, and technical storytelling for IIT Jodhpur's cloud community.",
    tags: ["Design System", "Spotlights", "Media"],
    color: "pink",
    accentHex: "#FF3B8B",
    glyph: "halfmoon",
  },
];

export const TeamFeatureShowcases: React.FC<{ onOpenJoinModal: () => void }> = ({
  onOpenJoinModal,
}) => {
  return (
    <section id="teams" className="bg-black text-white scroll-mt-16">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        {/* Section Header with Studio Design Elements */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <BuilderGridMark size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                01 // Chapter Squads & Governance
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Four specialized builder squads
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              Organized into focused tracks led by our chapter leadership so every student at
              IIT Jodhpur can build, ship, and lead.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <StudioCornerCluster variant="a" />
            <Link
              href="/team"
              className="text-xs font-mono text-[#6BE63E] hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View all 17 members</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Clean 4-Column Architectural Grid — Leadership First */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border-t border-l border-[#262626]">
          {SQUADS.map((squad) => (
            <div
              key={squad.id}
              id={squad.id}
              className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 sm:p-7 flex flex-col justify-between hover:bg-[#101010] transition-colors scroll-mt-24 relative"
            >
              {/* Top Studio Color Accent Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px]"
                style={{ backgroundColor: squad.accentHex }}
              />

              <div className="space-y-5 pt-1">
                <div className="flex items-center justify-between">
                  <StudioTile color={squad.color} glyph={squad.glyph} size={36} />
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: squad.accentHex }}
                  >
                    Squad {squad.index}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {squad.name}
                  </h3>
                  <div
                    className="mt-2.5 pl-3 border-l-2 space-y-0.5"
                    style={{ borderColor: squad.accentHex }}
                  >
                    <div className="text-xs font-mono text-white font-semibold">
                      Lead: {squad.lead}
                    </div>
                    <div className="text-[11px] font-mono text-neutral-400 line-clamp-2">
                      {squad.members}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {squad.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#262626] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {squad.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] font-mono bg-black text-neutral-300 border border-[#262626]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={onOpenJoinModal}
                  className="ag-btn-light text-xs w-full py-2.5"
                >
                  <span>Apply / Join Track</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Bleed Studio Ribbon Divider */}
      <StudioRibbon label="01 // Chapter Squads • IIT Jodhpur" offset={2} />
    </section>
  );
};
