"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Copy, X } from "lucide-react";
import type { Convenio } from "@/types/levantamento";
import { FAIXA_PRAZO_CONFIG, formatarTermo } from "@/components/levantamento/data/convenios";
import { PrazoBadge, SituacaoFinanceiraBadge, TipoBadge } from "./Badges";

interface ConvenioDetailSheetProps {
  convenio: Convenio | null;
  listaAtual: Convenio[];
  onClose: () => void;
  onSelect: (c: Convenio) => void;
}

export function ConvenioDetailSheet({
  convenio,
  listaAtual,
  onClose,
  onSelect,
}: ConvenioDetailSheetProps) {
  const [copiado, setCopiado] = useState(false);

  const indiceAtual = convenio
    ? listaAtual.findIndex((item) => item.instrumento === convenio.instrumento)
    : -1;
  const temAnterior = indiceAtual > 0;
  const temProximo = indiceAtual >= 0 && indiceAtual < listaAtual.length - 1;

  useEffect(() => {
    if (!convenio) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        if (indiceAtual > 0) {
          e.preventDefault();
          onSelect(listaAtual[indiceAtual - 1]);
        }
      } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        if (indiceAtual >= 0 && indiceAtual < listaAtual.length - 1) {
          e.preventDefault();
          onSelect(listaAtual[indiceAtual + 1]);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [convenio, indiceAtual, listaAtual, onClose, onSelect]);

  async function copiarResumo() {
    if (!convenio) return;
    const texto = [
      `Instrumento: ${formatarTermo(convenio.instrumento)}`,
      `Município: ${convenio.municipio}`,
      `Entidade: ${convenio.entidade}`,
      `Tipo: ${convenio.tipo}`,
      `Programa: ${convenio.programa}`,
      `Vigência: ${convenio.vigencia}`,
      `Prazo vencido: ${convenio.prazo} dias`,
      `Situação Física: ${convenio.situacaoFisica}`,
      `Situação Financeira: ${convenio.situacaoFinanceira}`,
      `Gestor: ${convenio.gestorPrograma}`,
      `Meta: ${convenio.meta}`,
      `Estágio: ${convenio.estagio}`,
    ].join("\n");

    await navigator.clipboard.writeText(texto);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1800);
  }

  return (
    <AnimatePresence>
      {convenio && (
        <div className="no-print fixed inset-0 z-[150] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/25 backdrop-blur-[3px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`Detalhes do instrumento ${convenio.instrumento}`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.34 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-900/[0.08] bg-[#f2f4f8] shadow-2xl"
          >
            <div className="apple-glass flex items-center justify-between border-b border-slate-900/[0.07] px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="soft-protocol-chip">
                  Instrumento {formatarTermo(convenio.instrumento)}
                </span>
                <TipoBadge tipo={convenio.tipo} large />
              </div>

              <div className="flex items-center gap-1.5">
                <span className="mr-1 text-xs font-semibold text-[#646a77] tabular-nums">
                  {indiceAtual + 1} de {listaAtual.length}
                </span>
                <button
                  type="button"
                  disabled={!temAnterior}
                  onClick={() => temAnterior && onSelect(listaAtual[indiceAtual - 1])}
                  className="btn-ceramic rounded-full p-1.5 text-[#15171a] disabled:opacity-35 cursor-pointer"
                  title="Convênio anterior (↑)"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={!temProximo}
                  onClick={() => temProximo && onSelect(listaAtual[indiceAtual + 1])}
                  className="btn-ceramic rounded-full p-1.5 text-[#15171a] disabled:opacity-35 cursor-pointer"
                  title="Próximo convênio (↓)"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-ceramic ml-1 rounded-full p-1.5 text-[#15171a] cursor-pointer"
                  title="Fechar (Esc)"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto p-5">
              <div className="apple-card rounded-2xl p-5">
                <p className="text-[11px] font-bold tracking-wider text-[#646a77] uppercase">
                  Entidade Convenente
                </p>
                <h2 className="mt-1 text-lg leading-snug font-bold tracking-tight text-[#15171a]">
                  {convenio.entidade}
                </h2>
                <p className="mt-1 text-xs text-[#646a77]">
                  <span className="font-semibold text-[#15171a]">Município:</span>{" "}
                  {convenio.municipio}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-900/[0.06] pt-4">
                  <div>
                    <span className="text-[11px] font-semibold text-[#646a77]">
                      Tempo Vencido ({FAIXA_PRAZO_CONFIG[convenio.faixaPrazo].intervalo})
                    </span>
                    <p className="mt-0.5 text-xs text-[#646a77]">
                      {FAIXA_PRAZO_CONFIG[convenio.faixaPrazo].descricao}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <PrazoBadge prazo={convenio.prazo} faixa={convenio.faixaPrazo} large />
                  </div>
                </div>
              </div>

              <div className="apple-card rounded-2xl p-4">
                <h3 className="text-[11px] font-bold tracking-wider text-[#646a77] uppercase">
                  Vigência do Instrumento
                </h3>
                <div className="mt-2.5 rounded-xl bg-[#f4f6fa] p-3">
                  <span className="text-[11px] text-[#646a77]">Término da Vigência</span>
                  <p className="mt-0.5 font-mono text-base font-bold text-[#15171a] tabular-nums">
                    {convenio.vigencia}
                  </p>
                </div>
              </div>

              <div className="apple-card divide-y divide-slate-900/[0.06] rounded-2xl px-4">
                <div className="py-3.5">
                  <span className="text-[11px] font-semibold text-[#646a77]">Programa</span>
                  <p className="mt-0.5 text-sm font-semibold text-[#15171a]">{convenio.programa}</p>
                </div>

                <div className="py-3.5">
                  <span className="text-[11px] font-semibold text-[#646a77]">Situação Física</span>
                  <p className="mt-0.5 text-sm font-medium text-[#15171a]">
                    {convenio.situacaoFisica}
                  </p>
                </div>

                <div className="py-3.5">
                  <span className="mb-1.5 block text-[11px] font-semibold text-[#646a77]">
                    Situação Financeira
                  </span>
                  <SituacaoFinanceiraBadge valor={convenio.situacaoFinanceira} />
                </div>

                <div className="py-3.5">
                  <span className="text-[11px] font-semibold text-[#646a77]">Gestor</span>
                  <p className="mt-0.5 text-sm font-medium text-[#15171a]">
                    {convenio.gestorPrograma}
                  </p>
                </div>

                <div className="py-3.5">
                  <span className="text-[11px] font-semibold text-[#646a77]">Meta</span>
                  <p className="mt-0.5 text-sm font-medium text-[#15171a]">{convenio.meta}</p>
                </div>

                <div className="py-3.5">
                  <span className="text-[11px] font-semibold text-[#646a77]">Estágio</span>
                  <p className="mt-0.5 text-sm leading-relaxed font-medium text-[#15171a]">
                    {convenio.estagio}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-900/[0.07] bg-white px-5 py-3.5">
              <span className="text-[11px] text-[#646a77]">
                Use as setas ↑ ↓ para navegar
              </span>
              <button
                type="button"
                onClick={copiarResumo}
                className="apple-press inline-flex items-center gap-1.5 rounded-full bg-[#15171a] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-black/85 cursor-pointer border-0"
              >
                {copiado ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34C759]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar dados</span>
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
