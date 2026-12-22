"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, MessageCircle, Users, X } from "lucide-react";
import { SOCIAL_LINKS } from "@/config/socials";
import { LinkedinIcon } from "@/components/ui/BrandIcons";

const channels = [
  { title: "WhatsApp community", description: "Discuss with fellow builders and get chapter updates.", href: SOCIAL_LINKS.whatsapp, icon: MessageCircle },
  { title: "AWS Meetup chapter", description: "RSVP for workshops and community sessions.", href: SOCIAL_LINKS.meetup, icon: Users },
  { title: "LinkedIn", description: "Follow chapter news and session recaps.", href: SOCIAL_LINKS.linkedin, icon: LinkedinIcon },
];

export function CleanJoinModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog data-lenis-prevent ref={ref} className="join-dialog" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="join-title">
      <div className="dialog-content">
        <button className="dialog-close" onClick={onClose} aria-label="Close dialog"><X size={20} /></button>
        <div className="section-kicker">IIT Jodhpur chapter</div>
        <h2 id="join-title">Join the community</h2>
        <p>Connect with the AWS Student Builder Group through one of our community channels.</p>
        <div className="channel-list">
          {channels.map(({ title, description, href, icon: Icon }) => <a key={title} href={href} target="_blank" rel="noopener noreferrer">
            <span className="channel-icon"><Icon size={20} className="h-5 w-5" /></span>
            <span><strong>{title}</strong><small>{description}</small></span><ArrowUpRight size={17} />
          </a>)}
        </div>
      </div>
    </dialog>
  );
}
