"use client";

import React from "react";
import { RotateCcw, Search, X } from "lucide-react";
import type { StatusPrd } from "@/components/levantamento/data/processosPrd";

export type FiltroStatusPrd = "Todos" | StatusPrd;
export type FiltroAndamentoPrd = "Todos" | "Em andamento";

interface PrdFilterBarProps {
  busca: string;
  onBuscaChange: (valor: string) => void;
  andamento: FiltroAndamentoPrd;
  onAndamentoChange: (valor: FiltroAndamentoPrd) => void;
  debito: FiltroStatusPrd;
  onDebitoChange: (valor: FiltroStatusPrd) => void;
  mencaoCar: FiltroStatusPrd;
  onMencaoCarChange: (valor: FiltroStatusPrd) => void;
  temFiltrosAtivos: boolean;
  onLimparFiltros: () => void;
}

function SeletorStatus({
  rotulo,
  valor,
  onChange,
}: {
  rotulo: string;
  valor: FiltroStatusPrd;
  onChange: (valor: FiltroStatusPrd) => void;
}) {
  function alterarValor(v: string) {
    if (v === "Todos" || v === "Sim" || v === "Não identificado") {
      onChange(v);
    }
  }

  return (
    <select
      value={valor}
      onChange={(event) => alterarValor(event.target.value)}
      aria-label={`Filtrar por ${rotulo}`}
      className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:rounded-xl cursor-pointer ${
        valor !== "Todos"
          ? "bg-[#0071E3]/10 text-[#0058B0] ring-[#0071E3]/25"
          : "bg-[#F5F5F7] text-[#1D1D1F] ring-black/[0.06] hover:bg-[#EBEBF0]"
      }`}
    >
      <option value="Todos">{rotulo}: Todos</option>
      <option value="Sim">Sim</option>
      <option value="Não identificado">Não identificado</option>
    </select>
  );
}

export function PrdFilterBar({
  busca,
  onBuscaChange,
  andamento,
  onAndamentoChange,
  debito,
  onDebitoChange,
  mencaoCar,
  onMencaoCarChange,
  temFiltrosAtivos,
  onLimparFiltros,
}: PrdFilterBarProps) {
  return (
    <div className="no-print apple-card rounded-2xl p-2.5 sm:px-3.5 sm:py-3">
      <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative min-w-0 max-w-xl flex-1 sm:min-w-[210px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#86868B]" />
          <input
            type="text"
            value={busca}
            onChange={(event) => onBuscaChange(event.target.value)}
            placeholder="Buscar processo, convênio, decisão ou resolução..."
            aria-label="Buscar nos processos PRD"
            className="h-10 w-full rounded-full bg-[#F5F5F7] py-2.5 pr-12 pl-8.5 text-xs text-[#1D1D1F] placeholder-[#6E6E73] ring-1 ring-black/[0.06] ring-inset transition-all focus:bg-white focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:h-auto sm:rounded-xl sm:py-1.5"
          />
          {busca && (
            <button
              type="button"
              onClick={() => onBuscaChange("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-black/10 p-0.5 text-[#515154] hover:bg-black/15 hover:text-[#1D1D1F] cursor-pointer border-0"
              aria-label="Limpar busca"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filtros de processos PRD"
          className="hide-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          <select
            value={andamento}
            onChange={(event) => {
              if (event.target.value === "Todos" || event.target.value === "Em andamento") {
                onAndamentoChange(event.target.value);
              }
            }}
            aria-label="Filtrar processos em andamento"
            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:rounded-xl cursor-pointer ${
              andamento !== "Todos"
                ? "bg-[#0071E3]/10 text-[#0058B0] ring-[#0071E3]/25"
                : "bg-[#F5F5F7] text-[#1D1D1F] ring-black/[0.06] hover:bg-[#EBEBF0]"
            }`}
          >
            <option value="Todos">Andamento: Todos</option>
            <option value="Em andamento">Somente em andamento</option>
          </select>
          <SeletorStatus rotulo="Débito/devolução" valor={debito} onChange={onDebitoChange} />
          <SeletorStatus rotulo="Menção à CAR" valor={mencaoCar} onChange={onMencaoCarChange} />
          {temFiltrosAtivos && (
            <button
              type="button"
              onClick={onLimparFiltros}
              className="apple-press inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#1D1D1F] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-black/80 sm:rounded-xl cursor-pointer border-0"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Limpar</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
