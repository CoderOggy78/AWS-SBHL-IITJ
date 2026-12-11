import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { CleanCurriculum } from "@/components/antigravity/CleanCurriculum";
import { AwsLecturesSection } from "@/components/antigravity/AwsLecturesSection";
import { CleanCertifications } from "@/components/antigravity/CleanCertifications";
import { StudioRibbon } from "@/components/studio/StudioMarks";

export const metadata: Metadata = {
  title: "Learning Resources | AWS SBG IITJ",
  description:
    "Structured cloud curriculum, 50 free AWS video lectures, 100 free certifications & badges, and official AWS developer documentation.",
};

export default function ResourcesPage() {
  const officialDocs = [
    { name: "AWS Skill Builder", desc: "600+ free digital courses & cloud badges", url: "https://skillbuilder.aws/" },
    { name: "AWS Educate", desc: "Free hands-on labs & student pathways", url: "https://aws.amazon.com/education/awseducate/" },
    { name: "AWS Documentation", desc: "Official service guides, CLI & SDK reference", url: "https://docs.aws.amazon.com/" },
    { name: "AWS Architecture Center", desc: "Reference architectures & Well-Architected Framework", url: "https://aws.amazon.com/architecture/" },
  ];

  return (
    <StudioShell>
      <PageHero
        index="08"
        eyebrow="Curated Library"
        title="Cloud Learning Resources"
        subtitle="Everything you need to go from fundamentals to cloud architecture: zero-to-hero curriculum, 50 free YouTube courses, 100 free badges, and official AWS docs."
        color="blue"
        glyph="ring-4"
        clusterVariant="b"
        ribbonLabel="Resources • 50 Lectures • 100 Free Badges"
        ribbonOffset={1}
      />

      {/* Official External AWS Links */}
      <section className="bg-black border-b border-[#262626]">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-12">
          <div className="font-mono text-xs text-[#6BE63E] mb-4">Official AWS Developer Portals</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#262626]">
            {officialDocs.map((doc) => (
              <a
                key={doc.name}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0a0a0a] border-r border-b border-[#262626] p-5 hover:bg-[#121212] transition-colors group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-white">{doc.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#6BE63E] transition-colors" />
                </div>
                <p className="text-xs text-neutral-400">{doc.desc}</p>
              </a>
            ))}
          </div>
        </div>
        <StudioRibbon label="Official AWS Documentation & Skill Builder" offset={4} />
      </section>

      <CleanCurriculum />
      <AwsLecturesSection />
      <CleanCertifications />
    </StudioShell>
  );
}
