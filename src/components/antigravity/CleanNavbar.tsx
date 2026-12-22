"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { ChapterBrand } from "@/components/studio/ChapterBrand";

const aboutLinks = [
  { href: "/about-aws", label: "About AWS" },
  { href: "/about-sbg", label: "Student Builder Groups" },
  { href: "/iit-jodhpur", label: "About IIT Jodhpur" },
];
const mainLinks = [
  { href: "/community", label: "Chapter" },
  { href: "/activities", label: "Activities" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/resources", label: "Resources" },
];

export function CleanNavbar({ onOpenJoinModal }: { onOpenJoinModal: () => void }) {
  const pathname = usePathname();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (!aboutRef.current?.contains(event.target as Node)) setAboutOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAboutOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeMenus = () => { setAboutOpen(false); setMobileOpen(false); };
  const join = () => { closeMenus(); onOpenJoinModal(); };

  return (
    <header className="site-header">
      <div className="header-inner">
        <ChapterBrand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/" className={pathname === "/" ? "nav-link active" : "nav-link"} onClick={closeMenus}>Home</Link>
          <div className="about-menu" ref={aboutRef}>
            <button className={aboutLinks.some(l => l.href === pathname) ? "nav-link active" : "nav-link"} aria-expanded={aboutOpen} aria-controls="about-links" onClick={() => setAboutOpen(!aboutOpen)}>
              About <ChevronDown size={15} className={aboutOpen ? "chevron open" : "chevron"} />
            </button>
            {aboutOpen && <div className="about-popover" id="about-links">
              {aboutLinks.map(l => <Link key={l.href} href={l.href} onClick={closeMenus} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>)}
            </div>}
          </div>
          {mainLinks.map(l => <Link key={l.href} href={l.href} className={pathname === l.href ? "nav-link active" : "nav-link"} aria-current={pathname === l.href ? "page" : undefined} onClick={closeMenus}>{l.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="join-nav" onClick={join}>Join chapter <ArrowUpRight size={16} /></button>
          <button className="menu-toggle" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {mobileOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        {[{ href: "/", label: "Home" }, ...aboutLinks, ...mainLinks].map(l =>
          <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""} onClick={closeMenus}>{l.label}</Link>
        )}
      </nav>}
    </header>
  );
}
