"use client";

import React from "react";

export type StudioColor = "orange" | "green" | "blue" | "purple" | "pink";

export const STUDIO_COLORS: Record<StudioColor, { bright: string; dark: string }> = {
  orange: { bright: "#FF5A00", dark: "#9B2C00" },
  green: { bright: "#6BE63E", dark: "#374405" },
  blue: { bright: "#007BFF", dark: "#003459" },
  purple: { bright: "#A855F7", dark: "#51108B" },
  pink: { bright: "#FF3B8B", dark: "#8F0A3C" },
};

/**
 * Authentic AWS wordmark with signature orange smile curve
 */
export const AwsWordmark: React.FC<{ className?: string; width?: number }> = ({
  className = "",
  width = 44,
}) => {
  const height = Math.round((width / 44) * 26);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 88 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="AWS"
    >
      {/* a w s */}
      <text
        x="4"
        y="30"
        fill="#FFFFFF"
        fontFamily="'Google Sans Flex', 'Plus Jakarta Sans', Arial, sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="-1.2"
      >
        aws
      </text>
      {/* Signature orange smile */}
      <path
        d="M6 38.5C22 48.5 52 48.5 72 39"
        stroke="#FF9900"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M66.5 36.2L73.8 38.6L70.2 45.4"
        stroke="#FF9900"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Signature 5x5 Checkerboard Grid Mark from AWS Builder Community Design Studio
 */
export const BuilderGridMark: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = "",
}) => {
  const cols: StudioColor[] = ["orange", "green", "blue", "purple", "pink"];
  // Alternating bright/dark pattern matching the studio mark:
  // Col 0 (orange): D, B, D, B, D
  // Col 1 (green):  B, D, B, D, B
  // Col 2 (blue):   D, B, D, B, D
  // Col 3 (purple): B, D, B, D, B
  // Col 4 (pink):   D, B, D, B, D
  const cells: React.ReactNode[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const isBright = (row + col) % 2 === 1;
      const color = STUDIO_COLORS[cols[col]];
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={col * 10}
          y={row * 10}
          width="10"
          height="10"
          fill={isBright ? color.bright : color.dark}
        />
      );
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="AWS Student Builder Group Grid Mark"
    >
      {cells}
    </svg>
  );
};

export type StudioGlyphType =
  | "arc"
  | "aperture"
  | "bowtie"
  | "halfmoon"
  | "cross"
  | "metaball-double"
  | "nodes-5"
  | "metaball-diag"
  | "circle"
  | "ring-4"
  | "triangle-3";

interface StudioTileProps {
  color: StudioColor;
  glyph: StudioGlyphType;
  size?: number;
  className?: string;
}

/**
 * Geometric Bauhaus/Metaball icon tile from the AWS Builder Community Design Studio
 */
