"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { Convenio, FaixaPrazo } from "@/types/levantamento";

export type FiltroFaixa = "todas" | FaixaPrazo | "30a89";

interface ExecutiveSummaryProps {
  /** Convênios filtrados pelos controles gerais (Tipo, Busca, Financeira, Programa, Gestor) */
  conveniosBase: Convenio[];
  faixaAtiva: FiltroFaixa;
  onSelectFaixa: (faixa: FiltroFaixa) => void;
  modoEntidade?: "prefeituras" | "associacoes";
}

/* Gradiente linear Soft 3D original (prefeiturasvencidas.netlify.app) + cor do ícone 3D */
const SOFT_TONES = {
  neutral: {
    bg: "linear-gradient(180deg, #E8EAF0 0%, #D5D8E1 100%)",
    shadow: "rgba(51, 65, 85, 0.16)",
    ring: "#3A3F4B",
    iconColor: "#2C313A",
    isLight: true,
  },
  blue: {
    bg: "linear-gradient(180deg, #4C8DFF 0%, #1C58E0 100%)",
    shadow: "rgba(28, 88, 224, 0.26)",
    ring: "#1C58E0",
    iconColor: "#1C58E0",
    isLight: false,
  },
  red: {
    bg: "linear-gradient(180deg, #F66368 0%, #CE2B33 100%)",
    shadow: "rgba(206, 43, 51, 0.26)",
    ring: "#CE2B33",
    iconColor: "#CE2B33",
    isLight: false,
  },
  amber: {
    bg: "linear-gradient(180deg, #FFAD42 0%, #DE7409 100%)",
    shadow: "rgba(222, 116, 9, 0.26)",
    ring: "#DE7409",
    iconColor: "#D66D05",
    isLight: false,
  },
  green: {
    bg: "linear-gradient(180deg, #42CF6B 0%, #1A993F 100%)",
    shadow: "rgba(26, 153, 63, 0.26)",
    ring: "#1A993F",
    iconColor: "#18913B",
    isLight: false,
  },
  graph: {
    bg: "linear-gradient(180deg, #646D80 0%, #39404E 100%)",
    shadow: "rgba(57, 64, 78, 0.24)",
    ring: "#4D5566",
    iconColor: "#3E4554",
    isLight: false,
  },
} as const;

export type SoftTone = keyof typeof SOFT_TONES;

function formatPercent(parte: number, total: number): string {
  if (total === 0) return "0%";
  return `${Math.round((parte / total) * 100)}%`;
}

/** Número animado suavemente (count-up na entrada e tween ao filtrar) */
function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const [display, setDisplay] = React.useState(0);
  const currentRef = React.useRef(0);
  const hasAnimatedRef = React.useRef(false);

  React.useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      currentRef.current = value;
      hasAnimatedRef.current = true;
      setDisplay(value);
      return;
    }

    const from = currentRef.current;
    const to = value;
    const duration = hasAnimatedRef.current ? 680 : 1200;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      hasAnimatedRef.current = true;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (to - from) * eased);
      if (next !== currentRef.current) {
        currentRef.current = next;
        setDisplay(next);
      }
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        currentRef.current = to;
        setDisplay(to);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <span className={className}>{display}</span>;
}

export interface SoftKpiCardProps {
  icon: LucideIcon;
  label: string;
  chip?: string;
  value: number;
  subtitle?: string;
  tone: SoftTone;
  index: number;
  className?: string;
  active?: boolean;
  onClick?: () => void;
}

