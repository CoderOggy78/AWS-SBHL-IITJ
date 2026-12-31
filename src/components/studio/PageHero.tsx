import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { StudioColor, StudioGlyphType } from "@/components/studio/StudioMarks";

interface PageHeroProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  color: StudioColor;
  glyph: StudioGlyphType;
  clusterVariant?: "a" | "b" | "c";
  ribbonLabel: string;
  ribbonOffset?: number;
  actions?: React.ReactNode;
}

export function PageHero({ index, eyebrow, title, subtitle, actions }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-art" aria-hidden="true"><span className="page-hero-outline">sbg</span><span className="page-hero-dots"><i/><i/><i/><i/><i/></span><span className="page-hero-index">{index} / IIT JODHPUR</span></div>
      <div className="content-width">
        <Link href="/" className="back-link"><ArrowLeft size={15} /> Home</Link>
        <div className="section-kicker">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {actions && <div className="page-actions">{actions}</div>}
      </div>
    </section>
  );
}