export const StudioTile: React.FC<StudioTileProps> = ({
  color,
  glyph,
  size = 56,
  className = "",
}) => {
  const bg = STUDIO_COLORS[color].bright;

  const renderGlyph = () => {
    switch (glyph) {
      case "arc":
        return (
          <path
            d="M28 72C28 47.7 47.7 28 72 28V43C56 43 43 56 43 72H28Z"
            fill="#000000"
          />
        );
      case "aperture":
        return (
          <g fill="#000000">
            <path d="M20 20H46C46 34.36 34.36 46 20 46V20Z" />
            <path d="M80 20V46C65.64 46 54 34.36 54 20H80Z" />
            <path d="M20 80V54C34.36 54 46 65.64 46 80H20Z" />
            <path d="M80 80H54C54 65.64 65.64 54 80 54V80Z" />
          </g>
        );
      case "bowtie":
        return (
          <g fill="#000000">
            <path d="M24 22C39.46 22 48 34.54 48 50C48 65.46 39.46 78 24 78V22Z" />
            <path d="M76 22C60.54 22 52 34.54 52 50C52 65.46 60.54 78 76 78V22Z" />
          </g>
        );
      case "halfmoon":
        return (
          <path
            d="M60 22C42.33 22 30 34.54 30 50C30 65.46 42.33 78 60 78V22Z"
            fill="#000000"
          />
        );
      case "cross":
        return (
          <g fill="#000000">
            <path d="M18 46C34 46 46 34 46 18H36C36 28.5 28.5 36 18 36V46Z" />
            <path d="M82 46C66 46 54 34 54 18H64C64 28.5 71.5 36 82 36V46Z" />
            <path d="M18 54C34 54 46 66 46 82H36C36 71.5 28.5 64 18 64V54Z" />
            <path d="M82 54C66 54 54 66 54 82H64C64 71.5 71.5 64 82 64V54Z" />
          </g>
        );
      case "metaball-double":
        return (
          <g fill="#000000">
            <circle cx="30" cy="34" r="12" />
            <circle cx="70" cy="34" r="12" />
            <rect x="30" y="27" width="40" height="14" rx="7" />
            <circle cx="30" cy="66" r="12" />
            <circle cx="70" cy="66" r="12" />
            <rect x="30" y="59" width="40" height="14" rx="7" />
          </g>
        );
      case "nodes-5":
        return (
          <g fill="#000000">
            <circle cx="50" cy="50" r="14" />
            <circle cx="25" cy="25" r="9.5" />
            <circle cx="75" cy="25" r="9.5" />
            <circle cx="25" cy="75" r="9.5" />
            <circle cx="75" cy="75" r="9.5" />
          </g>
        );
      case "metaball-diag":
        return (
          <g fill="#000000">
            <circle cx="32" cy="32" r="13" />
            <circle cx="68" cy="68" r="13" />
            <path d="M27 37L37 27L73 63L63 73Z" />
          </g>
        );
      case "circle":
        return <circle cx="50" cy="50" r="22" fill="#000000" />;
      case "ring-4":
        return (
          <g fill="#000000">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M32 18C24.27 18 18 24.27 18 32V68C18 75.73 24.27 82 32 82H68C75.73 82 82 75.73 82 68V32C82 24.27 75.73 18 68 18H32ZM50 35C41.72 35 35 41.72 35 50C35 58.28 41.72 65 50 65C58.28 65 65 58.28 65 50C65 41.72 58.28 35 50 35Z"
            />
          </g>
        );
      case "triangle-3":
        return (
          <g fill="#000000">
            <circle cx="50" cy="30" r="13" />
            <circle cx="32" cy="66" r="13" />
            <circle cx="68" cy="66" r="13" />
          </g>
        );
    }
  };

  return (
    <div
      className={`shrink-0 flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size, backgroundColor: bg }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {renderGlyph()}
      </svg>
    </div>
  );
};

/**
 * Stepped Diagonal Brand Lockup matching Image 4:
 * [aws] [5x5 Grid] -> [Student Builder Group] -> [IIT JODHPUR]
 */
export const SteppedBrandLockup: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <div className={`inline-flex flex-col items-start select-none max-w-full ${className}`}>
      {/* Top step: IIT JODHPUR in bright lime green */}
      <div className="flex items-stretch ml-[150px] sm:ml-[340px]">
        <div className="bg-[#6BE63E] text-black font-mono text-xs sm:text-base font-medium tracking-tight px-4 sm:px-8 py-2.5 sm:py-4 whitespace-nowrap">
          IIT JODHPUR
        </div>
      </div>

      {/* Middle step: Student Builder Group in pure white */}
      <div className="flex items-stretch ml-[52px] sm:ml-[96px]">
        <div className="bg-white text-black font-mono text-xs sm:text-lg font-medium tracking-tight px-4 sm:px-8 py-2.5 sm:py-4 whitespace-nowrap">
          Student Builder Group
        </div>
      </div>

      {/* Bottom step: aws wordmark + 5x5 checkerboard grid */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <AwsWordmark width={38} className="sm:w-[44px]" />
        <BuilderGridMark size={40} className="sm:w-[48px] sm:h-[48px]" />
      </div>
    </div>
  );
};

/**
 * Horizontal Lockup matching Reference Images 3 & 5:
 * [aws] [5x5 Grid] [ Builder Group ] [ Indian Institute of Technology Jodhpur ]
 */
export const IitjStudioLockup: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <div className={`inline-flex flex-wrap items-stretch border border-[#262626] bg-black select-none max-w-full ${className}`}>
      <div className="flex items-center px-3 py-2 border-r border-[#262626]">
        <AwsWordmark width={34} />
      </div>
      <div className="flex items-center">
        <BuilderGridMark size={44} className="h-full w-auto" />
      </div>
      <div className="bg-white text-black font-mono text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 flex items-center whitespace-nowrap">
        Builder Group
      </div>
      <div className="bg-[#6BE63E] text-black font-mono text-xs sm:text-sm font-medium px-4 sm:px-6 py-2.5 flex items-center">
        Indian Institute of Technology Jodhpur
      </div>
    </div>
  );
};

/**
 * Signature ASCII Mountain & Sun Art from Reference Image 3
 */
export const AsciiMountainArt: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const art = `                          .:####:
                          #######
                          #######
                          .:####:
              ::
             ####
            ######:         :##.
           #########       :#####:
          .###########:   :#########
         :############## :###########:::.
        :##############################:::::.
       #################################::::::::
      .#################################::::::::::
     .#################################:::::::::::::.
    :#################################::::::::::::::::.
   :#################################:::::::::::::::::::
  ##################################:::::::::::::::::::::..
 .#################################::::::::::::::::::::......
.#################################:::::::::::::::::::.........
:#################################:::::::::::::::::............
:#################################:::::::::::::::::..............`;

  return (
    <pre
      className={`font-mono text-[8px] sm:text-[10px] leading-[1.15] text-white/90 select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {art}
    </pre>
  );
};

/**
 * Stepped Checkerboard StudioTile Mosaic from Reference Image 1 & 5
 */
export const StudioCheckerboardMosaic: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <div className={`grid grid-cols-5 gap-0 border border-[#262626] bg-black w-fit ${className}`}>
      {/* Row 1 */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="green" glyph="metaball-diag" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="purple" glyph="bowtie" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <StudioTile color="pink" glyph="cross" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />

      {/* Row 2 */}
      <StudioTile color="pink" glyph="ring-4" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="blue" glyph="metaball-double" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="green" glyph="nodes-5" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />

      {/* Row 3 */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="green" glyph="circle" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="purple" glyph="bowtie" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <StudioTile color="blue" glyph="metaball-double" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />

      {/* Row 4 */}
      <StudioTile color="orange" glyph="aperture" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="pink" glyph="cross" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black" />
      <StudioTile color="green" glyph="triangle-3" size={56} className="w-12 h-12 sm:w-14 sm:h-14" />
    </div>
  );
};

/**
 * Compact Stepped Tile Cluster for Section Headers
 */
export const StudioCornerCluster: React.FC<{
  variant?: "a" | "b" | "c";
  className?: string;
}> = ({ variant = "a", className = "" }) => {
  const sets: Record<
    "a" | "b" | "c",
    Array<{ color: StudioColor; glyph: StudioGlyphType } | null>
  > = {
    a: [
      null,
      { color: "green", glyph: "nodes-5" },
      { color: "pink", glyph: "arc" },
      { color: "blue", glyph: "aperture" },
      null,
      { color: "orange", glyph: "triangle-3" },
    ],
    b: [
      { color: "purple", glyph: "metaball-double" },
      null,
      { color: "green", glyph: "cross" },
      null,
      { color: "blue", glyph: "bowtie" },
      { color: "pink", glyph: "circle" },
    ],
    c: [
      null,
      { color: "orange", glyph: "halfmoon" },
      { color: "purple", glyph: "ring-4" },
      { color: "green", glyph: "metaball-diag" },
      { color: "blue", glyph: "nodes-5" },
      null,
    ],
  };

  const items = sets[variant];

  return (
    <div
      className={`hidden md:grid grid-cols-3 gap-0 border border-[#262626] bg-black shrink-0 ${className}`}
    >
      {items.map((item, i) =>
        item ? (
          <StudioTile
            key={i}
            color={item.color}
            glyph={item.glyph}
            size={36}
          />
        ) : (
          <div key={i} className="w-[36px] h-[36px] bg-black" />
        )
      )}
    </div>
  );
};

/**
 * Full-Bleed Horizontal Tile Ribbon matching Reference Image 1 & 3
 * Fills edge-to-edge with zero empty side gaps
 */
export const StudioRibbon: React.FC<{
  className?: string;
  label?: string;
  offset?: number;
}> = ({
  className = "",
  label = "Student Builder Group • IIT Jodhpur",
  offset = 0,
}) => {
  const baseTiles: Array<{ color: StudioColor; glyph: StudioGlyphType }> = [
    { color: "green", glyph: "arc" },
    { color: "purple", glyph: "aperture" },
    { color: "orange", glyph: "bowtie" },
    { color: "pink", glyph: "halfmoon" },
    { color: "green", glyph: "cross" },
    { color: "blue", glyph: "metaball-double" },
    { color: "pink", glyph: "nodes-5" },
    { color: "blue", glyph: "metaball-diag" },
    { color: "green", glyph: "circle" },
    { color: "orange", glyph: "triangle-3" },
    { color: "purple", glyph: "ring-4" },
  ];

  // Generate enough tiles to span any ultra-wide screen edge-to-edge
  const rotatedTiles = Array.from({ length: 28 }, (_, i) => {
    return baseTiles[(i + offset) % baseTiles.length];
  });

  return (
    <div
      className={`w-full overflow-hidden border-y border-[#262626] bg-black ${className}`}
    >
      <div className="w-full flex items-stretch h-12 sm:h-14">
        {/* Left tile accents */}
        <div className="hidden xl:flex items-stretch shrink-0">
          <StudioTile color="orange" glyph="bowtie" size={56} className="h-full aspect-square" />
          <StudioTile color="blue" glyph="nodes-5" size={56} className="h-full aspect-square" />
        </div>

        <div className="flex items-center px-3 sm:px-4 border-x border-[#262626] shrink-0 bg-black">
          <AwsWordmark width={34} />
        </div>
        <div className="shrink-0">
          <BuilderGridMark size={56} className="h-full w-auto" />
        </div>
        <div className="bg-white text-black font-mono text-xs sm:text-sm font-medium px-5 sm:px-8 flex items-center whitespace-nowrap shrink-0">
          {label}
        </div>
        <div className="flex items-stretch flex-1 min-w-0 overflow-hidden">
          {rotatedTiles.map((tile, idx) => (
            <StudioTile
              key={idx}
              color={tile.color}
              glyph={tile.glyph}
              size={56}
              className="h-full aspect-square"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
