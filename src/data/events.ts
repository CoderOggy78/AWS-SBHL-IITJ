import { EventItem } from "@/types/os";
import { SOCIAL_LINKS } from "@/config/socials";

export const EVENTS_DATA: EventItem[] = [
  {
    id: "explore-networking-with-aws",
    title: "Explore Networking with AWS",
    date: "Wed, Nov 18",
    time: "7:30 PM IST",
    venue: "Online",
    type: "Workshop",
    status: "Completed",
    speaker: {
      name: "AWS SBG IITJ",
      title: "Student Builder Group",
      organization: "AWS Student Builder Group — IIT Jodhpur",
    },
    description:
      "Deep dive into AWS networking fundamentals—VPC architecture, subnets, routing, and building connected cloud infrastructure. Attended by 64 builders.",
    registrationUrl: SOCIAL_LINKS.meetup,
    meetupUrl: SOCIAL_LINKS.meetup,
    topics: ["Online", "64 attendees", "AWS Networking", "VPC"],
  },
  {
    id: "cloud-ml-future-of-compute",
    title: "Cloud, ML & the Future of Compute — one conversation at a time",
    date: "Sun, Nov 1",
    time: "6:00 PM IST",
    venue: "Online",
    type: "Builder Session",
    status: "Completed",
    speaker: {
      name: "AWS SBG IITJ",
      title: "Student Builder Group",
      organization: "AWS Student Builder Group — IIT Jodhpur",
    },
    description:
      "Interactive discussion on cloud infrastructure, machine learning workloads, and the evolving compute landscape. Attended by 35 builders.",
    registrationUrl: SOCIAL_LINKS.meetup,
    meetupUrl: SOCIAL_LINKS.meetup,
    topics: ["Online", "35 attendees", "Cloud", "Machine Learning"],
  },
  {
    id: "hack-to-ween-2026",
    title: "Hack-to-Ween 2026 | Halloween Hackathon",
    date: "Tue, Oct 27",
    time: "7:00 PM IST",
    venue: "Online",
    type: "Hackathon",
    status: "Completed",
    speaker: {
      name: "AWS SBG IITJ",
      title: "Student Builder Group",
      organization: "AWS Student Builder Group — IIT Jodhpur",
    },
    description:
      "Themed community hackathon inviting student builders to prototype creative cloud projects and build the future together. Attended by 21 builders.",
    registrationUrl: SOCIAL_LINKS.meetup,
    meetupUrl: SOCIAL_LINKS.meetup,
    topics: ["Online", "21 attendees", "Hackathon", "Builders"],
  },
  {
    id: "aws-certified-cloud-careers",
    title: "AWS Certified: Your Roadmap to Cloud Careers",
    date: "Wed, Oct 21",
    time: "7:00 PM IST",
    venue: "Online",
    type: "Webinar",
    status: "Completed",
    speaker: {
      name: "AWS SBG IITJ",
      title: "Student Builder Group",
      organization: "AWS Student Builder Group — IIT Jodhpur",
    },
    description:
      "Comprehensive roadmap session covering AWS certifications, cloud career pathways, and how students can get certified. Attended by 96 builders.",
    registrationUrl: SOCIAL_LINKS.meetup,
    meetupUrl: SOCIAL_LINKS.meetup,
    topics: ["Online", "96 attendees", "AWS Certified", "Cloud Careers"],
  },
];
