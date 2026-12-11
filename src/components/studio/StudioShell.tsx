"use client";

import React, { useState } from "react";
import { CleanNavbar } from "@/components/antigravity/CleanNavbar";
import { CleanFooter } from "@/components/antigravity/CleanFooter";
import { CleanJoinModal } from "@/components/antigravity/CleanJoinModal";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

interface StudioShellProps {
  children: React.ReactNode;
}

export const StudioShell: React.FC<StudioShellProps> = ({ children }) => {
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-[#6BE63E] selection:text-black">
        <CleanNavbar onOpenJoinModal={() => setJoinModalOpen(true)} />
        <main className="flex-1 w-full overflow-x-hidden">{children}</main>
        <CleanFooter />
        <CleanJoinModal
          isOpen={joinModalOpen}
          onClose={() => setJoinModalOpen(false)}
        />
      </div>
    </SmoothScroll>
  );
};
