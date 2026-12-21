// ──────────────────────────────────────────────────────────────────────────────
// Shared utilities — Portal Tomada de Contas
// Single source of truth for parsing, business logic, and shared constants.
// ──────────────────────────────────────────────────────────────────────────────

// ─── Date Parsing & Formatting ────────────────────────────────────────────────

/** Safely parse date strings in ISO (YYYY-MM-DD), BR (DD/MM/YYYY), or JS Date formats */
export const parseDate = (val: string): Date | null => {
  if (!val) return null;
  const str = String(val).trim();
  const mIso = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (mIso) return new Date(parseInt(mIso[1], 10), parseInt(mIso[2], 10) - 1, parseInt(mIso[3], 10));
  const mDd = str.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (mDd) return new Date(parseInt(mDd[3], 10), parseInt(mDd[2], 10) - 1, parseInt(mDd[1], 10));
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : d;
};

/** Convert any date value to DD/MM/YYYY for display */
export const formatDateToDDMMYYYY = (val: any): string => {
  if (!val) return "";
  const v = String(val).trim();
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})(?:T|\s|$)/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : v;
};

/** Normalize user-typed date input to DD/MM/YYYY */
export const normalizeInputDate = (val: string): string => {
  if (!val) return "";
  const v = String(val).trim();
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(v)) return v;
  const mIso = v.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (mIso) return `${mIso[3]}/${mIso[2]}/${mIso[1]}`;
  const digits = v.replace(/\D/g, "");
  if (digits.length === 8) return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  return v;
};

/** Parse DD/MM/YYYY or YYYY-MM-DD to a sortable YYYYMMDD number */
export const parseDateToNum = (val: string): number => {
  if (!val) return 0;
  const s = String(val).trim();
  const m1 = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (m1) return parseInt(m1[3] + m1[2] + m1[1], 10);
  const m2 = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m2) return parseInt(m2[1] + m2[2] + m2[3], 10);
  return 0;
};

/** Extract a finalization date from observation text (e.g. "Encaminhado em 15/03/2025") */
export const parseFinalizationDate = (obs: string): Date | null => {
  if (!obs) return null;
  const m = obs.match(/\b(\d{2})\/(\d{2})\/(\d{2,4})\b/);
  if (m) {
    let year = parseInt(m[3], 10);
    if (year < 100) year += 2000;
    const d = new Date(year, parseInt(m[2], 10) - 1, parseInt(m[1], 10));
    if (!isNaN(d.getTime())) return d;
  }
  return null;
};

// ─── Business Logic — Dias Passados ───────────────────────────────────────────

/**
 * Compute "Dias Passados" from a data row.
 * Uses the actual system clock (Date.now()) instead of a hardcoded date.
 *
 * Rules:
 * - If Data Tomada is empty or sfVal < -10000: days = today − Vigência
 * - If sfVal is valid and ≥ -10000: days = sfVal (raw value from the spreadsheet)
 * - If sfVal is NaN/invalid but Data Tomada exists: days = Data Tomada − Vigência
 */
export const computeDaysPassed = (row: any[]): number | null => {
  const vigStr = String(row[5] || "");
  const tomStr = String(row[7] || "");
  const sfVal = parseInt(String(row[6] || ""), 10);
  let days = sfVal;

  if (!tomStr || tomStr.trim() === "" || (!isNaN(sfVal) && sfVal < -10000)) {
    const vDate = parseDate(vigStr);
    if (vDate) {
      days = Math.ceil((Date.now() - vDate.getTime()) / (1000 * 60 * 60 * 24));
    }
  } else if (isNaN(sfVal) || sfVal < -10000) {
    const vDate = parseDate(vigStr);
    const tDate = parseDate(tomStr);
    if (vDate && tDate) {
      days = Math.ceil((tDate.getTime() - vDate.getTime()) / (1000 * 60 * 60 * 24));
    }
  }

  return isNaN(days) ? null : days;
};

/** String version of computeDaysPassed (for display and filter matching) */
export const getDaysPassedString = (row: any[]): string => {
  const d = computeDaysPassed(row);
  return d === null ? "" : String(d);
};

/**
 * Get the display-ready cell value for a given UI column index.
 * Handles the column-index shift (UI col 6 = computed, cols ≥ 7 map to db col − 1).
 */
export const getCellDisplayValue = (row: any[], uiColIdx: number): string => {
  if (uiColIdx === 6) return getDaysPassedString(row);
  return String(row[uiColIdx] || "");
};

// ─── Commission / Avatar Helpers ──────────────────────────────────────────────

