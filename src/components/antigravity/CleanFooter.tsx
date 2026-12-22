"use client";

import Link from "next/link";
import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { ChapterBrand } from "@/components/studio/ChapterBrand";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { SOCIAL_LINKS } from "@/config/socials";

export function CleanFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-about">
            <ChapterBrand />
            <p>A student-led cloud community at the Indian Institute of Technology Jodhpur.</p>
            <div className="social-links">
              <a href={SOCIAL_LINKS.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><LinkedinIcon className="h-4 w-4" /></a>
              <a href={SOCIAL_LINKS.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /></a>
              <a href={SOCIAL_LINKS.email} aria-label="Email"><Mail size={17} /></a>
            </div>
          </div>
          <div><h2>Explore</h2><Link href="/about-aws">About AWS</Link><Link href="/about-sbg">Student Builder Groups</Link><Link href="/community">Our chapter</Link><Link href="/iit-jodhpur">IIT Jodhpur</Link></div>
          <div><h2>Community</h2><Link href="/activities">Activities & labs</Link><Link href="/events">Events</Link><Link href="/team">Team</Link><Link href="/resources">Learning resources</Link></div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AWS Student Builder Group · IIT Jodhpur. Student-led community.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <ArrowUp size={15} /></button>
        </div>
      </div>
    </footer>
  );
}
