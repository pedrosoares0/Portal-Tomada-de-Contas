"use client";

import React, { useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Search, X } from "lucide-react";
import type { Convenio, TipoConvenente } from "@/types/levantamento";
import { CONVENIOS } from "@/components/levantamento/data/convenios";

export type FiltroTipo = "Todos" | TipoConvenente;

export interface OpcaoFiltroTipo {
  valor: FiltroTipo;
  rotulo: string;
  total: number;
}

interface FilterBarProps {
  registrosFonte?: Convenio[];
  opcoesTipo?: OpcaoFiltroTipo[];
  pillLayoutId?: string;
  busca: string;
  onBuscaChange: (v: string) => void;
  tipo: FiltroTipo;
  onTipoChange: (v: FiltroTipo) => void;
  situacaoFinanceira: string;
  onSituacaoFinanceiraChange: (v: string) => void;
  programa: string;
  onProgramaChange: (v: string) => void;
  gestor: string;
  onGestorChange: (v: string) => void;
  temFiltrosAtivos: boolean;
  onLimparFiltros: () => void;
}

const OPCOES_TIPO_PADRAO: OpcaoFiltroTipo[] = [
  { valor: "Todos", rotulo: "Todos", total: CONVENIOS.length },
  {
    valor: "Prefeitura",
    rotulo: "Prefeituras",
    total: CONVENIOS.filter((c) => c.tipo === "Prefeitura").length,
  },
  {
    valor: "Consórcio",
    rotulo: "Consórcios",
    total: CONVENIOS.filter((c) => c.tipo === "Consórcio").length,
  },
];

export function FilterBar({
  registrosFonte = CONVENIOS,
  opcoesTipo = OPCOES_TIPO_PADRAO,
  pillLayoutId = "segmentedTipoPill",
  busca,
  onBuscaChange,
  tipo,
  onTipoChange,
  situacaoFinanceira,
  onSituacaoFinanceiraChange,
  programa,
  onProgramaChange,
  gestor,
  onGestorChange,
  temFiltrosAtivos,
  onLimparFiltros,
}: FilterBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const opcoesFinanceira = useMemo(
    () => Array.from(new Set(registrosFonte.map((c) => c.situacaoFinanceira))),
    [registrosFonte]
  );
  const opcoesPrograma = useMemo(
    () => Array.from(new Set(registrosFonte.map((c) => c.programa))),
    [registrosFonte]
  );
  const opcoesGestor = useMemo(
    () => Array.from(new Set(registrosFonte.map((c) => c.gestorPrograma))),
    [registrosFonte]
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!inputRef.current || inputRef.current.offsetParent === null) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current.focus();
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "SELECT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="no-print apple-card rounded-2xl p-2.5 sm:px-3.5 sm:py-3">
      <div className="flex flex-col gap-2.5 2xl:flex-row 2xl:items-center">
        {/* Esquerda: Controle Segmentado + Busca Instantânea */}
        <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:flex-1 sm:items-center">
          <div
            role="tablist"
            aria-label="Filtrar por tipo de entidade"
            className="hide-scrollbar order-2 inline-flex w-full min-w-0 max-w-full shrink-0 overflow-x-auto rounded-xl bg-[#E8E8ED]/90 p-1 sm:order-none sm:w-auto sm:overflow-visible"
          >
            {opcoesTipo.map((op) => {
              const ativo = tipo === op.valor;
              return (
                <button
                  key={op.valor}
                  type="button"
                  role="tab"
                  aria-selected={ativo}
                  onClick={() => onTipoChange(op.valor)}
                  className={`relative z-10 flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer border-0 bg-transparent outline-none ${
                    ativo ? "text-[#1D1D1F]" : "text-[#515154] hover:text-[#1D1D1F]"
                  }`}
                >
                  {ativo && (
                    <motion.span
                      layoutId={pillLayoutId}
                      transition={{ type: "spring", bounce: 0.1, duration: 0.32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.10)] ring-1 ring-black/[0.04]"
                    />
                  )}
                  <span>{op.rotulo}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none tabular-nums ${
                      ativo ? "bg-black/[0.06] text-[#1D1D1F]" : "text-[#515154]"
                    }`}
                  >
                    {op.total}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Campo de busca */}
          <div className="relative order-1 min-w-0 w-full flex-1 sm:order-none sm:min-w-[260px]">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#86868B]" />
            <input
              ref={inputRef}
              type="text"
              value={busca}
              onChange={(e) => onBuscaChange(e.target.value)}
              placeholder="Buscar termo, entidade, gestor..."
              className="h-10 w-full rounded-full bg-[#F5F5F7] py-2.5 pr-12 pl-8.5 text-xs text-[#1D1D1F] placeholder-[#6E6E73] ring-1 ring-black/[0.06] ring-inset transition-all focus:bg-white focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:h-10 sm:rounded-xl sm:bg-white sm:py-2 sm:shadow-xs sm:ring-black/[0.1]"
            />
            {busca ? (
              <button
                type="button"
                onClick={() => onBuscaChange("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-black/10 p-0.5 text-[#515154] hover:bg-black/15 hover:text-[#1D1D1F] cursor-pointer border-0"
                aria-label="Limpar busca"
              >
                <X className="h-3 w-3" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border border-black/[0.08] bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-[#6E6E73] sm:inline-block">
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Direita: 3 Combos enxutos na mesma linha */}
        <div
          role="group"
          aria-label="Filtros de convênios"
          className="hide-scrollbar flex min-w-0 flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 xl:flex-nowrap xl:justify-end"
        >
          <select
            value={situacaoFinanceira}
            onChange={(e) => onSituacaoFinanceiraChange(e.target.value)}
            aria-label="Filtrar por Situação Financeira"
            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:rounded-xl cursor-pointer ${
              situacaoFinanceira !== "Todas"
                ? "bg-[#0071E3]/10 text-[#0058B0] ring-[#0071E3]/25"
                : "bg-[#F5F5F7] text-[#1D1D1F] ring-black/[0.06] hover:bg-[#EBEBF0]"
            }`}
          >
            <option value="Todas">Situação Financeira: Todas</option>
            {opcoesFinanceira.map((fin) => (
              <option key={fin} value={fin}>
                {fin === "—" ? "Sem registro (—)" : fin}
              </option>
            ))}
          </select>

          <select
            value={programa}
            onChange={(e) => onProgramaChange(e.target.value)}
            aria-label="Filtrar por Programa"
            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:rounded-xl cursor-pointer max-w-[200px] ${
              programa !== "Todos"
                ? "bg-[#0071E3]/10 text-[#0058B0] ring-[#0071E3]/25"
                : "bg-[#F5F5F7] text-[#1D1D1F] ring-black/[0.06] hover:bg-[#EBEBF0]"
            }`}
          >
            <option value="Todos">Programa: Todos</option>
            {opcoesPrograma.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </select>

          <select
            value={gestor}
            onChange={(e) => onGestorChange(e.target.value)}
            aria-label="Filtrar por Gestor"
            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors focus:ring-2 focus:ring-[#0071E3] focus:outline-none sm:rounded-xl cursor-pointer max-w-[200px] ${
              gestor !== "Todos"
                ? "bg-[#0071E3]/10 text-[#0058B0] ring-[#0071E3]/25"
                : "bg-[#F5F5F7] text-[#1D1D1F] ring-black/[0.06] hover:bg-[#EBEBF0]"
            }`}
          >
            <option value="Todos">Gestor: Todos</option>
            {opcoesGestor.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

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
