"use client";

import React from "react";
import type { FaixaPrazo, TipoConvenente } from "@/types/levantamento";

export const FAIXA_STYLES: Record<
  FaixaPrazo,
  {
    dot: string;
    bar: string;
    pillBg: string;
    pillText: string;
    activeRing: string;
    shortLabel: string;
    rangeLabel: string;
  }
> = {
  vermelho: {
    dot: "bg-[#FF3B30]",
    bar: "bg-[#FF3B30]",
    pillBg: "bg-[#FF3B30]/10",
    pillText: "text-[#C41E14]",
    activeRing: "ring-2 ring-[#FF3B30] bg-[#FF3B30]/[0.07]",
    shortLabel: "Crítico",
    rangeLabel: "≥ 90 dias",
  },
  laranja: {
    dot: "bg-[#FF9500]",
    bar: "bg-[#FF9500]",
    pillBg: "bg-[#FF9500]/12",
    pillText: "text-[#B25000]",
    activeRing: "ring-2 ring-[#FF9500] bg-[#FF9500]/[0.08]",
    shortLabel: "Alerta",
    rangeLabel: "60–89 dias",
  },
  amarelo: {
    dot: "bg-[#F5B000]",
    bar: "bg-[#F5B000]",
    pillBg: "bg-[#FFCC00]/18",
    pillText: "text-[#875F00]",
    activeRing: "ring-2 ring-[#E0AE00] bg-[#FFCC00]/[0.12]",
    shortLabel: "Atenção",
    rangeLabel: "30–59 dias",
  },
  verde: {
    dot: "bg-[#34C759]",
    bar: "bg-[#34C759]",
    pillBg: "bg-[#34C759]/12",
    pillText: "text-[#187933]",
    activeRing: "ring-2 ring-[#34C759] bg-[#34C759]/[0.08]",
    shortLabel: "Recente",
    rangeLabel: "< 30 dias",
  },
};

export function PrazoBadge({
  prazo,
  faixa,
  large = false,
}: {
  prazo: number;
  faixa: FaixaPrazo;
  large?: boolean;
}) {
  const s = FAIXA_STYLES[faixa];
  return (
    <span
      className={`soft-status-pill font-nunito inline-flex items-center justify-end gap-1.5 rounded-full font-bold tabular-nums ${s.pillBg} ${s.pillText} ${
        large ? "px-3 py-1 text-sm" : "px-2.5 py-1 text-xs"
      }`}
      title={`${s.shortLabel} (${s.rangeLabel})`}
    >
      <span className={`soft-status-dot h-2 w-2 shrink-0 rounded-full ${s.dot}`} />
      <span>{prazo}</span>
    </span>
  );
}

export function TipoBadge({
  tipo,
  large = false,
}: {
  tipo: TipoConvenente;
  large?: boolean;
}) {
  let colorClass = "bg-[#F2F2F7] text-[#3A3A3C]";
  if (tipo === "Consórcio" || tipo === "Cooperativa") {
    colorClass = "bg-[#0071E3]/10 text-[#0058B0]";
  } else if (tipo === "Outras") {
    colorClass = "bg-[#5856D6]/10 text-[#3E3CB3]";
  }

  return (
    <span
      className={`soft-status-pill font-nunito inline-flex items-center rounded-full font-semibold ${colorClass} ${
        large ? "px-3 py-1 text-xs" : "px-3 py-1 text-[11px]"
      }`}
    >
      {tipo}
    </span>
  );
}

export function SituacaoFinanceiraBadge({ valor }: { valor: string }) {
  if (valor === "—") {
    return <span className="text-[#86868B] font-medium select-none">—</span>;
  }

  let style = "bg-[#F2F2F7] text-[#3A3A3C]";
  if (valor === "P.C. PARCIAL OK") {
    style = "bg-[#34C759]/10 text-[#1A7431]";
  } else if (valor === "SOLICITADA REGULARIZAÇÃO") {
    style = "bg-[#FF9500]/10 text-[#A34E00]";
  } else if (valor.includes("CONVÊNIO PAGO")) {
    style = "bg-[#0071E3]/10 text-[#0058B0]";
  } else if (valor.includes("SEM PARECER")) {
    style = "bg-[#5856D6]/10 text-[#3E3CB3]";
  }

  return (
    <span
      title={valor}
      className={`soft-status-pill font-nunito inline-flex h-[28px] w-[216px] items-center justify-center rounded-full px-3 text-center text-[11px] leading-none font-semibold tracking-[0.01em] whitespace-nowrap ${style}`}
    >
      <span className="truncate">{valor}</span>
    </span>
  );
}
