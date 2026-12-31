import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { HomeJoinButton } from "@/components/studio/HomeJoinButton";
import { EVENTS_DATA, UPCOMING_EVENTS } from "@/data/events";

const explorations = [
  { number: "01", title: "Activities & labs", description: "Get hands-on with cloud workshops, CLI labs and reading circles.", href: "/activities", color: "paper" },
  { number: "02", title: "Learning resources", description: "Find lectures, learning paths and AWS certification resources.", href: "/resources", color: "orange" },
  { number: "03", title: "Chapter events", description: "Meet builders at workshops, community sessions and hackathons.", href: "/events", color: "paper" },
  { number: "04", title: "Our chapter", description: "A student-led community building together at IIT Jodhpur.", href: "/community", color: "lavender" },
  { number: "05", title: "Meet the team", description: "The students and faculty behind our community.", href: "/team", color: "paper" },
  { number: "06", title: "Explore AWS", description: "Start with the services and ideas that power the cloud.", href: "/about-aws", color: "paper" },
];

export default function HomePage() {
  return (
    <StudioShell>
      <div className="editorial-home">
        <section className="editorial-hero" id="top">
          <div className="sky-cloud cloud-one" aria-hidden="true" /><div className="sky-cloud cloud-two" aria-hidden="true" />
          <div className="editorial-width hero-intro">
            <p className="editorial-eyebrow">AWS STUDENT BUILDER GROUP · IIT JODHPUR</p>
            <h1>Build together<span>.</span></h1>
            <p className="hero-subtitle">A little curiosity can go a long way.</p>
          </div>
          <div className="hero-composition" aria-hidden="true">
            <div className="outline-letter outline-one">a</div><div className="outline-letter outline-two">w</div><div className="outline-letter outline-three">s</div>
            <div className="hero-dots"><i/><i/><i/><i/><i/><i/></div>
            <div className="paper-piece paper-note"><small>THE CHAPTER / 01</small><p>For the curious,<br />the builders,<br />and the ones<br />just getting started.</p><span>↘ SCROLL TO EXPLORE</span></div>
            <div className="paper-piece paper-orange"><small>INDIAN INSTITUTE OF TECHNOLOGY JODHPUR</small><strong>Learn.<br />Build.<br />Share.</strong></div>
            <div className="paper-piece paper-stamp"><small>THE STUDENT BUILDER GROUP</small><strong>Cloud is<br /><em>better together.</em></strong><span>EST. IIT JODHPUR ↗</span></div>
          </div>
        </section>

        <section className="editorial-about editorial-section" id="about">
          <div className="editorial-width about-layout"><div><p className="editorial-eyebrow">A STUDENT COMMUNITY</p><h2>Ideas grow<br /><em>when we share.</em></h2></div><div className="about-copy"><p>We’re a student-led community at IIT Jodhpur, learning how the cloud works by building, experimenting and helping each other along the way.</p><Link href="/community">A little more about us <ArrowRight size={16} /></Link></div></div>
        </section>

        <section className="editorial-work editorial-section" id="explore">
          <div className="editorial-width"><div className="editorial-heading"><div><p className="editorial-eyebrow">A PLACE TO BEGIN</p><h2>Find your way in<span>.</span></h2></div><p>There’s more than one way to build. Start wherever you feel curious.</p></div>
            <div className="paper-grid">{explorations.map((item) => <Link className={`exploration-card ${item.color}`} href={item.href} key={item.number}><span className="paper-number">{item.number}</span><div><h3><span>●</span> {item.title}</h3><p>{item.description}</p><span className="paper-link">Explore →</span></div></Link>)}</div>
          </div>
        </section>

        <section className="editorial-night editorial-section" id="community">
          <div className="stars" aria-hidden="true" />
          <div className="editorial-width night-layout"><div><p className="editorial-eyebrow">CLOUD / COMMUNITY / CURIOSITY</p><h2>There’s room<br />for <em>everyone.</em></h2><p>Whether you’re taking your first steps or already building in the cloud, there’s a place for you here.</p><HomeJoinButton /></div><div className="night-orbit atom" aria-hidden="true"><span className="atom-nucleus"/><span className="atom-track atom-track-one"><i/></span><span className="atom-track atom-track-two"><i/></span><span className="atom-track atom-track-three"><i/></span></div></div>
        </section>

        <section className="editorial-events editorial-section" id="events"><div className="editorial-width"><div className="editorial-heading"><div><p className="editorial-eyebrow">FROM THE COMMUNITY</p><h2>What’s happening<span>.</span></h2></div><Link href="/events" className="editorial-text-link">All events <ArrowRight size={16} /></Link></div><div className="editorial-event-list">{[...UPCOMING_EVENTS, ...EVENTS_DATA.slice(0, 2)].map((event, index) => <Link href="/events" key={event.id} className="editorial-event"><span className="event-index">0{index + 1}</span><span className="editorial-event-name">{event.title}</span><span className="editorial-event-date">{event.date} · {event.venue}</span><ArrowRight size={18}/></Link>)}</div></div></section>
        <section className="editorial-closing"><div className="editorial-width"><p className="editorial-eyebrow">THE NEXT IDEA STARTS HERE</p><h2>Let’s build<br /><em>something.</em></h2><Link href="/community">Meet the chapter ↗</Link></div></section>
      </div>
    </StudioShell>
  );
}
