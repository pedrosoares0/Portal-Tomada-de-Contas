"use client";

import React from "react";
import { Clock } from "lucide-react";
import { motion } from "framer-motion";
import type { FiltroAndamentoPrd } from "./PrdFilterBar";

interface PrdProgressCardProps {
  total: number;
  emAndamento: number;
  filtro: FiltroAndamentoPrd;
  onFiltroChange: (filtro: FiltroAndamentoPrd) => void;
}

export function PrdProgressCard({
  total,
  emAndamento,
  filtro,
  onFiltroChange,
}: PrdProgressCardProps) {
  const proporcao = total > 0 ? emAndamento / total : 0;
  const percentual = total > 0 ? ((emAndamento / total) * 100).toFixed(1) : "0.0";
  const ticks = Array.from({ length: 57 }, (_, indice) => {
    const posicao = indice / 56;
    const angulo = ((180 + posicao * 180) * Math.PI) / 180;
    const raioExterno = 114;
    const raioInterno = indice % 7 === 0 ? 94 : 100;
    const andamentoMarcado = posicao <= proporcao;

    return {
      x1: raioExterno * Math.cos(angulo),
      y1: raioExterno * Math.sin(angulo),
      x2: raioInterno * Math.cos(angulo),
      y2: raioInterno * Math.sin(angulo),
      color: andamentoMarcado ? "#4CE07A" : "#C6D0E0",
      opacity: filtro === "Em andamento" && !andamentoMarcado ? 0.22 : 1,
    };
  });

  const opcoes: {
    filtro: FiltroAndamentoPrd;
    label: string;
    color: string;
    count: number;
    percent: number;
  }[] = [
    {
      filtro: "Todos",
      label: "Processos com débito/devolução",
      color: "#C6D0E0",
      count: total,
      percent: total > 0 ? 100 : 0,
    },
    {
      filtro: "Em andamento",
      label: "Processos em andamento",
      color: "#4CE07A",
      count: emAndamento,
      percent: total > 0 ? (emAndamento / total) * 100 : 0,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.22, ease: [0.32, 0.72, 0, 1] }}
      style={{
        background: "linear-gradient(180deg, #646D80 0%, #39404E 100%)",
        boxShadow:
          "0 0 30px 5px rgba(198, 208, 224, 0.28), 0 10px 24px -10px rgba(57, 64, 78, 0.24)",
      }}
      className="soft-pillow-card font-nunito relative min-h-[180px] xl:h-[180px] text-white select-none"
    >
      <div aria-hidden className="soft-pillow-glow" />

      <div className="relative z-10 flex h-full flex-col px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="icon-3d-badge flex h-6 w-6 items-center justify-center rounded-full">
            <Clock className="h-3.5 w-3.5 text-[#3E4554]" strokeWidth={2.6} />
          </span>
          <h2 className="text-[12.5px] font-extrabold tracking-[0.03em] uppercase">
            Aproveitamento de processos
          </h2>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-1 pt-1 sm:flex-row sm:gap-3">
          <svg
            width="210"
            height="120"
            viewBox="-124 -122 248 140"
            className="mx-auto shrink-0 overflow-visible"
            aria-label={`Aproveitamento de processos: ${percentual}% em andamento`}
          >
            {ticks.map((tick, indice) => (
              <line
                key={indice}
                x1={tick.x1.toFixed(1)}
                y1={tick.y1.toFixed(1)}
                x2={tick.x2.toFixed(1)}
                y2={tick.y2.toFixed(1)}
                stroke={tick.color}
                strokeOpacity={tick.opacity}
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}
            <text
              y="-24"
              textAnchor="middle"
              className="font-nunito tabular-nums"
              fontWeight="800"
              fontSize="42"
              fill="#ffffff"
            >
              {percentual}
              <tspan fontSize="16" dy="-18" fill="rgba(255,255,255,0.75)">
                %
              </tspan>
            </text>
            <text
              y="-3"
              textAnchor="middle"
              className="font-nunito"
              fontSize="11.5"
              fontWeight="700"
              fill="rgba(255,255,255,0.72)"
            >
              em andamento
            </text>
          </svg>

          <div className="flex w-full min-w-0 flex-col divide-y divide-white/16 sm:flex-1">
            {opcoes.map((opcao) => {
              const ativo = filtro === opcao.filtro;
              return (
                <button
                  key={opcao.filtro}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() =>
                    onFiltroChange(ativo && opcao.filtro !== "Todos" ? "Todos" : opcao.filtro)
                  }
                  className={`flex items-center gap-2 py-2.5 text-left transition-opacity bg-transparent border-0 cursor-pointer outline-none ${
                    filtro !== "Todos" && !ativo ? "opacity-45 hover:opacity-80" : "opacity-100"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/25"
                    style={{ backgroundColor: opcao.color }}
                  />
                  <span className="min-w-0 flex-1 truncate text-xs font-bold text-white/95">
                    {opcao.label}
                  </span>
                  <span className="text-[11px] font-bold text-white/65 tabular-nums">
                    {opcao.percent.toFixed(1)}%
                  </span>
                  <span className="w-8 text-right text-sm font-extrabold text-white tabular-nums">
                    {opcao.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
