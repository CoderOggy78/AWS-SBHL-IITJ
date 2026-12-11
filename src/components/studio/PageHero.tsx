import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  StudioTile,
  StudioColor,
  StudioGlyphType,
  StudioCornerCluster,
  StudioRibbon,
} from "@/components/studio/StudioMarks";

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

export const PageHero: React.FC<PageHeroProps> = ({
  index,
  eyebrow,
  title,
  subtitle,
  color,
  glyph,
  clusterVariant = "a",
  ribbonLabel,
  ribbonOffset = 0,
  actions,
}) => {
  return (
    <section className="bg-black text-white">
      <div className="max-w-[1440px] mx-auto border-x border-[#262626] px-5 sm:px-10 py-12 sm:py-16">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-[#6BE63E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-5 max-w-3xl">
            <div className="inline-flex items-center gap-3">
              <StudioTile color={color} glyph={glyph} size={34} />
              <span className="font-mono text-xs text-neutral-300 border border-[#262626] bg-[#0a0a0a] px-3 py-1.5">
                {index} // {eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
              {title}
            </h1>

            <p className="text-sm sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {actions && <div className="pt-2 flex flex-wrap gap-3">{actions}</div>}
          </div>

          <StudioCornerCluster variant={clusterVariant} />
        </div>
      </div>

      <StudioRibbon label={ribbonLabel} offset={ribbonOffset} />
    </section>
  );
};
