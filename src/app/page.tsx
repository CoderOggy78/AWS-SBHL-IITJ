import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Code2, Database, Globe, Layers, Lock, Server, Sparkles, Users, Zap } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";

import { HomeJoinButton } from "@/components/studio/HomeJoinButton";
import { EVENTS_DATA, UPCOMING_EVENTS } from "@/data/events";

const paths = [
  { title: "Activities & labs", description: "Get hands-on with AWS CLI labs, workshops and peer reading circles.", href: "/activities", icon: Code2, label: "Practice" },
  { title: "Learning resources", description: "Explore curated lectures, certification badges and cloud learning paths.", href: "/resources", icon: BookOpen, label: "Learn" },
  { title: "Chapter events", description: "Find workshops, builder sessions and hackathons from our community.", href: "/events", icon: CalendarDays, label: "Connect" },
];
const topics = [
  { name: "Compute & containers", detail: "EC2, ECS, EKS", icon: Server },
  { name: "Storage", detail: "S3, EBS, Glacier", icon: Layers },
  { name: "Networking", detail: "VPC, Route 53, CloudFront", icon: Globe },
  { name: "Databases", detail: "RDS, Aurora, DynamoDB", icon: Database },
  { name: "Security & identity", detail: "IAM, KMS, GuardDuty", icon: Lock },
  { name: "Serverless", detail: "Lambda, API Gateway", icon: Zap },
  { name: "AI & machine learning", detail: "SageMaker, Amazon Bedrock", icon: Sparkles },
];

export default function HomePage() {
  return (
    <StudioShell>
      <section className="home-hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> AWS Student Builder Group · IIT Jodhpur</div>
            <h1>Build on the cloud.<br />Build together.</h1>
            <p>Join the student-led AWS community at IIT Jodhpur. Learn cloud architecture, explore generative AI and build real systems with fellow students.</p>
            <div className="hero-actions">
              <HomeJoinButton />
              <Link href="/about-aws" className="hero-text-link">Explore AWS <ArrowRight size={17} /></Link>
            </div>
          </div>

        </div>
      </section>

      <section className="home-section paths-section">
        <div className="content-width">
          <div className="section-heading">
            <div><div className="section-kicker">Start exploring</div><h2>Find your way to build</h2></div>
            <p>Practical learning and community experiences for every stage.</p>
          </div>
          <div className="path-grid">
            {paths.map(({ title, description, href, icon: Icon, label }) =>
              <Link href={href} className="path-card" key={href}>
                <div className="path-card-top"><span className="path-icon"><Icon size={23} strokeWidth={1.7} /></span><span className="path-label">{label}</span></div>
                <h3>{title}</h3><p>{description}</p>
                <span className="card-link">Explore <ArrowRight size={16} /></span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="home-section topics-section">
        <div className="content-width topic-layout">
          <div className="topic-intro">
            <div className="section-kicker">Cloud foundations</div>
            <h2>What we explore</h2>
            <p>From infrastructure fundamentals to AI, discover the AWS services we use in our sessions.</p>
            <Link href="/about-aws" className="card-link">Explore AWS guide <ArrowRight size={16} /></Link>
          </div>
          <div className="topic-list">
            {topics.map(({ name, detail, icon: Icon }) => <Link href="/about-aws" key={name} className="topic-item">
              <Icon size={19} strokeWidth={1.7} /><span><strong>{name}</strong><small>{detail}</small></span><ArrowRight size={15} className="topic-arrow" />
            </Link>)}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="content-width">
          <div className="section-heading">
            <div><div className="section-kicker">From the chapter</div><h2>Upcoming & recent events</h2></div>
            <Link href="/events" className="card-link">View event archive <ArrowRight size={16} /></Link>
          </div>
          <div className="event-list">
            {[...UPCOMING_EVENTS, ...EVENTS_DATA.slice(0, 2)].map(ev => <Link href="/events" key={ev.id} className="event-row">
              <span className="event-date"><CalendarDays size={18} /> {ev.date}</span>
              <span className="event-title">{ev.title}</span>
              <span className="event-type">{ev.type}</span><ArrowRight size={17} />
            </Link>)}
          </div>
        </div>
      </section>

      <section className="community-band">
        <div className="content-width community-band-inner">
          <span className="community-icon"><Users size={27} strokeWidth={1.6} /></span>
          <div><h2>Meet the chapter</h2><p>Discover our student leadership, squads and community at IIT Jodhpur.</p></div>
          <Link href="/community" className="card-link">About the chapter <ArrowRight size={16} /></Link>
        </div>
      </section>
    </StudioShell>
  );
}
