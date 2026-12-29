import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ExternalLink, ArrowRight, Users, Globe } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { StudioRibbon } from "@/components/studio/StudioMarks";
import { EVENTS_DATA, UPCOMING_EVENTS } from "@/data/events";
import { SOCIAL_LINKS } from "@/config/socials";

export const metadata: Metadata = {
  title: "Events Archive | AWS SBG IITJ",
  description:
    "Verified past events and upcoming session announcements for AWS Student Builder Group — IIT Jodhpur on Meetup, including Hack-to-Ween 2026 and Explore Networking with AWS.",
};

export default function EventsPage() {
  return (
    <StudioShell>
      <PageHero
        index="06"
        eyebrow="Meetup Archive"
        title="Chapter Events"
        subtitle="Verified sessions, technical workshops, and Hack-to-Ween 2026 hosted by AWS Student Builder Group — IIT Jodhpur."
        color="orange"
        glyph="nodes-5"
        clusterVariant="c"
        ribbonLabel="Events • Hack-to-Ween 2026 • AWS Meetup"
        ribbonOffset={6}
        actions={
          <>
            <a
              href={SOCIAL_LINKS.meetup}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn-black text-xs"
            >
              <span>Official AWS Meetup Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link href="/activities" className="ag-btn-light text-xs">
              <span>Explore Activities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </>
        }
      />

      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 space-y-12">
          {/* Upcoming Events Banner */}
          <div className="bg-[#0a0a0a] border border-[#262626] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="font-mono text-xs text-[#6BE63E]">Upcoming Events</div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                {UPCOMING_EVENTS[0].title}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400">
                {UPCOMING_EVENTS[0].description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-300">
              <span>{UPCOMING_EVENTS[0].date}</span>
              <span>{UPCOMING_EVENTS[0].time}</span>
              <span>{UPCOMING_EVENTS[0].venue}</span>
              <span>{UPCOMING_EVENTS[0].topics[1]} at listing</span>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SOCIAL_LINKS.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="ag-btn-black text-xs"
              >
                <span>View on Meetup</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="ag-btn-light text-xs"
              >
                <span>Join WhatsApp Hub</span>
              </a>
            </div>
          </div>

          {/* Verified Past Events List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#262626] pb-4">
              <div className="font-mono text-xs text-[#FF5A00]">
                Past Events ({EVENTS_DATA.length} Featured)
              </div>
              <div className="font-mono text-xs text-neutral-400">AWS SBG IIT Jodhpur</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#262626]">
              {EVENTS_DATA.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 sm:p-8 flex flex-col justify-between gap-6 hover:bg-[#101010] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="px-2 py-0.5 bg-black border border-[#262626] text-[#6BE63E]">
                        {ev.type}
                      </span>
                      <span className="text-neutral-400 inline-flex items-center gap-1.5">
                        <Globe className="w-3 h-3" />
                        <span>{ev.venue}</span>
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white leading-snug">
                      {ev.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {ev.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-neutral-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#FF5A00]" />
                        <span>{ev.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#007BFF]" />
                        <span>{ev.time}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#6BE63E]" />
                        <span>{ev.topics[1]}</span>
                      </span>
                    </div>
                  </div>

                  <a
                    href={ev.meetupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ag-btn-light text-xs w-full py-2.5"
                  >
                    <span>View on AWS Meetup</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
        <StudioRibbon label="Verified Events Archive • AWS SBG IITJ" offset={2} />
      </section>
    </StudioShell>
  );
}
