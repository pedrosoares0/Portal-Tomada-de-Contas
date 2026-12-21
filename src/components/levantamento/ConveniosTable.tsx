"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight, SearchX } from "lucide-react";
import type { Convenio } from "@/types/levantamento";
import { formatarTermo, METADADOS_RELATORIO } from "@/components/levantamento/data/convenios";
import { PrazoBadge, SituacaoFinanceiraBadge, TipoBadge } from "./Badges";

export type CampoOrdenacao =
  | "instrumento"
  | "municipio"
  | "tipo"
  | "entidade"
  | "programa"
  | "gestorPrograma"
  | "meta"
  | "situacaoFisica"
  | "vigenciaISO"
  | "prazo"
  | "situacaoFinanceira"
  | "estagio";

export type DirecaoOrdenacao = "asc" | "desc";

interface ConveniosTableProps {
  convenios: Convenio[];
  totalTermos?: number;
  mostrarEstagio?: boolean;
  campoOrdenacao: CampoOrdenacao;
  direcaoOrdenacao: DirecaoOrdenacao;
  onOrdenar: (campo: CampoOrdenacao) => void;
  selecionadoId: string | null;
  onSelecionar: (convenio: Convenio) => void;
  onLimparFiltros: () => void;
}

const COLUNAS_TODAS: {
  campo: CampoOrdenacao;
  titulo: string;
  alinhamento?: "left" | "right" | "center";
  largura?: string;
}[] = [
  { campo: "instrumento", titulo: "Instrumentos", alinhamento: "center", largura: "w-[116px]" },
  { campo: "municipio", titulo: "Municípios", largura: "min-w-[140px]" },
  { campo: "tipo", titulo: "Tipo", alinhamento: "center", largura: "w-[108px]" },
  { campo: "entidade", titulo: "Entidade", largura: "min-w-[220px]" },
  { campo: "programa", titulo: "Programa", largura: "min-w-[170px]" },
  { campo: "gestorPrograma", titulo: "Gestor", largura: "min-w-[165px]" },
  { campo: "meta", titulo: "Meta", largura: "min-w-[220px]" },
  { campo: "situacaoFisica", titulo: "Situação Física", largura: "min-w-[190px]" },
  { campo: "vigenciaISO", titulo: "Vigência", alinhamento: "center", largura: "w-[112px]" },
  { campo: "prazo", titulo: "Prazo", alinhamento: "right", largura: "w-[104px]" },
  {
    campo: "situacaoFinanceira",
    titulo: "Situação Financeira",
    alinhamento: "center",
    largura: "w-[236px]",
  },
  { campo: "estagio", titulo: "Estágio", largura: "min-w-[300px]" },
];