export function SoftKpiCard({
  icon: Icon,
  label,
  chip,
  value,
  subtitle,
  tone,
  index,
  className,
  active = false,
  onClick,
}: SoftKpiCardProps) {
  const s = SOFT_TONES[tone];
  const isLight = s.isLight;

  return (
    <motion.div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{
        opacity: 1,
        y: active ? -2 : 0,
        scale: active ? 1.015 : 1,
      }}
      transition={{
        opacity: { duration: 0.45, delay: index * 0.055, ease: [0.32, 0.72, 0, 1] },
        y: { type: "spring", bounce: 0.16, duration: 0.38 },
        scale: { type: "spring", bounce: 0.16, duration: 0.38 },
      }}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      style={{
        background: s.bg,
        boxShadow: active
          ? `0 0 0 2.5px #F5F5F7, 0 0 0 4.5px ${s.ring}, 0 0 30px 8px ${s.shadow}, 0 14px 28px -10px ${s.shadow}`
          : isLight
            ? "0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 24px -10px rgba(51, 65, 85, 0.22)"
            : `0 0 32px 5px ${s.shadow}, 0 10px 24px -10px ${s.shadow}`,
      }}
      className={`soft-pillow-card font-nunito ${className ?? "h-[130px]"} ${
        isLight ? "border-black/[0.08]! text-[#1D1D1F]" : "text-white"
      } select-none ${
        onClick
          ? "cursor-pointer focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7] focus-visible:outline-none"
          : ""
      }`}
    >
      {/* Inner glow branco discreto nas bordas */}
      <div aria-hidden className="soft-pillow-glow" />

      <div className="relative z-10 flex h-full flex-col justify-between px-3 py-3 sm:px-5 sm:py-4">
        <div className="flex items-start justify-between gap-2 sm:items-center">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2.5">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                isLight ? "icon-3d-badge ring-1 ring-black/[0.06]" : "icon-3d-badge"
              }`}
            >
              <Icon
                className="h-3.5 w-3.5"
                style={{
                  color: s.iconColor,
                  filter: isLight ? undefined : "drop-shadow(0 1px 1px rgba(0,0,0,0.16))",
                }}
                strokeWidth={2.6}
              />
            </span>
            <span
              className={`line-clamp-2 min-w-0 flex-1 text-[10px] leading-tight font-extrabold tracking-[0.04em] uppercase sm:text-[11.5px] sm:leading-normal ${
                isLight
                  ? "text-[#3A3A3C]"
                  : "text-white/95 drop-shadow-[0_1px_1px_rgba(0,0,0,0.10)]"
              }`}
            >
              {label}
            </span>
          </div>

          {chip && (
            <span
              className={`fb-chip font-nunito! shrink-0 font-bold! transition-colors ${
                active
                  ? "border-white! bg-white! text-[#1D1D1F]!"
                  : isLight
                    ? "border-white/70! bg-white/60! text-[#1D1D1F]! shadow-none!"
                    : ""
              }`}
            >
              {active ? "Ativo ✓" : chip}
            </span>
          )}
        </div>

        <div className="pl-0.5">
          <AnimatedNumber
            value={value}
            className={`block text-[36px] leading-none font-black tracking-[-0.02em] tabular-nums sm:text-[40px] ${
              isLight ? "text-[#1D1D1F]" : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
            }`}
          />
          {subtitle && (
            <p
              className={`mt-1.5 line-clamp-2 text-[10px] leading-tight font-bold sm:text-[12px] sm:leading-normal ${
                isLight ? "text-[#515154]" : "text-white/90"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/** Gráfico semicircular de 56 marcações (estilo original escuro Soft 3D) */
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
  const s = SOFT_TONES.graph;
  const frCrit = total > 0 ? criticos / total : 0;
  const frInt = total > 0 ? intermediarios / total : 0;
  const pctCrit = Math.round(frCrit * 100);

  const ticks = React.useMemo(() => {
    const count = 56;
    const out: {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      color: string;
      opacity: number;
      delay: number;
    }[] = [];

    for (let i = 0; i <= count; i++) {
      const f = i / count;
      const angle = ((180 + f * 180) * Math.PI) / 180;
      const rOuter = 114;
      const rInner = i % 7 === 0 ? 94 : 100;

      let color = "#4CE07A"; // < 30 dias (verde)
      let bucket: FiltroFaixa = "verde";
      if (f <= frCrit) {
        color = "#FF6B70"; // >= 90 dias (vermelho)
        bucket = "vermelho";
      } else if (f <= frCrit + frInt) {
        color = "#FFB347"; // 30 a 89 dias (laranja/âmbar)
        bucket = "30a89";
      }

      const dimmed =
        faixaAtiva !== "todas" &&
        faixaAtiva !== bucket &&
        !(bucket === "30a89" && (faixaAtiva === "laranja" || faixaAtiva === "amarelo"));

      out.push({
        x1: rOuter * Math.cos(angle),
        y1: rOuter * Math.sin(angle),
        x2: rInner * Math.cos(angle),
        y2: rInner * Math.sin(angle),
        color,
        opacity: total === 0 ? 0.2 : dimmed ? 0.22 : 1,
        delay: i * 9,
      });
    }
    return out;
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
      color: "#FF6B70",
      count: criticos,
      pct: total > 0 ? Math.round((criticos / total) * 100) : 0,
    },
    {
      faixa: "30a89",
      label: "Entre 30 e 89 dias",
      color: "#FFB347",
      count: intermediarios,
      pct: total > 0 ? Math.round((intermediarios / total) * 100) : 0,
    },
    {
      faixa: "verde",
      label: "Menos de 30 dias",
      color: "#4CE07A",
      count: recentes,
      pct: total > 0 ? Math.round((recentes / total) * 100) : 0,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.22, ease: [0.32, 0.72, 0, 1] }}
      style={{
        background: s.bg,
        boxShadow: `0 10px 24px -10px ${s.shadow}`,
      }}
      className="soft-pillow-card font-nunito h-auto min-h-[300px] text-white select-none sm:h-[272px] sm:min-h-0"
    >
      <div aria-hidden className="soft-pillow-glow" />

      <div className="relative z-10 flex h-full flex-col justify-between px-4 py-4 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="icon-3d-badge flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
              <Clock
                className="h-3.5 w-3.5"
                style={{
                  color: s.iconColor,
                  filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.16))",
                }}
                strokeWidth={2.6}
              />
            </span>
            <span className="text-[12.5px] font-extrabold tracking-[0.03em] text-white uppercase">
              Distribuição por prazo
            </span>
          </div>

          {faixaAtiva !== "todas" ? (
            <button
              type="button"
              onClick={() => onSelectFaixa("todas")}
              className="fb-chip font-nunito! cursor-pointer bg-white! text-[#1D1D1F]! border-white! font-bold! hover:opacity-90"
            >
              Limpar filtro
            </button>
          ) : (
            <span className="fb-chip font-nunito! font-bold!">Tempo vencido</span>
          )}
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-2 pt-1 sm:flex-row sm:justify-between sm:gap-3">
          <svg
            width="234"
            height="136"
            viewBox="-124 -122 248 140"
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
                strokeWidth="3"
                strokeLinecap="round"
                className="fb-tick"
                style={{ animationDelay: `${t.delay}ms` }}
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
              {pctCrit}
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
              acima de 90 dias
            </text>
          </svg>

          <div className="flex w-full min-w-0 flex-col divide-y divide-white/16 sm:flex-1">
            {linhas.map((row) => {
              const ativo =
                faixaAtiva === row.faixa ||
                (row.faixa === "30a89" && (faixaAtiva === "laranja" || faixaAtiva === "amarelo"));
              return (
                <button
                  key={row.faixa}
                  type="button"
                  onClick={() => onSelectFaixa(ativo ? "todas" : row.faixa)}
                  className={`flex items-center gap-2 py-1.5 text-left transition-opacity bg-transparent border-0 cursor-pointer outline-none sm:py-2.5 ${
                    faixaAtiva !== "todas" && !ativo ? "opacity-45 hover:opacity-80" : "opacity-100"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/25"
                    style={{ backgroundColor: row.color }}
                  />
                  <span className="min-w-0 flex-1 truncate text-xs font-bold text-white/95">
                    {row.label}
                  </span>
                  <span className="text-[11px] font-bold text-white/65 tabular-nums">
                    {row.pct}%
                  </span>
                  <span className="w-6 text-right text-sm font-extrabold text-white tabular-nums">
                    {row.count}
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
    <section className="print-summary print-convenios-summary grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-12">
      {/* Esquerda: 4 indicadores Soft 3D em grade 2x2 */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-7">
        <SoftKpiCard
          index={0}
          icon={Layers}
          label="Total de vencidos"
          chip={`Média ${mediaDias}d`}
          value={total}
          subtitle={subtituloTotal}
          tone="neutral"
          active={false}
          onClick={faixaAtiva !== "todas" ? () => onSelectFaixa("todas") : undefined}
          className="h-[150px] sm:h-[130px]"
        />

        <SoftKpiCard
          index={1}
          icon={XCircle}
          label="Vencidos há mais de 90 dias"
          chip={formatPercent(criticos90.length, total)}
          value={criticos90.length}
          subtitle="Passível de tomada de contas"
          tone="red"
          active={faixaAtiva === "vermelho"}
          onClick={() => onSelectFaixa(faixaAtiva === "vermelho" ? "todas" : "vermelho")}
          className="h-[150px] sm:h-[130px]"
        />

        <SoftKpiCard
          index={2}
          icon={AlertTriangle}
          label="Vencidos entre 30 e 89 dias"
          chip={formatPercent(faixa30a89.length, total)}
          value={faixa30a89.length}
          subtitle="Próximo ao prazo de tomada de contas"
          tone="amber"
          active={faixaAtiva === "30a89"}
          onClick={() => onSelectFaixa(faixaAtiva === "30a89" ? "todas" : "30a89")}
          className="h-[150px] sm:h-[130px]"
        />

        <SoftKpiCard
          index={3}
          icon={CheckCircle2}
          label="Vencidos há menos de 30 dias"
          chip={formatPercent(recentes30.length, total)}
          value={recentes30.length}
          subtitle="Dentro do prazo de prestação de contas"
          tone="green"
          active={faixaAtiva === "verde"}
          onClick={() => onSelectFaixa(faixaAtiva === "verde" ? "todas" : "verde")}
          className="h-[150px] sm:h-[130px]"
        />
      </div>

      {/* Direita: Gráfico semicircular de distribuição por prazo */}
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
