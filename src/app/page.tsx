import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  Sparkles,
  Terminal,
  Users,
  Calendar,
  BookOpen,
  Building2,
} from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { CleanHero } from "@/components/antigravity/CleanHero";
import {
  StudioTile,
  StudioCornerCluster,
  StudioRibbon,
  BuilderGridMark,
  StudioColor,
  StudioGlyphType,
} from "@/components/studio/StudioMarks";
import { SOCIAL_LINKS } from "@/config/socials";
import { EVENTS_DATA } from "@/data/events";

function HomePageContent() {
  return <HomeHub />;
}

export default function HomePage() {
  return (
    <StudioShell>
      <HomePageContent />
    </StudioShell>
  );
}

/* Note: CleanHero needs onOpenJoinModal; we pass a client-safe wrapper inside HomeHub */
import { HomeClientHero, HomeJoinCta } from "@/components/studio/HomeClientActions";

function HomeHub() {
  const pillars: Array<{
    index: string;
    eyebrow: string;
    title: string;
    summary: string;
    bullets: string[];
    href: string;
    cta: string;
    color: StudioColor;
    accent: string;
    glyph: StudioGlyphType;
  }> = [
    {
      index: "01",
      eyebrow: "Cloud Platform",
      title: "Amazon Web Services (AWS)",
      summary:
        "Amazon Web Services is the world's most comprehensive cloud platform, delivering on-demand compute, storage, networking, databases, serverless, security, and generative AI across global Regions and Availability Zones.",
      bullets: [
        "On-demand cloud infrastructure without upfront hardware cost",
        "200+ services spanning EC2, S3, Lambda, EKS, RDS, IAM, and Bedrock",
        "Powers startups, research labs, and enterprise systems worldwide",
      ],
      href: "/about-aws",
      cta: "Explore AWS",
      color: "orange",
      accent: "#FF5A00",
      glyph: "bowtie",
    },
    {
      index: "02",
      eyebrow: "Global Student Program",
      title: "AWS Student Builder Groups",
      summary:
        "AWS Student Builder Groups (evolved from AWS Cloud Clubs) is AWS's student-led campus community program empowering university developers to learn cloud architecture, build real projects, and lead peer study cohorts.",
      bullets: [
        "Evolution from AWS Cloud Clubs to Student Builder Groups",
        "Student-led workshops, buildathons, and peer mentorship",
        "Open to undergraduate, postgraduate, and doctoral builders",
      ],
      href: "/about-sbg",
      cta: "Discover Student Builder Groups",
      color: "purple",
      accent: "#A855F7",
      glyph: "metaball-double",
    },
    {
      index: "03",
      eyebrow: "Our Campus Chapter",
      title: "AWS SBG — IIT Jodhpur",
      summary:
        "Our student-led builder chapter at Indian Institute of Technology Jodhpur. Led by Vishwanath Barve with faculty coordinator Ashwani Dwivedi Sir and specialized squads across Technical, Community, and Social Media.",
      bullets: [
        "Hands-on AWS CLI labs, paper reading circles, and buildathons",
        "4 organized squads: Leadership, Technical, Community, Social Media",
        "Zero-to-hero curriculum from Linux fundamentals to Amazon Bedrock",
      ],
      href: "/community",
      cta: "Explore AWS SBG IITJ",
      color: "blue",
      accent: "#007BFF",
      glyph: "aperture",
    },
    {
      index: "04",
      eyebrow: "Host Institute",
      title: "Indian Institute of Technology Jodhpur",
      summary:
        "Established in 2008, IIT Jodhpur is a premier Institute of National Importance in Rajasthan, operating from its permanent smart campus in Karwar with interdisciplinary engineering, science, AI, and research ecosystems.",
      bullets: [
        "Founded in 2008; permanent 852-acre campus in Karwar, Jodhpur",
        "Interdisciplinary departments, centers of excellence, and research labs",
        "Vibrant student technical culture fostering open-source innovation",
      ],
      href: "/iit-jodhpur",
      cta: "Discover IIT Jodhpur",
      color: "green",
      accent: "#6BE63E",
      glyph: "cross",
    },
  ];

  const techAreas = [
    { name: "Compute & Containers", desc: "EC2, ECS Fargate, EKS Kubernetes", icon: Server, hex: "#FF5A00" },
    { name: "Storage & Data Lakes", desc: "Amazon S3, EBS, Glacier", icon: Layers, hex: "#6BE63E" },
    { name: "Networking & Edge", desc: "VPC, Route 53, CloudFront", icon: Globe, hex: "#007BFF" },
    { name: "Databases", desc: "RDS, Aurora, DynamoDB", icon: Database, hex: "#A855F7" },
    { name: "Security & IAM", desc: "IAM, KMS, GuardDuty, Zero Trust", icon: Lock, hex: "#FF3B8B" },
    { name: "Serverless", desc: "AWS Lambda, API Gateway, EventBridge", icon: Cpu, hex: "#6BE63E" },
    { name: "AI / ML", desc: "SageMaker, Rekognition, Comprehend", icon: Cloud, hex: "#007BFF" },
    { name: "Generative AI", desc: "Amazon Bedrock, RAG, Agents", icon: Sparkles, hex: "#FF5A00" },
  ];

  const quickRoutes = [
    { title: "About AWS", desc: "Cloud fundamentals & global infrastructure", href: "/about-aws", color: "orange" as StudioColor, glyph: "bowtie" as StudioGlyphType },
    { title: "Student Builder Groups", desc: "Program evolution & student leadership", href: "/about-sbg", color: "purple" as StudioColor, glyph: "metaball-double" as StudioGlyphType },
    { title: "AWS SBG IITJ", desc: "Chapter vision, mission & squads", href: "/community", color: "blue" as StudioColor, glyph: "aperture" as StudioGlyphType },
    { title: "IIT Jodhpur", desc: "Institute history, campus & research", href: "/iit-jodhpur", color: "green" as StudioColor, glyph: "cross" as StudioGlyphType },
    { title: "Activities & Labs", desc: "Workshops, CLI labs & reading circles", href: "/activities", color: "pink" as StudioColor, glyph: "arc" as StudioGlyphType },
    { title: "Events Archive", desc: "Upcoming sessions & Hack-to-Ween 2026", href: "/events", color: "orange" as StudioColor, glyph: "nodes-5" as StudioGlyphType },
    { title: "Our Team", desc: "17 builders, leads & faculty coordinator", href: "/team", color: "green" as StudioColor, glyph: "triangle-3" as StudioGlyphType },
    { title: "Learning Resources", desc: "50 lectures, curriculum & 100 badges", href: "/resources", color: "blue" as StudioColor, glyph: "ring-4" as StudioGlyphType },
  ];

  return (
    <>
      {/* 1. Hero Section */}
      <HomeClientHero />

      {/* 2–5. Four Core Ecosystem Pillars (AWS, SBG, AWS SBG IITJ, IIT Jodhpur) */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <BuilderGridMark size={32} />
                <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                  Ecosystem Overview // Four Foundational Pillars
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Explore the complete ecosystem
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Understand the technology, global student program, campus chapter, and institute
                driving cloud-native engineering at IIT Jodhpur. Each topic opens its own dedicated page.
              </p>
            </div>
            <StudioCornerCluster variant="a" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-l border-[#262626]">
            {pillars.map((item) => (
              <div
                key={item.index}
                className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 sm:p-8 flex flex-col justify-between relative hover:bg-[#101010] transition-colors"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="space-y-5 pt-1">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-3">
                      <StudioTile color={item.color} glyph={item.glyph} size={34} />
                      <span className="font-mono text-xs text-neutral-400">
                        {item.index} // {item.eyebrow}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="space-y-2 border-t border-[#262626] pt-4">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs font-mono text-neutral-400">
                        <span
                          className="w-1.5 h-1.5 mt-1.5 shrink-0"
                          style={{ backgroundColor: item.accent }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#262626]">
                  <Link href={item.href} className="ag-btn-light text-xs">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <StudioRibbon label="AWS • Student Builder Groups • IIT Jodhpur" offset={1} />
      </section>

      {/* 6. Technology Areas We Explore */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="blue" glyph="nodes-5" size={32} />
                <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                  Technical Stack // 8 Cloud Domains
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Technology areas we explore
              </h2>
            </div>
            <Link href="/about-aws" className="ag-btn-light text-xs">
              <span>Full AWS Architecture Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#262626]">
            {techAreas.map((tech) => {
              const Icon = tech.icon;
              return (
                <Link
                  key={tech.name}
                  href="/about-aws"
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] p-5 hover:bg-[#121212] transition-colors group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Icon className="w-5 h-5" style={{ color: tech.hex }} />
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-sm font-semibold text-white">{tech.name}</div>
                  <div className="text-xs font-mono text-neutral-400 mt-1">{tech.desc}</div>
                </Link>
              );
            })}
          </div>
        </div>
        <StudioRibbon label="Compute • Storage • Serverless • Generative AI" offset={3} />
      </section>

      {/* 7 & 8. What We Do + Featured Events */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: What We Do */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="pink" glyph="arc" size={30} />
                <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1">
                  Community Practice
                </span>
              </div>
              <h2 className="text-3xl font-semibold text-white">
                What we do as a community
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#262626]">
                {[
                  { title: "Hands-On Workshops", desc: "Live AWS console & CDK sessions", icon: Terminal },
                  { title: "Systems Paper Circle", desc: "Dynamo, Firecracker & Aurora labs", icon: BookOpen },
                  { title: "Buildathons & GameDays", desc: "36-hour campus cloud challenges", icon: Building2 },
                  { title: "Peer Study Cohorts", desc: "Free AWS certification prep tracks", icon: Users },
                ].map((act) => {
                  const Icon = act.icon;
                  return (
                    <div key={act.title} className="bg-[#0a0a0a] border-r border-b border-[#262626] p-5">
                      <Icon className="w-4 h-4 text-[#6BE63E] mb-3" />
                      <div className="text-sm font-semibold text-white">{act.title}</div>
                      <div className="text-xs text-neutral-400 mt-1">{act.desc}</div>
                    </div>
                  );
                })}
              </div>
              <Link href="/activities" className="ag-btn-light text-xs">
                <span>Explore Activities & CLI Labs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right: Featured Events */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="orange" glyph="triangle-3" size={30} />
                <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1">
                  Featured Events
                </span>
              </div>
              <h2 className="text-3xl font-semibold text-white">
                Upcoming & flagship events
              </h2>
              <div className="border-t border-l border-[#262626] divide-y divide-[#262626]">
                <div className="bg-[#0a0a0a] border-r border-[#262626] p-5">
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-[#FF5A00] font-semibold">Flagship Event</span>
                    <span className="text-neutral-400">IIT Jodhpur</span>
                  </div>
                  <div className="text-base font-semibold text-white">Hack-to-Ween 2026</div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Themed campus buildathon bringing student developers together to prototype cloud and AI solutions on AWS.
                  </p>
                </div>
                {EVENTS_DATA.slice(0, 2).map((ev) => (
                  <div key={ev.id} className="bg-[#0a0a0a] border-r border-b border-[#262626] p-5">
                    <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                      <span className="text-[#6BE63E]">{ev.status}</span>
                      <span className="text-neutral-500">{ev.type}</span>
                    </div>
                    <div className="text-sm font-semibold text-white">{ev.title}</div>
                    <div className="text-xs text-neutral-400 font-mono mt-1 flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      <span>{ev.venue}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/events" className="ag-btn-light text-xs">
                <span>View Full Events Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
        <StudioRibbon label="Activities • Workshops • Hack-to-Ween 2026" offset={5} />
      </section>

      {/* 9 & 10. Quick Navigation Directory to All Dedicated Pages */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#262626] mb-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <StudioTile color="green" glyph="circle" size={32} />
                <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                  Site Directory // Dedicated Pages
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Navigate every section
              </h2>
            </div>
            <StudioCornerCluster variant="b" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#262626]">
            {quickRoutes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 hover:bg-[#121212] transition-colors group flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <StudioTile color={route.color} glyph={route.glyph} size={32} />
                  <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-[#6BE63E] transition-colors" />
                </div>
                <div>
                  <div className="text-base font-semibold text-white">{route.title}</div>
                  <div className="text-xs text-neutral-400 mt-1">{route.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <StudioRibbon label="Explore All 8 Dedicated Pages • AWS SBG IITJ" offset={7} />
      </section>

      {/* 11. Join the Community CTA */}
      <HomeJoinCta meetupUrl={SOCIAL_LINKS.meetup} />
    </>
  );
}
