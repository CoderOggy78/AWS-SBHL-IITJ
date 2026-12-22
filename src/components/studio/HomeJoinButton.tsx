"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CleanJoinModal } from "@/components/antigravity/CleanJoinModal";

export function HomeJoinButton() {
  const [open, setOpen] = useState(false);
  return <>
    <button className="primary-cta" onClick={() => setOpen(true)}>Join the chapter <ArrowRight size={18} /></button>
    <CleanJoinModal isOpen={open} onClose={() => setOpen(false)} />
  </>;
}
