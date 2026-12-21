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
      className={`shrink-0 whitespace-nowrap rounded-[10px] px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none cursor-pointer ${
        valor !== "Todos"
          ? "bg-[#18181B] text-white border border-[#18181B]"
          : "btn-ceramic text-[#111215]"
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
        <div className="relative min-w-0 max-w-xl flex-1 sm:min-w-[220px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#86868B]" />
          <input
            type="text"
            value={busca}
            onChange={(event) => onBuscaChange(event.target.value)}
            placeholder="Buscar processo TCE, convênio, decisão ou resolução..."
            aria-label="Buscar nos processos PRD"
            className="h-9 w-full rounded-[10px] bg-[#F6F7F9] py-2 pr-10 pl-9 text-xs font-medium text-[#111215] placeholder-[#8E95A3] border border-[#E4E6EC] transition-all focus:bg-white focus:border-[#18181B]/35 focus:ring-2 focus:ring-[#18181B]/8 focus:outline-none"
          />
          {busca && (
            <button
              type="button"
              onClick={() => onBuscaChange("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-black/10 p-0.5 text-[#515154] hover:bg-black/15 hover:text-[#15171a] cursor-pointer border-0"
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
            className={`shrink-0 whitespace-nowrap rounded-[10px] px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none cursor-pointer ${
              andamento !== "Todos"
                ? "bg-[#18181B] text-white border border-[#18181B]"
                : "btn-ceramic text-[#111215]"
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
              className="apple-press inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-[#15171a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-black/80 cursor-pointer border-0"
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
