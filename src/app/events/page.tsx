import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, Clock, ExternalLink, ArrowRight, Flame } from "lucide-react";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { StudioRibbon } from "@/components/studio/StudioMarks";
import { EVENTS_DATA } from "@/data/events";
import { SOCIAL_LINKS } from "@/config/socials";

export const metadata: Metadata = {
  title: "Events & Hack-to-Ween 2026 | AWS SBG IITJ",
  description:
    "Explore upcoming and past events at AWS Student Builder Group IIT Jodhpur, including Hack-to-Ween 2026, hands-on workshops, and AWS Meetup sessions.",
};

export default function EventsPage() {
  const upcomingEvents = EVENTS_DATA.filter((e) => e.status !== "Completed");
  const pastEvents = EVENTS_DATA.filter((e) => e.status === "Completed");

  return (
    <StudioShell>
      <PageHero
        index="06"
        eyebrow="Calendar & Archive"
        title="Chapter Events & Buildathons"
        subtitle="Join upcoming AWS workshops, technical sessions, and campus hackathons—or explore past session archives at IIT Jodhpur."
        color="orange"
        glyph="nodes-5"
        clusterVariant="c"
        ribbonLabel="Events • Hack-to-Ween 2026 • Meetups"
        ribbonOffset={6}
        actions={
          <>
            <a
              href={SOCIAL_LINKS.meetup}
              target="_blank"
              rel="noopener noreferrer"
              className="ag-btn-black text-xs"
            >
              <span>RSVP on AWS Meetup</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link href="/activities" className="ag-btn-light text-xs">
              <span>Explore Activities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </>
        }
      />

      {/* Flagship Highlight: Hack-to-Ween 2026 */}
      <section className="bg-black">
        <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-16 space-y-12">
          <div className="bg-[#0a0a0a] border border-[#262626] p-6 sm:p-10 relative">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#FF5A00]" />
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FF5A00]">
                  <Flame className="w-4 h-4" />
                  <span>Flagship Buildathon // 2026</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold text-white">
                  Hack-to-Ween 2026 — IIT Jodhpur
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Our themed cloud &amp; AI buildathon challenging student teams at IIT Jodhpur
                  to design, deploy, and demo working cloud-native applications using AWS
                  serverless, containers, and Amazon Bedrock.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="px-2.5 py-1 bg-black border border-[#262626] text-neutral-300">
                    Cloud Architecture
                  </span>
                  <span className="px-2.5 py-1 bg-black border border-[#262626] text-neutral-300">
                    Generative AI
                  </span>
                  <span className="px-2.5 py-1 bg-black border border-[#262626] text-[#6BE63E]">
                    Student Builders
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-3 shrink-0">
                <a
                  href={SOCIAL_LINKS.meetup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-btn-black text-xs"
                >
                  <span>Follow Event Updates</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ag-btn-light text-xs"
                >
                  <span>Join Community Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="space-y-6">
            <div className="font-mono text-xs text-[#6BE63E]">Upcoming &amp; Scheduled Sessions</div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
              {upcomingEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#6BE63E]">{ev.status}</span>
                      <span className="text-neutral-500">{ev.type}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{ev.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{ev.description}</p>
                    <div className="space-y-1.5 pt-2 text-[11px] font-mono text-neutral-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#FF5A00]" />
                        <span>{ev.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#007BFF]" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#6BE63E]" />
                        <span>{ev.venue}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={ev.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ag-btn-light text-xs w-full py-2"
                  >
                    <span>Register / RSVP</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Past Events Archive */}
          <div className="space-y-6">
            <div className="font-mono text-xs text-neutral-400">Past Sessions Archive</div>
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#262626]">
              {pastEvents.map((ev) => (
                <div key={ev.id} className="bg-[#0a0a0a] border-r border-b border-[#262626] p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-neutral-400">{ev.status}</span>
                    <span className="text-neutral-500">{ev.type}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{ev.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{ev.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {ev.topics.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-mono bg-black border border-[#262626] text-neutral-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <StudioRibbon label="Events Archive • IIT Jodhpur" offset={2} />
      </section>
    </StudioShell>
  );
}