export function ConveniosTable({
  convenios,
  totalTermos = METADADOS_RELATORIO.totalRegistros,
  mostrarEstagio = true,
  campoOrdenacao,
  direcaoOrdenacao,
  onOrdenar,
  selecionadoId,
  onSelecionar,
  onLimparFiltros,
}: ConveniosTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [podeRolarDireita, setPodeRolarDireita] = useState(false);

  const colunas = useMemo(
    () => (mostrarEstagio ? COLUNAS_TODAS : COLUNAS_TODAS.filter((c) => c.campo !== "estagio")),
    [mostrarEstagio]
  );

  const atualizarIndicadorScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const restante = el.scrollWidth - el.clientWidth - el.scrollLeft;
    setPodeRolarDireita(restante > 8);
  }, []);

  useEffect(() => {
    atualizarIndicadorScroll();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(atualizarIndicadorScroll);
    ro.observe(el);
    window.addEventListener("resize", atualizarIndicadorScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", atualizarIndicadorScroll);
    };
  }, [atualizarIndicadorScroll, convenios.length, mostrarEstagio]);

  const prazos = convenios.map((c) => c.prazo);
  const prazoMedio =
    prazos.length > 0 ? Math.round(prazos.reduce((acc, p) => acc + p, 0) / prazos.length) : 0;
  const menorPrazo = prazos.length > 0 ? Math.min(...prazos) : 0;
  const maiorPrazo = prazos.length > 0 ? Math.max(...prazos) : 0;

  if (convenios.length === 0) {
    return (
      <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
        <div className="matte-pedestal flex h-12 w-12 items-center justify-center rounded-2xl text-[#646a77]">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[#111215]">
          Nenhum termo encontrado para este filtro
        </h3>
        <p className="mt-1 max-w-sm text-xs text-[#7C828F]">
          Ajuste os termos da busca ou limpe os filtros ativos para visualizar novamente todos os{" "}
          {totalTermos} termos.
        </p>
        <button
          type="button"
          onClick={onLimparFiltros}
          className="btn-obsidian mt-4 rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          Restaurar todos os termos
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="no-print space-y-2.5 md:hidden">
        {convenios.map((c) => {
          const selecionado = selecionadoId === c.instrumento;
          return (
            <button
              key={c.instrumento}
              type="button"
              onClick={() => onSelecionar(c)}
              className={`apple-card apple-press flex w-full flex-col gap-2 rounded-2xl p-3.5 text-left transition-colors cursor-pointer ${
                selecionado ? "ring-2 ring-emerald-500" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="soft-protocol-chip">{formatarTermo(c.instrumento)}</span>
                  <TipoBadge tipo={c.tipo} />
                </div>
                <PrazoBadge prazo={c.prazo} faixa={c.faixaPrazo} />
              </div>

              <div>
                <p className="line-clamp-2 text-[13px] leading-snug font-bold text-[#15171a]">
                  {c.entidade}
                </p>
                <p className="mt-0.5 text-xs text-[#646a77]">
                  {c.municipio} · <span className="tabular-nums">Vigência {c.vigencia}</span>
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-black/[0.05] pt-2">
                <div className="min-w-0 flex-1">
                  {c.situacaoFinanceira !== "—" ? (
                    <span className="inline-block max-w-full truncate rounded-full bg-[#f4f6fa] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#3A3A3C]">
                      {c.situacaoFinanceira}
                    </span>
                  ) : (
                    <span className="truncate text-[11px] text-[#646a77]">{c.programa}</span>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#86868B]" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="apple-card relative hidden overflow-hidden rounded-2xl md:block print:block">
        <div
          ref={scrollRef}
          onScroll={atualizarIndicadorScroll}
          className="custom-scrollbar max-h-[62vh] overflow-auto [contain:layout_style]"
        >
          <table className="w-full border-collapse text-left font-sans">
            <thead>
              <tr className="border-b border-black/[0.08] bg-[#FBFBFD]">
                {colunas.map((col, idx) => {
                  const ativo = campoOrdenacao === col.campo;
                  const alignClass =
                    col.alinhamento === "right"
                      ? "justify-end text-right"
                      : col.alinhamento === "center"
                        ? "justify-center text-center"
                        : "justify-start text-left";

                  return (
                    <th
                      key={col.campo}
                      scope="col"
                      className={`sticky top-0 z-20 select-none whitespace-nowrap bg-[#FBFBFD] ${col.largura ?? ""} ${
                        idx === 0 ? "left-0 z-30 shadow-[1px_0_0_rgba(0,0,0,0.05)]" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onOrdenar(col.campo)}
                        className={`flex w-full items-center gap-1 px-3 py-3 text-xs font-semibold tracking-wide text-[#6E6E73] uppercase transition-colors hover:text-[#1D1D1F] cursor-pointer border-0 bg-transparent outline-none ${alignClass}`}
                      >
                        <span>{col.titulo}</span>
                        {ativo ? (
                          direcaoOrdenacao === "asc" ? (
                            <ArrowUp className="h-3 w-3 shrink-0 text-[#0071E3]" />
                          ) : (
                            <ArrowDown className="h-3 w-3 shrink-0 text-[#0071E3]" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3 w-3 shrink-0 opacity-30" />
                        )}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-black/[0.05] text-[13px] leading-5">
              {convenios.map((c, idx) => {
                const selecionado = selecionadoId === c.instrumento;
                const linhaPar = idx % 2 === 0;
                return (
                  <tr
                    key={c.instrumento}
                    tabIndex={0}
                    onClick={() => onSelecionar(c)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelecionar(c);
                      }
                    }}
                    className={`group cursor-pointer transition-colors duration-100 outline-none ${
                      selecionado
                        ? "bg-[#0071E3]/[0.08]"
                        : linhaPar
                          ? "bg-[#F5F5F7]/75 hover:bg-[#EBEBF0]/90"
                          : "bg-white hover:bg-[#EBEBF0]/80"
                    }`}
                  >
                    <td
                      className={`font-geist-mono sticky left-0 z-10 px-3 py-3 text-center text-sm font-semibold text-[#1D1D1F] whitespace-nowrap shadow-[1px_0_0_rgba(0,0,0,0.04)] transition-colors ${
                        selecionado
                          ? "bg-[#EDF4FC]"
                          : linhaPar
                            ? "bg-[#F7F7F9] group-hover:bg-[#EFEFF4]"
                            : "bg-white group-hover:bg-[#EFEFF4]"
                      }`}
                    >
                      {formatarTermo(c.instrumento)}
                    </td>

                    <td className="px-3 py-3 text-[#3A3A3C] whitespace-nowrap">
                      {c.municipio}
                    </td>

                    <td className="px-3 py-3 text-center">
                      <TipoBadge tipo={c.tipo} />
                    </td>

                    <td className="px-3 py-3 font-semibold leading-snug text-[#1D1D1F]">
                      <span className="line-clamp-2" title={c.entidade}>
                        {c.entidade}
                      </span>
                    </td>

                    <td className="px-3 py-3 leading-snug text-[#3A3A3C]">
                      <span className="line-clamp-2" title={c.programa}>
                        {c.programa}
                      </span>
                    </td>

                    <td className="px-3 py-3 text-[#3A3A3C]">{c.gestorPrograma}</td>

                    <td className="px-3 py-3 leading-snug text-[#3A3A3C]">
                      <span className="line-clamp-2" title={c.meta}>
                        {c.meta}
                      </span>
                    </td>

                    <td className="px-3 py-3 leading-snug text-[#3A3A3C]">
                      {c.situacaoFisica === "—" ? (
                        <span className="font-medium text-[#86868B] select-none">—</span>
                      ) : (
                        c.situacaoFisica
                      )}
                    </td>

                    <td className="px-3 py-3 text-center font-mono text-xs font-medium text-[#1D1D1F] tabular-nums whitespace-nowrap">
                      {c.vigencia}
                    </td>

                    <td className="px-3 py-3 text-right whitespace-nowrap">
                      <PrazoBadge prazo={c.prazo} faixa={c.faixaPrazo} />
                    </td>

                    <td className="px-3 py-3 text-center">
                      <SituacaoFinanceiraBadge valor={c.situacaoFinanceira} />
                    </td>

                    {mostrarEstagio && (
                      <td className="px-3 py-3 leading-snug text-[#3A3A3C]">
                        {c.estagio === "—" ? (
                          <span className="font-medium text-[#86868B] select-none">—</span>
                        ) : (
                          <span className="break-words" title={c.estagio}>
                            {c.estagio}
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>

            <tfoot>
              <tr className="border-t border-slate-900/[0.08] bg-[#fafbfd] text-xs font-medium text-[#646a77]">
                <td colSpan={9} className="px-3.5 py-2.5">
                  Exibindo{" "}
                  <span className="font-bold text-[#15171a] tabular-nums">{convenios.length}</span>{" "}
                  {convenios.length === 1 ? "termo" : "termos"} • Clique em qualquer linha para
                  inspecionar a ficha completa
                </td>
                <td className="px-3 py-2.5 text-right font-bold text-[#15171a] tabular-nums whitespace-nowrap">
                  Média: {prazoMedio}d
                </td>
                <td
                  colSpan={mostrarEstagio ? 2 : 1}
                  className="px-3.5 py-2.5 text-right text-xs text-[#646a77] tabular-nums"
                >
                  Amplitude: <span className="font-bold text-[#15171a]">{menorPrazo}d</span> a{" "}
                  <span className="font-bold text-[#15171a]">{maiorPrazo}d</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {podeRolarDireita && (
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-white/95 via-white/55 to-transparent"
          />
        )}
      </div>
    </>
  );
}
