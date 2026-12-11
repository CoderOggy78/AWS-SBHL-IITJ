import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Server, Database, Lock, Cpu, Layers, Cloud, Sparkles } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { StudioRibbon } from "@/components/studio/StudioMarks";

export const metadata: Metadata = {
  title: "About AWS | AWS Student Builder Group IITJ",
  description:
    "Learn cloud computing fundamentals, AWS global infrastructure, core services, AI/ML, security, serverless, and student learning pathways.",
};

export default function AboutAwsPage() {
  const coreDomains = [
    {
      name: "Compute & Containers",
      services: "Amazon EC2, AWS Lambda, Amazon ECS, AWS Fargate, Amazon EKS",
      desc: "Virtual servers, serverless functions, and managed Kubernetes clusters that scale elastically from a single prototype to millions of requests.",
      icon: Server,
      hex: "#FF5A00",
    },
    {
      name: "Storage & Content Delivery",
      services: "Amazon S3, Amazon EBS, Amazon EFS, Amazon CloudFront",
      desc: "Durable object storage designed for 99.999999999% (11 nines) durability, high-throughput block volumes, and global edge caching.",
      icon: Layers,
      hex: "#6BE63E",
    },
    {
      name: "Networking & DNS",
      services: "Amazon VPC, Route 53, AWS Direct Connect, API Gateway",
      desc: "Isolated virtual private clouds with custom CIDR routing, public/private subnets, NAT gateways, and global anycast DNS.",
      icon: Globe,
      hex: "#007BFF",
    },
    {
      name: "Databases & Analytics",
      services: "Amazon RDS, Amazon Aurora, Amazon DynamoDB, Redshift",
      desc: "Managed relational engines alongside single-digit-millisecond NoSQL key-value stores built for planet-scale applications.",
      icon: Database,
      hex: "#A855F7",
    },
    {
      name: "Security & Identity",
      services: "AWS IAM, AWS KMS, AWS WAF, Amazon GuardDuty",
      desc: "Fine-grained least-privilege access control, hardware-backed encryption keys, and continuous threat detection.",
      icon: Lock,
      hex: "#FF3B8B",
    },
    {
      name: "AI, ML & Generative AI",
      services: "Amazon Bedrock, Amazon SageMaker, Amazon Q",
      desc: "Managed foundation model APIs, RAG knowledge bases, and end-to-end machine learning training and inference pipelines.",
      icon: Sparkles,
      hex: "#6BE63E",
    },
  ];

  return (
    <StudioShell>
      <PageHero
        index="01"
        eyebrow="Cloud Platform"
        title="Amazon Web Services (AWS)"
        subtitle="On-demand cloud computing infrastructure, distributed systems primitives, and generative AI platforms powering modern software engineering."
        color="orange"
        glyph="bowtie"
        clusterVariant="a"
        ribbonLabel="About AWS • Global Cloud Infrastructure"
        ribbonOffset={1}
        actions={
          <>
            <Link href="/resources" className="ag-btn-black text-xs">
              <span>Start Learning Pathways</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/about-sbg" className="ag-btn-light text-xs">
              <span>Discover Student Builder Groups</span>
            </Link>
          </>
        }
      />

      {/* Cloud Fundamentals & Global Infrastructure */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 space-y-4">
              <div className="font-mono text-xs text-[#FF5A00]">01 // Cloud Computing Fundamentals</div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                What is Cloud Computing &amp; Why AWS Matters
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Cloud computing is the on-demand delivery of compute power, database storage,
                applications, and IT resources over the internet with pay-as-you-go pricing.
                Instead of buying and maintaining physical servers, builders provision exact
                capacity in seconds.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Launched in 2006, Amazon Web Services pioneered modern cloud infrastructure
                (S3, SQS, EC2) and today provides over 200 featured services used by startups,
                universities, research labs, and global enterprises.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 space-y-4">
              <div className="font-mono text-xs text-[#6BE63E]">02 // Global Infrastructure</div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Regions, Availability Zones &amp; Edge Locations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-black border border-[#262626]">
                  <Cloud className="w-4 h-4 text-[#FF5A00] mb-2" />
                  <div className="text-sm font-semibold text-white">AWS Regions</div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Geographic areas (e.g., ap-south-1 Mumbai, ap-south-2 Hyderabad) hosting isolated clusters.
                  </p>
                </div>
                <div className="p-4 bg-black border border-[#262626]">
                  <Cpu className="w-4 h-4 text-[#6BE63E] mb-2" />
                  <div className="text-sm font-semibold text-white">Availability Zones</div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Physically separated data centers with independent power, cooling, and low-latency fiber.
                  </p>
                </div>
                <div className="p-4 bg-black border border-[#262626]">
                  <Globe className="w-4 h-4 text-[#007BFF] mb-2" />
                  <div className="text-sm font-semibold text-white">Edge Locations</div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Global CDN points of presence powering CloudFront and Route 53 DNS resolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <StudioRibbon label="Compute • Storage • Databases • Security • AI" offset={3} />
      </section>

      {/* Core Service Domains */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16">
          <div className="mb-10 pb-6 border-b border-[#262626]">
            <div className="font-mono text-xs text-neutral-400 mb-2">03 // Service Ecosystem</div>
            <h2 className="text-3xl font-semibold text-white">Core AWS Service Domains</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
            {coreDomains.map((dom) => {
              const Icon = dom.icon;
              return (
                <div
                  key={dom.name}
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 space-y-3 relative"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ backgroundColor: dom.hex }} />
                  <Icon className="w-5 h-5" style={{ color: dom.hex }} />
                  <h3 className="text-lg font-semibold text-white">{dom.name}</h3>
                  <div className="text-xs font-mono text-[#6BE63E]">{dom.services}</div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{dom.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 p-6 sm:p-8 bg-[#0a0a0a] border border-[#262626] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-base font-semibold text-white">Ready to practice with AWS CLI &amp; Free Courses?</div>
              <div className="text-xs text-neutral-400 mt-1">
                Explore our curated 50 YouTube lectures, 100 free badges, and research paper CLI labs.
              </div>
            </div>
            <Link href="/resources" className="ag-btn-black text-xs shrink-0">
              <span>Open Learning Resources</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
