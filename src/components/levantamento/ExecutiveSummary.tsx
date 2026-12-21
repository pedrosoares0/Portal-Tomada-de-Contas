"use client";

import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Layers,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { Convenio, FaixaPrazo } from "@/types/levantamento";

export type FiltroFaixa = "todas" | FaixaPrazo | "30a89";

interface ExecutiveSummaryProps {
  conveniosBase: Convenio[];
  faixaAtiva: FiltroFaixa;
  onSelectFaixa: (faixa: FiltroFaixa) => void;
  modoEntidade?: "prefeituras" | "associacoes";
}

export type SoftTone = "neutral" | "blue" | "red" | "amber" | "green" | "graph";

const TONE_META: Record<
  SoftTone,
  {
    pillClass: string;
    barClass: string;
    iconColor: string;
    activeRing: string;
  }
> = {
  neutral: {
    pillClass: "pill-slate",
    barClass: "striped-bar-blue",
    iconColor: "#525866",
    activeRing: "ring-2 ring-[#18181B]",
  },
  blue: {
    pillClass: "pill-blue",
    barClass: "striped-bar-blue",
    iconColor: "#2563EB",
    activeRing: "ring-2 ring-[#2563EB]",
  },
  red: {
    pillClass: "pill-crimson",
    barClass: "striped-bar-rose",
    iconColor: "#E11D48",
    activeRing: "ring-2 ring-[#E11D48]",
  },
  amber: {
    pillClass: "pill-amber",
    barClass: "striped-bar-amber",
    iconColor: "#D97706",
    activeRing: "ring-2 ring-[#D97706]",
  },
  green: {
    pillClass: "pill-emerald",
    barClass: "striped-bar-emerald",
    iconColor: "#16A34A",
    activeRing: "ring-2 ring-[#16A34A]",
  },
  graph: {
    pillClass: "pill-slate",
    barClass: "striped-bar-blue",
    iconColor: "#525866",
    activeRing: "ring-2 ring-[#18181B]",
  },
};

function formatPercent(parte: number, total: number): string {
  if (total === 0) return "0%";
  return `${Math.round((parte / total) * 100)}%`;
}

export interface SoftKpiCardProps {
  icon: LucideIcon;
  label: string;
  chip?: string;
  value: number;
  suffix?: string;
  subtitle?: string;
  tone: SoftTone;
  index?: number;
  progressPct?: number;
  className?: string;
  active?: boolean;
  onClick?: () => void;
}

/**
 * Ceramic Zentra / Bevel KPI Card:
 * Clean white architectural surface, crisp tabular display typography,
 * ceramic Soft-3D percentage badge, and optional 45°-striped progress bar.
 */