export interface PersonData {
  name: string;
  shortName: string;
  initials: string;
  role: string;
  avatar: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  barClass: string;
  dashAccentFrom: string;
  dashAccentBorder: string;
  dashAccentBar: string;
  dashAccentText: string;
  dashAccentDot: string;
  dashAccentPill: string;
  sideAccentFrom: string;
  sideAccentTo: string;
  sideAccentBorder: string;
  sideAccentDot: string;
  sideAccentText: string;
}

/** Base data for the 3 main commission members with unified styling metadata */
export const PEOPLE: PersonData[] = [
  {
    name: "João Rios",
    shortName: "João Rios",
    initials: "JR",
    role: "Coordenador",
    avatar: "/imagens/joao-icon.jpg",
    badgeBg: "#DFF5E8",
    badgeText: "#156839",
    badgeBorder: "#B6E6CA",
    barClass: "striped-bar-emerald",
    dashAccentFrom: "from-emerald-50 to-emerald-100/50",
    dashAccentBorder: "border-emerald-200",
    dashAccentBar: "bg-emerald-500",
    dashAccentText: "text-emerald-800",
    dashAccentDot: "bg-emerald-500",
    dashAccentPill: "bg-emerald-100",
    sideAccentFrom: "#D1FAE5",
    sideAccentTo: "#A7F3D0",
    sideAccentBorder: "#6EE7B7",
    sideAccentDot: "#059669",
    sideAccentText: "#065F46"
  },
  {
    name: "Iraildes",
    shortName: "Iraildes",
    initials: "IR",
    role: "Relatora",
    avatar: "/imagens/iraildes-icon.jpg",
    badgeBg: "#F7E4F0",
    badgeText: "#8A2667",
    badgeBorder: "#ECC5DF",
    barClass: "striped-bar-rose",
    dashAccentFrom: "from-pink-50 to-pink-100/50",
    dashAccentBorder: "border-pink-200",
    dashAccentBar: "bg-pink-500",
    dashAccentText: "text-pink-800",
    dashAccentDot: "bg-pink-500",
    dashAccentPill: "bg-pink-100",
    sideAccentFrom: "#FCE7F3",
    sideAccentTo: "#FBCFE8",
    sideAccentBorder: "#F9A8D4",
    sideAccentDot: "#DB2777",
    sideAccentText: "#9D174D"
  },
  {
    name: "Pedro",
    shortName: "Pedro Soares",
    initials: "PS",
    role: "Relator",
    avatar: "/imagens/pedro-icon.jpg",
    badgeBg: "#E6E8EE",
    badgeText: "#111215",
    badgeBorder: "#C5C9D3",
    barClass: "striped-bar-obsidian",
    dashAccentFrom: "from-zinc-100 to-zinc-200/60",
    dashAccentBorder: "border-zinc-300",
    dashAccentBar: "bg-[#141518]",
    dashAccentText: "text-[#111215]",
    dashAccentDot: "bg-[#141518]",
    dashAccentPill: "bg-zinc-200",
    sideAccentFrom: "#F1F2F6",
    sideAccentTo: "#E4E6EC",
    sideAccentBorder: "#9FA5B2",
    sideAccentDot: "#141518",
    sideAccentText: "#111215"
  }
];

export interface CommissionMemberBadge {
  name: string;
  initials: string;
  img: string;
  bg: string;
  text: string;
  border: string;
}

/** Resolve free-text commission/observation field to executive monogram & avatar metadata */
export const getCommissionAvatars = (text: string): CommissionMemberBadge[] => {
  if (!text) return [];
  const n = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const found: CommissionMemberBadge[] = [];
  if (n.includes("joao") && !n.includes("sena")) {
    found.push({
      name: "João Rios",
      initials: "JR",
      img: "/imagens/joao-icon.jpg",
      bg: "#DFF5E8",
      text: "#156839",
      border: "#B6E6CA",
    });
  }
  if (n.includes("irail")) {
    found.push({
      name: "Iraildes",
      initials: "IR",
      img: "/imagens/iraildes-icon.jpg",
      bg: "#F7E4F0",
      text: "#8A2667",
      border: "#ECC5DF",
    });
  }
  if (n.includes("pedro")) {
    found.push({
      name: "Pedro Soares",
      initials: "PS",
      img: "/imagens/pedro-icon.jpg",
      bg: "#E6E8EE",
      text: "#111215",
      border: "#C5C9D3",
    });
  }
  if (n.includes("pablo")) {
    found.push({
      name: "Pablo",
      initials: "PB",
      img: "/imagens/pablo-icon.jpg",
      bg: "#F5EBDD",
      text: "#7C4D19",
      border: "#E8D3B7",
    });
  }
  return found;
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export const TAB_LABELS: Record<string, string> = {
  dashboard: "Visão Geral",
  inicio: "Base de Processos",
  levantamento: "Levantamento Mensal",
  portarias: "Portarias e Prazos",
  viagens: "Relação de Viagens",
};

