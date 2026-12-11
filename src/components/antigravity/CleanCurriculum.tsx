"use client";

import React, { useState } from "react";
import { CLOUD_ROADMAP_STAGES } from "@/data/roadmap";
import { CheckCircle2 } from "lucide-react";
import { StudioTile, StudioCornerCluster, StudioRibbon } from "@/components/studio/StudioMarks";

export const CleanCurriculum: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<number>(0);
  const current = CLOUD_ROADMAP_STAGES[selectedPhase];

  const phaseAccents = ["#6BE63E", "#007BFF", "#A855F7", "#FF5A00"];

  return (
    <section id="curriculum" className="bg-black scroll-mt-16">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <StudioTile color="orange" glyph="bowtie" size={32} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                02 // Curriculum Roadmap 2026–27
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Zero-to-Hero Cloud Curriculum
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
              A structured milestone pathway taking student developers from systems fundamentals
              to enterprise cloud architectures and generative AI with Amazon Bedrock.
            </p>
          </div>
          <StudioCornerCluster variant="b" />
        </div>

        {/* Phase Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#262626] mb-8">
          {CLOUD_ROADMAP_STAGES.map((stage, idx) => {
            const isSelected = selectedPhase === idx;
            const accent = phaseAccents[idx % phaseAccents.length];
            return (
              <button
                key={stage.id}
                onClick={() => setSelectedPhase(idx)}
                className={`p-5 text-left transition-colors cursor-pointer border-b lg:border-b-0 sm:odd:border-r lg:border-r last:border-r-0 border-[#262626] relative ${
                  isSelected
                    ? "bg-[#121212] text-white"
                    : "bg-[#0a0a0a] text-neutral-400 hover:bg-[#101010] hover:text-neutral-200"
                }`}
              >
                {isSelected && (
                  <div
                    className="absolute top-0 left-0 right-0 h-[3px]"
                    style={{ backgroundColor: accent }}
                  />
                )}
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span
                    className="font-semibold"
                    style={{ color: isSelected ? accent : "#737373" }}
                  >
                    Phase 0{idx + 1}
                  </span>
                  <span className="text-neutral-500">{stage.estimatedWeeks}</span>
                </div>
                <h4 className="text-sm font-semibold mb-1.5 text-white line-clamp-1">
                  {stage.title.split(": ")[1] || stage.title}
                </h4>
                <p className="text-xs text-neutral-400 line-clamp-2">
                  {stage.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Phase Deep Dive */}
        <div className="bg-[#0a0a0a] p-6 sm:p-10 border border-[#262626]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono bg-black text-neutral-300 border border-[#262626]">
                <span
                  className="w-2 h-2"
                  style={{ backgroundColor: phaseAccents[selectedPhase % phaseAccents.length] }}
                />
                <span>
                  {current.level} • {current.estimatedWeeks}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                {current.title}
              </h3>

              <p className="text-sm text-neutral-300 leading-relaxed">
                {current.description}
              </p>

              <div>
                <div className="text-xs font-mono text-neutral-400 font-semibold mb-3">
                  Core Skills & Topics
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {current.keySkills.map((skill, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-[#6BE63E] shrink-0 mt-0.5" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-black border border-[#262626] text-xs text-neutral-300 font-mono">
                <span className="font-semibold text-[#6BE63E]">Milestone Checkpoint: </span>
                {current.checkpoint}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 bg-black border border-[#262626]">
                <div className="text-xs font-mono text-neutral-400 font-semibold mb-3">
                  Featured AWS Services
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.awsServices.map((svc, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-mono bg-[#0a0a0a] text-neutral-200 border border-[#262626]"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-black border border-[#262626]">
                <div className="text-xs font-mono text-neutral-400 font-semibold mb-2">
                  Recommended Credential
                </div>
                <div className="text-sm font-semibold text-white">
                  {current.recommendedCert}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Studio Ribbon Divider */}
      <StudioRibbon label="02 // Zero-to-Hero Curriculum • IIT Jodhpur" offset={4} />
    </section>
  );
};