export function SoftKpiCard({
  icon: Icon,
  label,
  chip,
  value,
  suffix = "",
  subtitle,
  tone,
  progressPct,
  className,
  active = false,
  onClick,
}: SoftKpiCardProps) {
  const m = TONE_META[tone];

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`surface-card apple-press flex flex-col justify-between p-4 select-none ${
        className ?? "min-h-[126px]"
      } ${active ? m.activeRing : ""} ${
        onClick ? "cursor-pointer hover:border-[#D5D9E2]" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 min-w-0">
          <Icon
            className="h-4 w-4 shrink-0"
            style={{ color: m.iconColor }}
            strokeWidth={1.9}
          />
          <span className="truncate text-[12px] font-medium text-[#525866]">
            {label}
          </span>
        </span>

        {chip && (
          <span className={`soft-3d-pill ${m.pillClass} text-[10.5px] py-0.5 px-2`}>
            {active ? "Filtro ativo" : chip}
          </span>
        )}
      </div>

      <div className="mt-2">
        <span className="block text-[30px] sm:text-[32px] font-semibold tracking-[-0.035em] text-[#111215] tabular-nums leading-none">
          {value}
          {suffix}
        </span>

        {progressPct !== undefined && (
          <div className="mt-2.5 w-full h-[6px] rounded-full bg-[#F1F2F6] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${m.barClass}`}
              style={{ width: `${Math.max(progressPct > 0 ? 6 : 0, Math.min(100, progressPct))}%` }}
            />
          </div>
        )}

        {subtitle && (
          <p className="mt-1.5 truncate text-[11.5px] text-[#7C828F]">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

/**
 * Bevel Ceramic 56-Tick Semicircular Distribution Dial (Reference 2)
 */
function AllocationGaugeCard({
  total,
  criticos,
  intermediarios,
  recentes,
  faixaAtiva,
  onSelectFaixa,
}: {
  total: number;
  criticos: number;
  intermediarios: number;
  recentes: number;
  faixaAtiva: FiltroFaixa;
  onSelectFaixa: (f: FiltroFaixa) => void;
}) {
  const frCrit = total > 0 ? criticos / total : 0;
  const frInt = total > 0 ? intermediarios / total : 0;
  const pctCrit = Math.round(frCrit * 100);

  const ticks = React.useMemo(() => {
    const count = 48;
    return Array.from({ length: count + 1 }, (_, i) => {
      const f = i / count;
      const angle = ((180 + f * 180) * Math.PI) / 180;
      const rOuter = 108;
      const rInner = i % 6 === 0 ? 90 : 95;

      let color = "#22C55E";
      let bucket: FiltroFaixa = "verde";
      if (f <= frCrit) {
        color = "#E11D48";
        bucket = "vermelho";
      } else if (f <= frCrit + frInt) {
        color = "#F59E0B";
        bucket = "30a89";
      }

      const dimmed =
        faixaAtiva !== "todas" &&
        faixaAtiva !== bucket &&
        !(bucket === "30a89" && (faixaAtiva === "laranja" || faixaAtiva === "amarelo"));

      return {
        x1: rOuter * Math.cos(angle),
        y1: rOuter * Math.sin(angle),
        x2: rInner * Math.cos(angle),
        y2: rInner * Math.sin(angle),
        color: total === 0 ? "#E2E5EC" : color,
        opacity: total === 0 ? 0.6 : dimmed ? 0.2 : 1,
      };
    });
  }, [frCrit, frInt, faixaAtiva, total]);

  const linhas: {
    faixa: FiltroFaixa;
    label: string;
    color: string;
    count: number;
    pct: number;
  }[] = [
    {
      faixa: "vermelho",
      label: "Mais de 90 dias",
      color: "#E11D48",
      count: criticos,
      pct: total > 0 ? Math.round((criticos / total) * 100) : 0,
    },
    {
      faixa: "30a89",
      label: "Entre 30 e 89 dias",
      color: "#F59E0B",
      count: intermediarios,
      pct: total > 0 ? Math.round((intermediarios / total) * 100) : 0,
    },
    {
      faixa: "verde",
      label: "Menos de 30 dias",
      color: "#22C55E",
      count: recentes,
      pct: total > 0 ? Math.round((recentes / total) * 100) : 0,
    },
  ];

  return (
    <div className="surface-card h-full min-h-[264px] p-5 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-[13.5px] font-semibold text-[#111215] tracking-[-0.015em]">
            Distribuição por Prazo Vencido
          </h3>
          <p className="text-[11.5px] text-[#7C828F] mt-0.5">
            Selecione uma faixa para filtrar a relação
          </p>
        </div>

        {faixaAtiva !== "todas" && (
          <button
            type="button"
            onClick={() => onSelectFaixa("todas")}
            className="btn-ceramic h-7 px-2.5 rounded-full text-[11px] font-medium cursor-pointer"
          >
            Limpar faixa
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <svg
          width="206"
          height="120"
          viewBox="-118 -116 236 130"
          className="mx-auto shrink-0 overflow-visible"
          aria-label={`Distribuição de prazos: ${pctCrit}% acima de 90 dias`}
        >
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1.toFixed(1)}
              y1={t.y1.toFixed(1)}
              x2={t.x2.toFixed(1)}
              y2={t.y2.toFixed(1)}
              stroke={t.color}
              strokeOpacity={t.opacity}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ))}
          <text
            y="-26"
            textAnchor="middle"
            className="fill-[#111215] tabular-nums"
            fontWeight="600"
            fontSize="36"
          >
            {pctCrit}%
          </text>
          <text
            y="-5"
            textAnchor="middle"
            className="fill-[#7C828F]"
            fontSize="11"
            fontWeight="500"
          >
            acima de 90 dias
          </text>
        </svg>

        <div className="flex w-full min-w-0 flex-col divide-y divide-[#F1F2F6] sm:flex-1">
          {linhas.map((row) => {
            const ativo =
              faixaAtiva === row.faixa ||
              (row.faixa === "30a89" && (faixaAtiva === "laranja" || faixaAtiva === "amarelo"));
            return (
              <button
                key={row.faixa}
                type="button"
                onClick={() => onSelectFaixa(ativo ? "todas" : row.faixa)}
                className={`flex items-center gap-2.5 py-2.5 text-left transition-opacity bg-transparent border-0 cursor-pointer outline-none ${
                  faixaAtiva !== "todas" && !ativo ? "opacity-40 hover:opacity-80" : "opacity-100"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: row.color }}
                />
                <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-[#111215]">
                  {row.label}
                </span>
                <span className="text-[11.5px] text-[#7C828F] tabular-nums">{row.pct}%</span>
                <span className="w-7 text-right text-[13px] font-semibold text-[#111215] tabular-nums">
                  {row.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ExecutiveSummary({
  conveniosBase,
  faixaAtiva,
  onSelectFaixa,
  modoEntidade = "prefeituras",
}: ExecutiveSummaryProps) {
  const total = conveniosBase.length;
  const prefeituras = conveniosBase.filter((c) => c.tipo === "Prefeitura").length;
  const consorcios = conveniosBase.filter((c) => c.tipo === "Consórcio").length;
  const associacoes = conveniosBase.filter((c) => c.tipo === "Associação").length;
  const cooperativas = conveniosBase.filter((c) => c.tipo === "Cooperativa").length;
  const outras = conveniosBase.filter((c) => c.tipo === "Outras").length;
  const subtituloTotal =
    modoEntidade === "associacoes"
      ? `${associacoes} Associações · ${cooperativas} Cooperativas · ${outras} Outras`
      : `${prefeituras} Prefeituras · ${consorcios} Consórcios`;
  const mediaDias =
    total > 0 ? Math.round(conveniosBase.reduce((acc, c) => acc + c.prazo, 0) / total) : 0;

  const criticos90 = React.useMemo(
    () => conveniosBase.filter((c) => c.faixaPrazo === "vermelho"),
    [conveniosBase]
  );
  const faixa30a89 = React.useMemo(
    () => conveniosBase.filter((c) => c.faixaPrazo === "laranja" || c.faixaPrazo === "amarelo"),
    [conveniosBase]
  );
  const recentes30 = React.useMemo(
    () => conveniosBase.filter((c) => c.faixaPrazo === "verde"),
    [conveniosBase]
  );

  return (
    <section className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
      <div className="grid grid-cols-2 gap-3.5 lg:col-span-7">
        <SoftKpiCard
          icon={Layers}
          label="Total de vencidos"
          chip={`Média ${mediaDias}d`}
          value={total}
          progressPct={100}
          subtitle={subtituloTotal}
          tone="neutral"
          active={false}
          onClick={faixaAtiva !== "todas" ? () => onSelectFaixa("todas") : undefined}
        />

        <SoftKpiCard
          icon={XCircle}
          label="Mais de 90 dias"
          chip={formatPercent(criticos90.length, total)}
          value={criticos90.length}
          progressPct={total > 0 ? (criticos90.length / total) * 100 : 0}
          subtitle="Passível de tomada de contas"
          tone="red"
          active={faixaAtiva === "vermelho"}
          onClick={() => onSelectFaixa(faixaAtiva === "vermelho" ? "todas" : "vermelho")}
        />

        <SoftKpiCard
          icon={AlertTriangle}
          label="Entre 30 e 89 dias"
          chip={formatPercent(faixa30a89.length, total)}
          value={faixa30a89.length}
          progressPct={total > 0 ? (faixa30a89.length / total) * 100 : 0}
          subtitle="Próximo ao prazo legal"
          tone="amber"
          active={faixaAtiva === "30a89"}
          onClick={() => onSelectFaixa(faixaAtiva === "30a89" ? "todas" : "30a89")}
        />

        <SoftKpiCard
          icon={CheckCircle2}
          label="Menos de 30 dias"
          chip={formatPercent(recentes30.length, total)}
          value={recentes30.length}
          progressPct={total > 0 ? (recentes30.length / total) * 100 : 0}
          subtitle="Prestação de contas regular"
          tone="green"
          active={faixaAtiva === "verde"}
          onClick={() => onSelectFaixa(faixaAtiva === "verde" ? "todas" : "verde")}
        />
      </div>

      <div className="lg:col-span-5">
        <AllocationGaugeCard
          total={total}
          criticos={criticos90.length}
          intermediarios={faixa30a89.length}
          recentes={recentes30.length}
          faixaAtiva={faixaAtiva}
          onSelectFaixa={onSelectFaixa}
        />
      </div>
    </section>
  );
}
