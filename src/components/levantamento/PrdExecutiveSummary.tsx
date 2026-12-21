"use client";

import React from "react";
import { AlertTriangle, Clock, FileText, Gavel } from "lucide-react";
import { LINHAS_PRD_EM_ANDAMENTO, type ProcessoPrd } from "@/components/levantamento/data/processosPrd";
import { SoftKpiCard } from "./ExecutiveSummary";
import { PrdProgressCard } from "./PrdProgressCard";
import type { FiltroAndamentoPrd } from "./PrdFilterBar";

interface PrdExecutiveSummaryProps {
  registros: ProcessoPrd[];
  andamento: FiltroAndamentoPrd;
  onAndamentoChange: (valor: FiltroAndamentoPrd) => void;
}

export function PrdExecutiveSummary({
  registros,
  andamento,
  onAndamentoChange,
}: PrdExecutiveSummaryProps) {
  const total = registros.length;
  const emAndamento = registros.filter((registro) =>
    LINHAS_PRD_EM_ANDAMENTO.has(registro.sourceRow)
  ).length;
  const comDebito = registros.filter((registro) => registro.debitoDevolucao === "Sim").length;
  const multasDiretores = registros
    .filter((registro) => registro.debitoDevolucao === "Sim")
    .filter((registro) => {
      const resultado = registro.resultado.toLocaleUpperCase("pt-BR");
      const diretorIndex = resultado.search(/\b(?:JEANDRO|WILSON)\b/);
      if (diretorIndex < 0) return false;
      const multaIndex = resultado.slice(0, diretorIndex).lastIndexOf("MULTA");
      return multaIndex >= 0 && !/\bSEM\s*$/.test(resultado.slice(0, multaIndex));
    }).length;

  const indicadores = [
    {
      icon: FileText,
      label: "Processos na base PRD",
      value: total,
      subtitle: "Estimativa total dos processos",
      tone: "neutral" as const,
    },
    {
      icon: AlertTriangle,
      label: "Com débito/devolução",
      value: comDebito,
      subtitle: "Valor total não estimado",
      tone: "red" as const,
    },
    {
      icon: Clock,
      label: "Processos em andamento",
      value: emAndamento,
      subtitle: "Marcados em verde na planilha",
      tone: "green" as const,
    },
    {
      icon: Gavel,
      label: "Multas aos diretores",
      value: multasDiretores,
      subtitle: "Jeandro e/ou Wilson",
      tone: "amber" as const,
    },
  ];

  return (
    <section className="print-summary grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-12 xl:grid-cols-6">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-7 xl:contents">
        {indicadores.map((indicador, index) => (
          <SoftKpiCard
            key={indicador.label}
            index={index}
            icon={indicador.icon}
            label={indicador.label}
            value={indicador.value}
            subtitle={indicador.subtitle}
            tone={indicador.tone}
            className="h-[156px] sm:h-[180px]"
          />
        ))}
      </div>
      <div className="lg:col-span-5 xl:col-span-2">
        <PrdProgressCard
          total={comDebito}
          emAndamento={emAndamento}
          filtro={andamento}
          onFiltroChange={onAndamentoChange}
        />
      </div>
    </section>
  );
}
