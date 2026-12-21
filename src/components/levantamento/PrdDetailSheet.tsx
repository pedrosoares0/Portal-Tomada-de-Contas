"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ProcessoPrd } from "@/components/levantamento/data/processosPrd";

interface PrdDetailSheetProps {
  processo: ProcessoPrd | null;
  onClose: () => void;
}

function textoOuTraco(valor: string): string {
  return valor.trim() || "—";
}

export function PrdDetailSheet({ processo, onClose }: PrdDetailSheetProps) {
  useEffect(() => {
    if (!processo) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [processo, onClose]);

  return (
    <AnimatePresence>
      {processo && (
        <div className="no-print fixed inset-0 z-[150] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/25 backdrop-blur-[3px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`Detalhes do processo ${textoOuTraco(processo.processoTce)}`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.34 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-900/[0.08] bg-[#f2f4f8] shadow-2xl"
          >
            <div className="apple-glass flex items-center justify-between border-b border-slate-900/[0.07] px-5 py-4">
              <div>
                <span className="soft-protocol-chip">
                  Processo TCE {textoOuTraco(processo.processoTce)}
                </span>
                <p className="mt-1.5 text-xs font-medium text-[#646a77]">
                  Convênio {textoOuTraco(processo.convenio)}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="btn-ceramic rounded-full p-1.5 text-[#15171a] cursor-pointer"
                aria-label="Fechar detalhes"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto p-5">
              <div className="apple-card rounded-2xl p-4">
                <span className="text-[11px] font-bold tracking-wider text-[#646a77] uppercase">
                  Resultado / decisão
                </span>
                <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#15171a]">
                  {textoOuTraco(processo.resultado)}
                </p>
              </div>

              <div className="apple-card divide-y divide-slate-900/[0.06] rounded-2xl px-4">
                {[
                  ["Há débito/devolução?", processo.debitoDevolucao],
                  ["Menção à CAR?", processo.mencaoCar],
                  ["Resolução", processo.resolucao],
                ].map(([label, valor]) => (
                  <div key={label} className="py-3.5">
                    <span className="text-[11px] font-semibold text-[#646a77]">{label}</span>
                    <p className="mt-0.5 text-sm font-semibold text-[#15171a]">
                      {textoOuTraco(valor)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="apple-card rounded-2xl p-4">
                <h2 className="text-[11px] font-bold tracking-wider text-[#646a77] uppercase">
                  Registro original da planilha
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#15171a]">
                  {textoOuTraco(processo.registroOriginal)}
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
