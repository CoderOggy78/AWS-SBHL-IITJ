"use client";

import { useState } from "react";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CleanNavbar } from "@/components/antigravity/CleanNavbar";
import { CleanFooter } from "@/components/antigravity/CleanFooter";
import { CleanJoinModal } from "@/components/antigravity/CleanJoinModal";

export function StudioShell({ children }: { children: React.ReactNode }) {
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  return (
    <div className="studio-site">
      <SmoothScroll />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <CleanNavbar onOpenJoinModal={() => setJoinModalOpen(true)} />
      <main id="main-content">{children}</main>
      <CleanFooter />
      <CleanJoinModal isOpen={joinModalOpen} onClose={() => setJoinModalOpen(false)} />
    </div>
  );
}
