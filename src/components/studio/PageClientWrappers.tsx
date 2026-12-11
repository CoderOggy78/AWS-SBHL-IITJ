"use client";

import React, { useState } from "react";
import { TeamFeatureShowcases } from "@/components/antigravity/TeamFeatureShowcases";
import { CleanJoinModal } from "@/components/antigravity/CleanJoinModal";

export const CommunitySquadsWrapper: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <TeamFeatureShowcases onOpenJoinModal={() => setOpen(true)} />
      <CleanJoinModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};
