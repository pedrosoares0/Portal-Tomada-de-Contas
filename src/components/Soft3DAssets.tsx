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
      className={`group/folder relative mx-auto select-none [contain:layout_style] ${
        compact ? "w-[116px] h-[88px]" : "w-[144px] h-[108px]"
      }`}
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
          boxShadow: `inset 0 1.5px 1px ${p.rim}, inset 0 -3px 6px rgba(0,0,0,0.18), 0 10px 16px -6px ${p.shadow}`,
        }}
      >
        {/* Soft Pillow Specular Highlight Sheen (pure gradient, zero blur pass) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-0.5 h-[42%] rounded-full"
          style={{
            background: `radial-gradient(75% 80% at 50% 15%, ${p.sheen} 0%, transparent 100%)`,
            opacity: 0.5,
          }}
        />

        {/* Optional subtle centered watermark */}
        {watermark && (
          <span
            className={`pointer-events-none absolute inset-0 flex items-center justify-center font-bold tracking-tight text-white/35 select-none whitespace-nowrap ${
              watermark.length > 4 ? "text-[17px]" : "text-[22px]"
            }`}
          >
            {watermark}
          </span>
        )}

        <div />

        {/* Bottom/center row on folder face: Stacked Avatars + optional Pill Tag */}
        <div
          className={`relative z-10 flex items-center gap-1 ${
            !tag && avatars && avatars.length > 0 ? "my-auto justify-center" : "mt-auto justify-between"
          }`}
        >
          {avatars && avatars.length > 0 ? (
            <div className={`flex items-center ${!tag ? "-space-x-2.5" : "-space-x-1.5"}`}>
              {avatars.slice(0, 3).map((av, i) =>
                av.img ? (
                  <span
                    key={i}
                    style={{ zIndex: 30 - i * 10 }}
                    className={`relative inline-flex items-center justify-center rounded-full bg-white p-[1.5px] overflow-hidden ${
                      !tag
                        ? "h-[34px] w-[34px] ring-[1.5px] ring-white/95 shadow-[0_3px_7px_rgba(15,23,42,0.26)]"
                        : "h-[22px] w-[22px] ring-1 ring-white/80 shadow-xs"
                    }`}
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
                    style={{ backgroundColor: av.bg, color: av.text, zIndex: 30 - i * 10 }}
                    className={`relative inline-flex items-center justify-center rounded-full font-bold ring-1 ring-white/60 shadow-2xs ${
                      !tag ? "h-[30px] w-[30px] text-[10px]" : "h-[18px] w-[18px] text-[8px]"
                    }`}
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
              className="rounded-full px-2 py-0.5 text-[9px] font-semibold leading-tight whitespace-nowrap"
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
      className={`group/chart relative mx-auto select-none flex items-center justify-center [contain:layout_style] ${
        compact ? "w-[94px] h-[78px]" : "w-[116px] h-[98px]"
      }`}
    >
      <div
        className={`relative rounded-[18px] p-2 flex flex-col justify-between overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/chart:-translate-y-1 ${
          compact ? "w-[86px] h-[74px]" : "w-[104px] h-[90px] p-2.5"
        }`}
        style={{
          background: "linear-gradient(170deg, #FFFFFF 0%, #F1F4FA 60%, #E4E9F4 100%)",
          boxShadow:
            "inset 0 1.5px 1px #FFFFFF, inset 0 -3px 5px rgba(37,99,235,0.09), 0 0 0 1px rgba(15,23,42,0.07), 0 10px 16px -6px rgba(15,23,42,0.16)",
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
      className="group/calc relative mx-auto w-[112px] h-[96px] select-none flex items-center justify-center [contain:layout_style]"
    >
      <div
        className="w-[96px] h-[84px] rounded-[18px] p-2.5 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/calc:-translate-y-1"
        style={{
          background: "linear-gradient(165deg, #353842 0%, #1F2128 55%, #121318 100%)",
          boxShadow:
            "inset 0 1.5px 1px rgba(255,255,255,0.28), inset 0 -3px 5px rgba(0,0,0,0.45), 0 12px 16px -6px rgba(15,23,42,0.28)",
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
      className={`group/disp relative mx-auto select-none flex items-center justify-center [contain:layout_style] ${
        compact ? "w-[92px] h-[78px]" : "w-[108px] h-[96px]"
      }`}
    >
      <div
        className={`rounded-[18px] overflow-hidden flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/disp:-translate-y-1 ${
          compact ? "w-[78px] h-[72px]" : "w-[88px] h-[84px]"
        }`}
        style={{
          background: "linear-gradient(180deg, #FFFFFF 0%, #EAECEF 100%)",
          boxShadow:
            "inset 0 1.5px 1px #FFFFFF, inset 0 -2.5px 4px rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.06), 0 10px 16px -6px rgba(15,23,42,0.16)",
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
