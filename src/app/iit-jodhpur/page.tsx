import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, Building2, Cpu, BookOpen } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { StudioRibbon } from "@/components/studio/StudioMarks";
import { SOCIAL_LINKS } from "@/config/socials";

export const metadata: Metadata = {
  title: "About IIT Jodhpur | AWS Student Builder Group IITJ",
  description:
    "Overview of Indian Institute of Technology Jodhpur (established 2008), its permanent campus in Rajasthan, interdisciplinary academics, research ecosystem, and student tech culture.",
};

export default function IitJodhpurPage() {
  return (
    <StudioShell>
      <PageHero
        index="04"
        eyebrow="Host Institute"
        title="Indian Institute of Technology Jodhpur"
        subtitle="An Institute of National Importance established in 2008 in Rajasthan, advancing interdisciplinary engineering, science, AI, and research excellence."
        color="green"
        glyph="cross"
        clusterVariant="a"
        ribbonLabel="Indian Institute of Technology Jodhpur • Est. 2008"
        ribbonOffset={5}
        actions={
          <>
            <a
              href={SOCIAL_LINKS.iitj}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn-black text-xs"
            >
              <span>Official IITJ Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link href="/community" className="ag-btn-light text-xs">
              <span>Explore AWS SBG IITJ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </>
        }
      />

      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 space-y-12">
          {/* Key Institutional Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#262626]">
            {[
              { label: "Established", value: "2008", desc: "Institute of National Importance", hex: "#6BE63E" },
              { label: "Location", value: "Jodhpur", desc: "Karwar Permanent Campus, Rajasthan", hex: "#FF5A00" },
              { label: "Campus Area", value: "852 Acres", desc: "Smart, sustainable residential campus", hex: "#007BFF" },
              { label: "Focus", value: "Tech + AI", desc: "Interdisciplinary engineering & science", hex: "#A855F7" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6">
                <div className="font-mono text-xs text-neutral-400">{stat.label}</div>
                <div className="font-mono text-3xl font-semibold mt-2" style={{ color: stat.hex }}>
                  {stat.value}
                </div>
                <div className="text-xs text-neutral-400 mt-1">{stat.desc}</div>
              </div>
            ))}
          </div>

          {/* Detailed Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#6BE63E]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Campus &amp; Heritage</span>
              </div>
              <h2 className="text-2xl font-semibold text-white">
                Permanent Campus in Karwar, Rajasthan
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Indian Institute of Technology Jodhpur was established by the Government of India
                in 2008 to foster technology education and research in India. Its permanent
                residential campus on National Highway 62 in Karwar, Jodhpur spans 852 acres
                and features net-zero energy architectural principles, modern academic blocks,
                and high-speed research computing facilities.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#007BFF]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Academics &amp; Research</span>
              </div>
              <h2 className="text-2xl font-semibold text-white">
                Departments, Labs &amp; Interdisciplinary Innovation
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                IIT Jodhpur offers B.Tech, B.S., M.Tech, M.Sc., MBA, and Ph.D. programs across
                Computer Science &amp; Engineering, Artificial Intelligence &amp; Data Science,
                Electrical Engineering, Mechanical Engineering, Bioscience &amp; Bioengineering,
                Chemical Engineering, Metallurgical &amp; Materials Engineering, Physics, Chemistry,
                Mathematics, and Humanities &amp; Social Sciences.
              </p>
            </div>
          </div>

          {/* Relationship Disclaimer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0a0a0a] border border-[#262626] p-6 space-y-3">
              <Cpu className="w-5 h-5 text-[#FF5A00]" />
              <h3 className="text-lg font-semibold text-white">Why IITJ Excels for Student Builders</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                With strong foundations in AI, systems engineering, robotics, and entrepreneurship,
                IIT Jodhpur students actively collaborate on open-source tooling, research
                prototypes, and national hackathons.
              </p>
            </div>
            <div className="bg-[#0a0a0a] border border-[#262626] p-6 space-y-3">
              <BookOpen className="w-5 h-5 text-[#A855F7]" />
              <h3 className="text-lg font-semibold text-white">Community Relationship</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                AWS Student Builder Group — IIT Jodhpur is an independent, student-led technical
                community operating on campus for student learning and peer collaboration; it
                does not represent the official administration of IIT Jodhpur.
              </p>
            </div>
          </div>
        </div>
        <StudioRibbon label="IIT Jodhpur • Research & Student Innovation" offset={7} />
      </section>
    </StudioShell>
  );
}
