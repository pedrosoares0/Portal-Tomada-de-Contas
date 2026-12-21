"use client";

import React from "react";
import type { FaixaPrazo, TipoConvenente } from "@/types/levantamento";

export const FAIXA_STYLES: Record<
  FaixaPrazo,
  {
    pillVariant: string;
    shortLabel: string;
    rangeLabel: string;
  }
> = {
  vermelho: {
    pillVariant: "pill-crimson",
    shortLabel: "Crítico",
    rangeLabel: "≥ 90 dias",
  },
  laranja: {
    pillVariant: "pill-orange",
    shortLabel: "Alerta",
    rangeLabel: "60–89 dias",
  },
  amarelo: {
    pillVariant: "pill-amber",
    shortLabel: "Atenção",
    rangeLabel: "30–59 dias",
  },
  verde: {
    pillVariant: "pill-emerald",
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
      className={`soft-3d-pill tabular-nums ${s.pillVariant} ${
        large ? "px-3.5 py-1.5 text-sm" : "px-2.5 py-1 text-xs"
      }`}
      title={`${s.shortLabel} (${s.rangeLabel})`}
    >
      <span className="soft-3d-dot" />
      <span>{prazo}d</span>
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
  let variant = "pill-slate";
  if (tipo === "Consórcio" || tipo === "Cooperativa") {
    variant = "pill-blue";
  } else if (tipo === "Outras") {
    variant = "pill-teal";
  }

  return (
    <span
      className={`soft-3d-pill ${variant} ${
        large ? "px-3 py-1 text-xs" : "px-2.5 py-1 text-[11px]"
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

  let variant = "pill-slate";
  if (valor === "P.C. PARCIAL OK") {
    variant = "pill-emerald";
  } else if (valor === "SOLICITADA REGULARIZAÇÃO") {
    variant = "pill-orange";
  } else if (valor.includes("CONVÊNIO PAGO")) {
    variant = "pill-blue";
  } else if (valor.includes("SEM PARECER")) {
    variant = "pill-amber";
  }

  return (
    <span
      title={valor}
      className={`soft-3d-pill ${variant} w-[216px] max-w-full justify-center px-3 py-1 text-center text-[10.5px]`}
    >
      <span className="soft-3d-dot" />
      <span className="truncate">{valor}</span>
    </span>
  );
}
