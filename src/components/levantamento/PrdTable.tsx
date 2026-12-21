"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { LINHAS_PRD_EM_ANDAMENTO, type ProcessoPrd } from "@/components/levantamento/data/processosPrd";

export type CampoOrdenacaoPrd =
  | "processoTce"
  | "convenio"
  | "resultado"
  | "debitoDevolucao"
  | "mencaoCar"
  | "resolucao"
  | "registroOriginal";

export type DirecaoOrdenacaoPrd = "asc" | "desc";

interface PrdTableProps {
  registros: ProcessoPrd[];
  totalRegistros: number;
  campoOrdenacao: CampoOrdenacaoPrd;
  direcaoOrdenacao: DirecaoOrdenacaoPrd;
  onOrdenar: (campo: CampoOrdenacaoPrd) => void;
  selecionadoId: number | null;
  onSelecionar: (registro: ProcessoPrd) => void;
  onLimparFiltros: () => void;
}

const COLUNAS: { campo: CampoOrdenacaoPrd; titulo: string; largura: string }[] = [
  { campo: "processoTce", titulo: "Processo TCE", largura: "min-w-[145px]" },
  {
    campo: "registroOriginal",
    titulo: "Registro original",
    largura: "min-w-[220px] sm:min-w-[330px]",
  },
  { campo: "convenio", titulo: "Convênio", largura: "min-w-[120px]" },
  { campo: "resultado", titulo: "Resultado / decisão", largura: "min-w-[310px]" },
  { campo: "debitoDevolucao", titulo: "Débito / devolução?", largura: "min-w-[175px]" },
  { campo: "mencaoCar", titulo: "Menção à CAR?", largura: "min-w-[150px]" },
  { campo: "resolucao", titulo: "Resolução", largura: "min-w-[120px]" },
];

function textoOuTraco(valor: string): string {
  return valor.trim() || "—";
}

function StatusBadge({ valor }: { valor: string }) {
  const identificado = valor === "Sim";
  return (
    <span
      className={`soft-status-pill font-nunito inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        identificado
          ? "bg-[#FF9500]/12 text-[#A34E00]"
          : "bg-[#F2F2F7] text-[#3A3A3C]"
      }`}
    >
      {textoOuTraco(valor)}
    </span>
  );
}

export function PrdTable({
  registros,
  totalRegistros,
  campoOrdenacao,
  direcaoOrdenacao,
  onOrdenar,
  selecionadoId,
  onSelecionar,
  onLimparFiltros,
}: PrdTableProps) {
  const [page, setPage] = useState(1);
  const pageSize = 50;

  useEffect(() => {
    setPage(1);
  }, [registros.length, campoOrdenacao, direcaoOrdenacao]);

  const totalPages = Math.max(1, Math.ceil(registros.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return registros.slice(start, start + pageSize);
  }, [registros, safePage]);

  if (registros.length === 0) {
    return (
      <div className="surface-card flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
        <div className="matte-pedestal flex h-12 w-12 items-center justify-center rounded-2xl text-[#646a77]">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[#111215]">Nenhum processo encontrado</h3>
        <p className="mt-1 max-w-sm text-xs text-[#7C828F]">
          Ajuste a busca ou os filtros para visualizar os processos da base PRD.
        </p>
        <button
          type="button"
          onClick={onLimparFiltros}
          className="btn-obsidian mt-4 rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          Restaurar todos os processos
        </button>
      </div>
    );
  }

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      <div className="custom-scrollbar max-h-[60vh] overflow-auto [contain:layout_style]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-black/[0.08] bg-[#FBFBFD]">
              {COLUNAS.map((coluna, indice) => {
                const ativo = campoOrdenacao === coluna.campo;
                return (
                  <th
                    key={coluna.campo}
                    scope="col"
                    className={`sticky top-0 z-20 select-none whitespace-nowrap bg-[#FBFBFD] ${coluna.largura} ${
                      indice === 0 ? "left-0 z-30 shadow-[1px_0_0_rgba(0,0,0,0.05)]" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOrdenar(coluna.campo)}
                      className="flex w-full items-center gap-1 px-3 py-3 text-xs font-semibold tracking-wide text-[#6E6E73] uppercase transition-colors hover:text-[#1D1D1F] cursor-pointer border-0 bg-transparent outline-none"
                    >
                      <span>{coluna.titulo}</span>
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
          <tbody className="divide-y divide-[#F1F2F6] text-[12.5px]">
            {paginated.map((registro) => {
              const selecionado = selecionadoId === registro.sourceRow;
              const emAndamento = LINHAS_PRD_EM_ANDAMENTO.has(registro.sourceRow);
              const classeLinha = selecionado
                ? "bg-[#F2F4F8]"
                : emAndamento
                  ? "bg-emerald-50/55 hover:bg-emerald-50"
                  : "bg-white hover:bg-[#F8F9FB]";
              const classeProcesso = selecionado
                ? "bg-[#EEF1F6]"
                : emAndamento
                  ? "bg-[#F1FBF5] group-hover:bg-[#E7F8EE]"
                  : "bg-white group-hover:bg-[#F8F9FB]";
              return (
                <tr
                  key={registro.sourceRow}
                  tabIndex={0}
                  onClick={() => onSelecionar(registro)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelecionar(registro);
                    }
                  }}
                  className={`group cursor-pointer transition-colors duration-100 outline-none ${classeLinha}`}
                >
                  <td
                    className={`sticky left-0 z-10 px-3 py-2.5 whitespace-nowrap shadow-[1px_0_0_rgba(15,23,42,0.05)] transition-colors ${classeProcesso}`}
                  >
                    <span className="soft-protocol-chip">{textoOuTraco(registro.processoTce)}</span>
                  </td>
                  <td className="px-3 py-2.5 leading-snug text-[#475569]">
                    <span
                      className="line-clamp-2"
                      title={registro.registroOriginal || "Sem registro original"}
                    >
                      {textoOuTraco(registro.registroOriginal)}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-xs font-semibold text-[#334155] whitespace-nowrap">
                    {textoOuTraco(registro.convenio)}
                  </td>
                  <td className="px-3 py-2.5 leading-snug text-[#334155]">
                    <span
                      className="line-clamp-2"
                      title={registro.resultado || "Sem resultado informado"}
                    >
                      {textoOuTraco(registro.resultado)}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <StatusBadge valor={registro.debitoDevolucao} />
                  </td>
                  <td className="px-3 py-2.5">
                    <StatusBadge valor={registro.mencaoCar} />
                  </td>
                  <td className="px-3 py-2.5 font-mono text-xs font-semibold text-[#334155] whitespace-nowrap">
                    {textoOuTraco(registro.resolucao)}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-[#ECEEF2] bg-[#FAFBFD] text-xs font-medium text-[#646a77]">
              <td colSpan={7} className="px-4 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span>
                    Exibindo{" "}
                    <span className="font-semibold text-[#111215] tabular-nums">
                      {(safePage - 1) * pageSize + 1}–
                      {Math.min(registros.length, safePage * pageSize)}
                    </span>{" "}
                    de{" "}
                    <span className="font-semibold text-[#111215] tabular-nums">
                      {registros.length}
                    </span>{" "}
                    ({totalRegistros} na base)
                  </span>

                  {totalPages > 1 && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="btn-ceramic h-7 w-7 rounded-[7px] inline-flex items-center justify-center disabled:opacity-35 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-[11.5px] font-medium text-[#111215] tabular-nums">
                        {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="btn-ceramic h-7 w-7 rounded-[7px] inline-flex items-center justify-center disabled:opacity-35 cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
