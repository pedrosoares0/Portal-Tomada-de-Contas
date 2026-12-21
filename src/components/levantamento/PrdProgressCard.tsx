"use client";

import React from "react";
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
  const ticks = Array.from({ length: 49 }, (_, indice) => {
    const posicao = indice / 48;
    const angulo = ((180 + posicao * 180) * Math.PI) / 180;
    const raioExterno = 108;
    const raioInterno = indice % 6 === 0 ? 90 : 95;
    const andamentoMarcado = posicao <= proporcao;

    return {
      x1: raioExterno * Math.cos(angulo),
      y1: raioExterno * Math.sin(angulo),
      x2: raioInterno * Math.cos(angulo),
      y2: raioInterno * Math.sin(angulo),
      color: andamentoMarcado ? "#22C55E" : "#E2E5EC",
      opacity: filtro === "Em andamento" && !andamentoMarcado ? 0.35 : 1,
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
      label: "Com débito/devolução",
      color: "#94A3B8",
      count: total,
      percent: total > 0 ? 100 : 0,
    },
    {
      filtro: "Em andamento",
      label: "Em andamento",
      color: "#22C55E",
      count: emAndamento,
      percent: total > 0 ? (emAndamento / total) * 100 : 0,
    },
  ];

  return (
    <div className="surface-card relative min-h-[156px] h-full p-4 sm:px-5 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-[#111215] tracking-[-0.015em]">
          Aproveitamento de Processos
        </h2>
        {filtro !== "Todos" && (
          <button
            type="button"
            onClick={() => onFiltroChange("Todos")}
            className="btn-ceramic h-6 px-2 rounded-full text-[10.5px] font-medium cursor-pointer"
          >
            Todos
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        <svg
          width="176"
          height="102"
          viewBox="-118 -116 236 130"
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
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ))}
          <text
            y="-26"
            textAnchor="middle"
            className="fill-[#111215] tabular-nums"
            fontWeight="600"
            fontSize="34"
          >
            {percentual}%
          </text>
          <text
            y="-5"
            textAnchor="middle"
            className="fill-[#7C828F]"
            fontSize="11"
            fontWeight="500"
          >
            em andamento
          </text>
        </svg>

        <div className="flex w-full min-w-0 flex-col divide-y divide-[#F1F2F6] sm:flex-1">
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
                className={`flex items-center gap-2 py-2 text-left transition-opacity bg-transparent border-0 cursor-pointer outline-none ${
                  filtro !== "Todos" && !ativo ? "opacity-45 hover:opacity-80" : "opacity-100"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: opcao.color }}
                />
                <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-[#111215]">
                  {opcao.label}
                </span>
                <span className="text-[11px] text-[#7C828F] tabular-nums">
                  {opcao.percent.toFixed(1)}%
                </span>
                <span className="w-8 text-right text-[12.5px] font-semibold text-[#111215] tabular-nums">
                  {opcao.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
