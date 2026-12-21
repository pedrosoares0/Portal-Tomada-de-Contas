"use client";

import React from "react";

/**
 * Clean geometric 3-layer brand glyph for the workspace squircle emblem
 */
export function PortalLayersGlyph({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.5L20.2 8.1L12 12.7L3.8 8.1L12 3.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 12.3L12 16.8L20 12.3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.82"
      />
      <path
        d="M4 16.4L12 20.9L20 16.4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.58"
      />
    </svg>
  );
}

/**
 * Mini colored Soft 3D folder icon for the Sidebar Exercise Tree (inspired by Ref 1 Knowledge Base tree)
 */
export function MiniFolderIcon({
  color = "#6366F1",
  open = false,
  className = "w-4 h-4",
}: {
  color?: string;
  open?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.5 5.6C2.5 4.44 3.44 3.5 4.6 3.5H7.75C8.32 3.5 8.86 3.77 9.2 4.23L10.05 5.38H15.4C16.56 5.38 17.5 6.32 17.5 7.48V14.4C17.5 15.56 16.56 16.5 15.4 16.5H4.6C3.44 16.5 2.5 15.56 2.5 14.4V5.6Z"
        fill={color}
        opacity={open ? "0.85" : "0.72"}
      />
      <path
        d="M2.5 8.2C2.5 7.32 3.22 6.6 4.1 6.6H15.9C16.78 6.6 17.5 7.32 17.5 8.2V14.4C17.5 15.56 16.56 16.5 15.4 16.5H4.6C3.44 16.5 2.5 15.56 2.5 14.4V8.2Z"
        fill={color}
      />
      <path
        d="M3.2 7.25H16.8"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type Folder3DVariant =
  | "graphite"
  | "cobalt"
  | "amber"
  | "emerald"
  | "violet"
  | "silverRed"
  | "cyan";

const FOLDER_PALETTES: Record<
  Folder3DVariant,
  {
    backTop: string;
    backBottom: string;
    frontTop: string;
    frontMid: string;
    frontBottom: string;
    sheen: string;
    rim: string;
    pillBg: string;
    pillText: string;
    shadow: string;
  }
> = {
  graphite: {
    backTop: "#2A2B33",
    backBottom: "#18191F",
    frontTop: "#ACA5BE",
    frontMid: "#6D6880",
    frontBottom: "#3D3A49",
    sheen: "rgba(255,255,255,0.48)",
    rim: "rgba(255,255,255,0.42)",
    pillBg: "rgba(255,255,255,0.18)",
    pillText: "#FFFFFF",
    shadow: "rgba(28, 26, 39, 0.24)",
  },
  cobalt: {
    backTop: "#3B82F6",
    backBottom: "#1D4ED8",
    frontTop: "#8CC0FF",
    frontMid: "#5B9CFF",
    frontBottom: "#3878F2",
    sheen: "rgba(255,255,255,0.52)",
    rim: "rgba(255,255,255,0.5)",
    pillBg: "rgba(255,255,255,0.24)",
    pillText: "#FFFFFF",
    shadow: "rgba(37, 99, 235, 0.24)",
  },
  amber: {
    backTop: "#D99B26",
    backBottom: "#B67912",
    frontTop: "#FCE08B",
    frontMid: "#F5C64C",
    frontBottom: "#E2A926",
    sheen: "rgba(255,255,255,0.58)",
    rim: "rgba(255,255,255,0.55)",
    pillBg: "rgba(120, 74, 8, 0.16)",
    pillText: "#5C3703",
    shadow: "rgba(202, 138, 4, 0.22)",
  },
  emerald: {
    backTop: "#1E8E5A",
    backBottom: "#13653F",
    frontTop: "#7EE0B0",
    frontMid: "#47BC85",
    frontBottom: "#249460",
    sheen: "rgba(255,255,255,0.5)",
    rim: "rgba(255,255,255,0.46)",
    pillBg: "rgba(255,255,255,0.22)",
    pillText: "#FFFFFF",
    shadow: "rgba(22, 163, 74, 0.22)",
  },
  violet: {
    backTop: "#6D4AFF",
    backBottom: "#4C2FD9",
    frontTop: "#B7A4FF",
    frontMid: "#8B70FA",
    frontBottom: "#6747E8",
    sheen: "rgba(255,255,255,0.5)",
    rim: "rgba(255,255,255,0.46)",
    pillBg: "rgba(255,255,255,0.22)",
    pillText: "#FFFFFF",
    shadow: "rgba(109, 40, 217, 0.22)",
  },
  silverRed: {
    backTop: "#EF4444",
    backBottom: "#B91C1C",
    frontTop: "#E6E8EE",
    frontMid: "#BFC4D0",
    frontBottom: "#8D94A5",
    sheen: "rgba(255,255,255,0.7)",
    rim: "rgba(255,255,255,0.65)",
    pillBg: "rgba(15, 23, 42, 0.14)",
    pillText: "#1E293B",
    shadow: "rgba(71, 85, 105, 0.24)",
  },
  cyan: {
    backTop: "#0891B2",
    backBottom: "#0E7490",
    frontTop: "#8CE4F8",
    frontMid: "#3CC1E0",
    frontBottom: "#1396B8",
    sheen: "rgba(255,255,255,0.52)",
    rim: "rgba(255,255,255,0.48)",
    pillBg: "rgba(255,255,255,0.22)",
    pillText: "#FFFFFF",
    shadow: "rgba(8, 145, 178, 0.22)",
  },
};

/**
 * Sculptural macOS Soft-3D Folder with peeking paper sheets, specular rim lighting,
 * monogram chips, and frosted pill tag — modeled directly after Reference 1 & Reference 5.
 */
export function Folder3D({
  variant = "graphite",
  tag,
  avatars,
  watermark,
  compact = false,
}: {
  variant?: Folder3DVariant;
  tag?: string;
  avatars?: { initials: string; img?: string; bg: string; text: string }[];
  watermark?: string;
  compact?: boolean;
}) {
  const p = FOLDER_PALETTES[variant];

  return (
    <div
      className={`group/folder relative mx-auto select-none ${
        compact ? "w-[116px] h-[88px]" : "w-[144px] h-[108px]"
      }`}
      style={{
        filter: `drop-shadow(0 10px 14px ${p.shadow})`,
      }}
    >
      {/* Back Folder Tab + Cavity */}
      <div
        className="absolute left-1 right-1 bottom-1 top-[14%] rounded-[16px]"
        style={{
          background: `linear-gradient(180deg, ${p.backTop} 0%, ${p.backBottom} 100%)`,
        }}
      />
      <div
        className="absolute left-1 top-[6%] w-[44%] h-[22%] rounded-t-[11px]"
        style={{
          background: p.backTop,
        }}
      />

      {/* Left Peeking Document Sheet */}
      <div
        className="absolute left-[14%] top-[8%] w-[44%] h-[58%] rounded-[9px] bg-white border border-slate-200/90 shadow-[0_2px_6px_rgba(15,23,42,0.12)] p-2 flex flex-col gap-1.5 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] -rotate-[6deg] group-hover/folder:-translate-y-1.5 group-hover/folder:-rotate-[8deg]"
      >
        <div className="w-3/5 h-[3px] rounded-full bg-slate-200" />
        <div className="w-4/5 h-[2.5px] rounded-full bg-slate-100" />
        <div className="w-2/3 h-[2.5px] rounded-full bg-slate-100" />
      </div>

      {/* Right Peeking Document Sheet */}
      <div
        className="absolute right-[13%] top-[11%] w-[44%] h-[56%] rounded-[9px] bg-[#FCFCFD] border border-slate-200/90 shadow-[0_3px_8px_rgba(15,23,42,0.12)] p-2 flex flex-col gap-1.5 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] rotate-[5deg] group-hover/folder:-translate-y-2 group-hover/folder:rotate-[7deg]"
      >
        <div className="w-1/2 h-[3px] rounded-full bg-slate-300/70" />
        <div className="w-full h-[2.5px] rounded-full bg-slate-200/70" />
        <div className="w-3/4 h-[2.5px] rounded-full bg-slate-200/70" />
      </div>

      {/* Front Sculptural Soft-3D Pocket */}
      <div
        className="absolute inset-x-0 bottom-0 h-[67%] rounded-[16px] overflow-hidden flex flex-col justify-between p-2.5"
        style={{
          background: `radial-gradient(95% 85% at 50% 8%, ${p.frontTop} 0%, ${p.frontMid} 52%, ${p.frontBottom} 100%)`,
          boxShadow: `inset 0 1.5px 1px ${p.rim}, inset 0 -3px 6px rgba(0,0,0,0.18)`,
        }}
      >
        {/* Soft Pillow Specular Highlight Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-0.5 h-[36%] rounded-full blur-[6px]"
          style={{ background: p.sheen, opacity: 0.45 }}
        />

        {/* Optional subtle centered watermark */}
        {watermark && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[22px] font-bold tracking-tight text-white/30 select-none">
            {watermark}
          </span>
        )}

        <div />

        {/* Bottom row on folder face: Stacked Monogram Chips + Frosted Pill Tag */}
        <div className="relative z-10 flex items-center justify-between gap-1 mt-auto">
          {avatars && avatars.length > 0 ? (
            <div className="flex items-center -space-x-1.5">
              {avatars.slice(0, 3).map((av, i) =>
                av.img ? (
                  <span
                    key={i}
                    className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white p-[1.5px] ring-1 ring-white/80 shadow-xs overflow-hidden"
                  >
                    <img
                      src={av.img}
                      alt={av.initials}
                      className="h-full w-full object-contain rounded-full"
                    />
                  </span>
                ) : (
                  <span
                    key={i}
                    className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full text-[8px] font-bold ring-1 ring-white/60 shadow-2xs"
                    style={{ backgroundColor: av.bg, color: av.text }}
                  >
                    {av.initials}
                  </span>
                )
              )}
            </div>
          ) : (
            <span />
          )}

          {tag && (
            <span
              className="rounded-full px-2 py-0.5 text-[9px] font-semibold backdrop-blur-md leading-tight whitespace-nowrap"
              style={{
                backgroundColor: p.pillBg,
                color: p.pillText,
                boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.35)",
              }}
            >
              {tag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Soft-3D Sculptural Analytics / Chart Object for Levantamento Mensal
 * Ceramic frosted glass block with 3D specular capsule bars & rising indicator curve.
 */
export function ChartTile3D({
  badge = "87",
  compact = false,
}: {
  badge?: string;
  compact?: boolean;
}) {
  const bars = [
    { h: compact ? 18 : 24, top: "#60A5FA", mid: "#3B82F6", bot: "#1D4ED8", glow: "rgba(37,99,235,0.28)" },
    { h: compact ? 28 : 36, top: "#6EE7B7", mid: "#22C55E", bot: "#15803D", glow: "rgba(22,163,74,0.28)" },
    { h: compact ? 23 : 30, top: "#FCD34D", mid: "#F59E0B", bot: "#B45309", glow: "rgba(217,119,6,0.26)" },
    { h: compact ? 36 : 46, top: "#93C5FD", mid: "#2563EB", bot: "#1E40AF", glow: "rgba(37,99,235,0.34)" },
  ];

  return (
    <div
      className={`group/chart relative mx-auto select-none flex items-center justify-center ${
        compact ? "w-[94px] h-[78px]" : "w-[116px] h-[98px]"
      }`}
      style={{
        filter: "drop-shadow(0 10px 13px rgba(15, 23, 42, 0.14))",
      }}
    >
      <div
        className={`relative rounded-[18px] p-2 flex flex-col justify-between overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/chart:-translate-y-1 ${
          compact ? "w-[86px] h-[74px]" : "w-[104px] h-[90px] p-2.5"
        }`}
        style={{
          background: "linear-gradient(170deg, #FFFFFF 0%, #F1F4FA 60%, #E4E9F4 100%)",
          boxShadow:
            "inset 0 1.5px 1px #FFFFFF, inset 0 -3px 5px rgba(37,99,235,0.09), 0 0 0 1px rgba(15,23,42,0.07)",
        }}
      >
        {/* Top subtle header strip + live badge */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="h-1.5 w-3.5 rounded-full bg-slate-300/80" />
          </div>
          <span
            className="font-geist-mono rounded-full px-1.5 py-0.5 text-[8.5px] font-bold text-[#1E40AF] leading-none tabular-nums"
            style={{
              background: "linear-gradient(180deg, #EFF6FF 0%, #DBEAFE 100%)",
              boxShadow: "inset 0 1px 0 #FFFFFF, 0 1px 2px rgba(37,99,235,0.16)",
            }}
          >
            {badge}
          </span>
        </div>

        {/* Soft horizontal guide lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2.5 top-7 bottom-2.5 flex flex-col justify-between opacity-50"
        >
          <span className="w-full h-[1px] bg-slate-300/60" />
          <span className="w-full h-[1px] bg-slate-300/50" />
          <span className="w-full h-[1px] bg-slate-300/45" />
        </div>

        {/* Rising soft trend curve */}
        <svg
          viewBox="0 0 88 52"
          className="pointer-events-none absolute inset-x-1.5 bottom-2 w-[calc(100%-12px)] h-[44px] z-20 overflow-visible"
          fill="none"
        >
          <path
            d="M10 34 C24 31, 28 16, 42 20 C54 23, 62 12, 76 6"
            stroke="#1D4ED8"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.72"
          />
          <circle cx="76" cy="6" r="3.6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        </svg>

        {/* Sculpted Soft-3D Vertical Capsule Bars */}
        <div
          className={`relative z-10 flex items-end justify-between gap-1.5 px-0.5 pt-1 ${
            compact ? "h-[42px]" : "h-[54px]"
          }`}
        >
          {bars.map((bar, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-[5px] rounded-b-[2.5px] transition-transform duration-300 group-hover/chart:scale-y-[1.06] origin-bottom"
              style={{
                height: `${bar.h}px`,
                background: `linear-gradient(180deg, ${bar.top} 0%, ${bar.mid} 45%, ${bar.bot} 100%)`,
                boxShadow: `inset 1px 1px 1px rgba(255,255,255,0.65), inset -1px -1px 2px rgba(0,0,0,0.16), 0 4px 8px -2px ${bar.glow}`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Soft-3D Sculptural Ledger / Calculator Object (kept for compatibility)
 */
export function Ledger3D({ badge = "87" }: { badge?: string }) {
  return (
    <div
      className="group/calc relative mx-auto w-[112px] h-[96px] select-none flex items-center justify-center"
      style={{
        filter: "drop-shadow(0 12px 14px rgba(15, 23, 42, 0.22))",
      }}
    >
      <div
        className="w-[96px] h-[84px] rounded-[18px] p-2.5 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/calc:-translate-y-1"
        style={{
          background: "linear-gradient(165deg, #353842 0%, #1F2128 55%, #121318 100%)",
          boxShadow:
            "inset 0 1.5px 1px rgba(255,255,255,0.28), inset 0 -3px 5px rgba(0,0,0,0.45)",
        }}
      >
        {/* LCD Readout */}
        <div
          className="h-[24px] w-full rounded-[8px] px-2 flex items-center justify-between"
          style={{
            background: "linear-gradient(180deg, #0D0E12 0%, #171920 100%)",
            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.7), 0 0.5px 0 rgba(255,255,255,0.12)",
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
          <span className="font-geist-mono text-[12px] font-bold tracking-tight text-white tabular-nums">
            {badge}
          </span>
        </div>

        {/* Sculpted Soft-3D Keycaps */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {["PF", "AS", "PRD", "30d", "90d", "CSV"].map((k, idx) => {
            const isAccent = idx === 2;
            return (
              <span
                key={k}
                className="h-[17px] rounded-[5px] flex items-center justify-center text-[7.5px] font-bold tracking-tight"
                style={
                  isAccent
                    ? {
                        background: "linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)",
                        color: "#FFFFFF",
                        boxShadow:
                          "inset 0 1px 0 rgba(255,255,255,0.5), 0 1.5px 2px rgba(0,0,0,0.35)",
                      }
                    : {
                        background: "linear-gradient(180deg, #F4F5F8 0%, #CFD3DC 100%)",
                        color: "#1E2028",
                        boxShadow:
                          "inset 0 1px 0 #FFFFFF, 0 1.5px 2px rgba(0,0,0,0.35)",
                      }
                }
              >
                {k}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Soft-3D Sculptural Calendar / Field Dispatch Tile (for Relação de Viagens)
 */
export function DispatchTile3D({
  monthLabel = "CAMPO",
  compact = false,
}: {
  monthLabel?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`group/disp relative mx-auto select-none flex items-center justify-center ${
        compact ? "w-[92px] h-[78px]" : "w-[108px] h-[96px]"
      }`}
      style={{
        filter: "drop-shadow(0 10px 13px rgba(15, 23, 42, 0.14))",
      }}
    >
      <div
        className={`rounded-[18px] overflow-hidden flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/disp:-translate-y-1 ${
          compact ? "w-[78px] h-[72px]" : "w-[88px] h-[84px]"
        }`}
        style={{
          background: "linear-gradient(180deg, #FFFFFF 0%, #EAECEF 100%)",
          boxShadow:
            "inset 0 1.5px 1px #FFFFFF, inset 0 -2.5px 4px rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.06)",
        }}
      >
        {/* Top Crimson-Coral Studio Crown */}
        <div
          className={`w-full flex items-center justify-between px-2 ${
            compact ? "h-[21px]" : "h-[25px] px-2.5"
          }`}
          style={{
            background: "linear-gradient(180deg, #F85A5A 0%, #D92D2D 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="text-[7.5px] font-extrabold tracking-[0.08em] text-white uppercase">
            {monthLabel}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
        </div>

        {/* Route Visualization */}
        <div className="flex-1 flex flex-col items-center justify-center px-2 py-1">
          <svg viewBox="0 0 64 34" className={compact ? "w-12 h-6" : "w-14 h-8"} fill="none">
            <path
              d="M8 26C18 26 20 10 32 10C44 10 46 22 56 14"
              stroke="#18181B"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="3.5 3.5"
            />
            <circle cx="8" cy="26" r="4" fill="#18181B" />
            <circle cx="8" cy="26" r="1.6" fill="#FFFFFF" />
            <circle cx="56" cy="14" r="4.5" fill="#E11D48" />
            <circle cx="56" cy="14" r="1.8" fill="#FFFFFF" />
          </svg>
          <span className="text-[8px] font-bold text-[#525866] tracking-tight">Programação</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Apple Maps / macOS Find My Cartographic Vector Preview of Bahia, Brazil.
 * True geographic projection (lon -46.6..-37.35, lat -8.5..-18.35) aligned
 * seamlessly with the Brazilian Atlantic coastline — zero iframe lag or UI clutter.
 */
export function BahiaAppleMap() {
  // Seamless Brazil Atlantic coastline in the same 420x200 coordinate space
  const mainlandPath =
    "M 0 0 L 386 0 L 368 30 L 352 54 L 345 66 L 334 85 L 325 92 L 317 100 L 316 124 L 318 142 L 315 153 L 313 166 L 313 175 L 307 185 L 302 200 L 0 200 Z";

  // Geographically accurate silhouette of the State of Bahia
  const bahiaPath =
    "M 194 46 L 187 79 L 194 124 L 233 116 L 251 128 L 278 137 L 291 142 L 301 145 L 296 173 L 307 185 L 313 175 L 313 166 L 315 153 L 318 142 L 316 124 L 317 100 L 325 92 L 334 85 L 345 66 L 336 52 L 335 40 L 330 30 L 322 19 L 308 15 L 291 30 L 268 33 L 249 39 L 227 49 L 211 53 Z";

  const cities = [
    { name: "Salvador", x: 325, y: 92, primary: true },
    { name: "Feira", x: 311, y: 86, primary: false },
    { name: "Juazeiro", x: 291, y: 31, primary: false },
    { name: "Barreiras", x: 210, y: 78, primary: false },
    { name: "V. Conquista", x: 282, y: 126, primary: false },
    { name: "Ilhéus", x: 315, y: 124, primary: false },
    { name: "Porto Seguro", x: 314, y: 153, primary: false },
  ];

  return (
    <svg
      viewBox="0 0 420 200"
      preserveAspectRatio="xMaxYMid slice"
      className="w-full h-full select-none"
      aria-hidden="true"
    >
      <defs>
        {/* Apple Maps crisp Atlantic Ocean gradient */}
        <linearGradient id="ba-ocean" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D7EBFB" />
          <stop offset="60%" stopColor="#C4E2F9" />
          <stop offset="100%" stopColor="#B3D7F5" />
        </linearGradient>

        {/* Apple Maps warm matte neighboring landmass */}
        <linearGradient id="ba-neighbor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F6F3" />
          <stop offset="100%" stopColor="#ECEEE9" />
        </linearGradient>

        {/* Soft-3D elevated ivory-ceramic surface for Bahia */}
        <linearGradient id="ba-land-3d" x1="12%" y1="4%" x2="88%" y2="96%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F6FAFF" />
          <stop offset="100%" stopColor="#EAF2FE" />
        </linearGradient>

        <filter id="ba-relief-shadow" x="-18%" y="-18%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#1E3A5F" floodOpacity="0.16" />
          <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="#1E3A5F" floodOpacity="0.09" />
        </filter>
      </defs>

      {/* Atlantic Ocean */}
      <rect width="420" height="200" fill="url(#ba-ocean)" />

      {/* Subtle Apple Maps coastal shallow-water shelf */}
      <path
        d="M 386 0 L 368 30 L 352 54 L 345 66 L 334 85 L 325 92 L 317 100 L 316 124 L 318 142 L 315 153 L 313 166 L 313 175 L 307 185 L 302 200"
        fill="none"
        stroke="#E4F2FD"
        strokeWidth="12"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Neighboring Brazilian mainland */}
      <path d={mainlandPath} fill="url(#ba-neighbor)" />

      {/* Subtle Apple Maps neighbor state borders & coastline hairline */}
      <g fill="none" stroke="#DADED7" strokeWidth="1" strokeDasharray="2.5 2.5">
        <path d="M 194 46 L 175 0" />
        <path d="M 187 79 L 130 92" />
        <path d="M 194 124 L 145 162" />
        <path d="M 345 66 L 360 44" />
        <path d="M 330 30 L 368 30" />
        <path d="M 308 15 L 320 0" />
      </g>
      <path
        d="M 386 0 L 368 30 L 352 54 L 345 66 L 334 85 L 325 92 L 317 100 L 316 124 L 318 142 L 315 153 L 313 166 L 313 175 L 307 185 L 302 200"
        fill="none"
        stroke="#B5D4EE"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Soft-3D Raised Bahia State Territory */}
      <g filter="url(#ba-relief-shadow)">
        <path
          d={bahiaPath}
          fill="url(#ba-land-3d)"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d={bahiaPath}
          fill="none"
          stroke="#60A5FA"
          strokeOpacity="0.52"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>

      {/* Delicate Apple Maps sage-green Chapada Diamantina park tint */}
      <ellipse
        cx="274"
        cy="92"
        rx="16"
        ry="11"
        transform="rotate(-14 274 92)"
        fill="#D6EEDB"
        opacity="0.52"
      />

      {/* Apple Maps light-amber federal highways (BR-242, BR-116, BR-101) */}
      <g fill="none" stroke="#F0C574" strokeOpacity="0.68" strokeWidth="1.25" strokeLinecap="round">
        <path d="M 325 92 Q 296 86, 268 85 T 210 78" />
        <path d="M 311 86 Q 304 58, 291 31" />
        <path d="M 311 86 Q 298 108, 282 126" />
        <path d="M 325 92 Q 319 108, 315 124 T 310 178" />
      </g>

      {/* Regional City Ceramic Markers */}
      {cities.map((c) => (
        <g key={c.name}>
          {c.primary ? (
            <>
              <circle cx={c.x} cy={c.y} r="10.5" fill="#2563EB" fillOpacity="0.16" />
              <circle
                cx={c.x}
                cy={c.y}
                r="4.4"
                fill="#2563EB"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </>
          ) : (
            <circle
              cx={c.x}
              cy={c.y}
              r="2.6"
              fill="#60A5FA"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
          )}
        </g>
      ))}

      {/* Clean Apple Maps ocean-side Salvador & Atlantic labels */}
      <text
        x="337"
        y="95"
        fontSize="10"
        fontWeight="600"
        fill="#1E3A5F"
        opacity="0.78"
        style={{ fontFamily: "var(--font-sans), sans-serif" }}
      >
        Salvador
      </text>
      <text
        x="344"
        y="156"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.08em"
        fill="#4A7CA8"
        opacity="0.58"
        style={{ fontFamily: "var(--font-sans), sans-serif" }}
      >
        ATLÂNTICO
      </text>
    </svg>
  );
}
