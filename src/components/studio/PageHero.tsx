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

export function PageHero({ eyebrow, title, subtitle, actions }: PageHeroProps) {
  return (
    <section className="page-hero">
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
