import type { Metadata } from "next";
import { StudioShell } from "@/components/studio/StudioShell";
import { PageHero } from "@/components/studio/PageHero";
import { CommunitySquadsWrapper } from "@/components/studio/PageClientWrappers";
import { CleanTeamDirectory } from "@/components/antigravity/CleanTeamDirectory";

export const metadata: Metadata = {
  title: "Our Team (17 Builders) | AWS SBG IITJ",
  description:
    "Meet the 17 student organizers, technical leads, community managers, social media creators, and faculty coordinator leading AWS SBG at IIT Jodhpur.",
};

export default function TeamPage() {
  return (
    <StudioShell>
      <PageHero
        index="07"
        eyebrow="17 Core Builders"
        title="Leadership & Team Directory"
        subtitle="Meet our Club Lead Vishwanath Barve, Faculty Co-Ordinator Ashwani Dwivedi Sir, and all 17 student builders across Technical, Community, and Social Media squads."
        color="green"
        glyph="triangle-3"
        clusterVariant="a"
        ribbonLabel="Our Team • 17 Builders • IIT Jodhpur"
        ribbonOffset={5}
      />

      <CommunitySquadsWrapper />
      <CleanTeamDirectory defaultExpanded={true} />
    </StudioShell>
  );
}
