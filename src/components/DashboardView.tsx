"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/context/AppContext";
import {
  ArrowUpRight,
  MapPin,
  Plus,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { parseDate, parseFinalizationDate, PEOPLE, getCellDisplayValue } from "@/lib/utils";
import { Folder3D, ChartTile3D, DispatchTile3D } from "@/components/Soft3DAssets";
import { obterConveniosAtualizados } from "@/components/levantamento/data/convenios";
import { obterAssociacoesAtualizadas } from "@/components/levantamento/data/associacoes";

const YEAR_OPTIONS = [
  { id: "all", label: "Todos os anos" },
  { id: "2026", label: "2026" },
  { id: "2025", label: "2025" },
  { id: "2024", label: "2024" },
  { id: "2023", label: "2023" },
  { id: "2022", label: "2022" },
  { id: "2021", label: "2021" },
  { id: "2020-2016", label: "2020 – 2016" },
];

export default function DashboardView() {
  const {
    sheetData,
    mergedData,
    localEdits,
    searchQuery,
    activeCommissionFilter,
    toggleCommissionFilter,
    activeFilters,
    activeYearFolder,
    setActiveYearFolder,
    setActiveStatusFolder,
    setActiveTab,
    setIsViagensOpen,
    fetchSheetData,
    addRecord,
    isLoading,
  } = useApp();

  const [mounted, setMounted] = useState(false);
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentDate = useMemo(() => new Date(), []);

  // Live Levantamento Mensal total count for the 3D chart button badge
  const levantamentoTotal = useMemo(() => {
    const prefs = obterConveniosAtualizados(currentDate);
    const assocs = obterAssociacoesAtualizadas(currentDate);
    return prefs.length + assocs.length;
  }, [currentDate]);

  // Base merged Google Sheet data without year filter
  const baseMergedData = useMemo(() => {
    let merged = sheetData.filter((row) => !localEdits.deleted.includes(String(row[0])));
    merged = merged.map((row) => localEdits.updated[String(row[0])] || row);
    return [...merged, ...localEdits.added];
  }, [sheetData, localEdits]);

  // Core filtered (excluding year filter) for the multi-year Zentra column chart
  const coreFilteredData = useMemo(() => {
    const cleanQuery = searchQuery
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

    return baseMergedData.filter((row) => {
      let matchSearch = cleanQuery === "";
      if (!matchSearch) {
        for (let i = 0; i < 13; i++) {
          const text = String(row[i] || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
          if (text.includes(cleanQuery)) {
            matchSearch = true;
            break;
          }
        }
      }

      let matchFilters = true;
      for (const colIdx of Object.keys(activeFilters).map(Number)) {
        const cellVal = getCellDisplayValue(row, colIdx);
        if (!activeFilters[colIdx].includes(cellVal.trim())) {
          matchFilters = false;
          break;
        }
      }

      let matchCommission = true;
      if (activeCommissionFilter) {
        const textToSearch = String(row[12] || row[11] || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        const filterName = activeCommissionFilter
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");

        if (filterName.includes("joao")) {
          if (!textToSearch.includes("joao") || textToSearch.includes("sena")) {
            matchCommission = false;
          }
        } else if (filterName.includes("irail")) {
          if (!textToSearch.includes("irail")) matchCommission = false;
        } else if (filterName.includes("pedro")) {
          if (!textToSearch.includes("pedro")) matchCommission = false;
        } else if (!textToSearch.includes(filterName)) {
          matchCommission = false;
        }
      }

      return matchSearch && matchFilters && matchCommission;
    });
  }, [baseMergedData, searchQuery, activeCommissionFilter, activeFilters]);

  // Filtered by year, but independent of commission filter for Relator comparison bars
  const yearFilteredWithoutCommission = useMemo(() => {
    return baseMergedData.filter((row) => {
      if (activeYearFolder !== "all") {
        const rowYear = String(row[8] || "").trim();
        if (activeYearFolder === "2020-2016") {
          const yNum = parseInt(rowYear, 10);
          if (isNaN(yNum) || yNum < 2016 || yNum > 2020) return false;
        } else if (rowYear !== activeYearFolder) {
          return false;
        }
      }
      return true;
    });
  }, [baseMergedData, activeYearFolder]);

  // Consolidated KPI statistics
  const stats = useMemo(() => {
    if (!mergedData || mergedData.length === 0) {
      return {
        total: 0,
        finalizadas: 0,
        pendentes: 0,
        finalizadasPercent: 0,
        finalizadasOnTime: 0,
        averageDays: 0,
        instaurationDelayCount: 0,
        instaurationOnTimePercent: 100,
        memberCounts: { "João Rios": 0, Iraildes: 0, Pedro: 0 } as Record<string, number>,
        memberFinalizedCounts: { "João Rios": 0, Iraildes: 0, Pedro: 0 } as Record<string, number>,
        assignedCount: 0,
        uniqueMunicipalities: 0,
        topMunicipio: "—",
        topMunicipioCount: 0,
      };
    }

    let finalizadasCount = 0;
    let finalizadasOnTimeCount = 0;
    let totalDaysToFinalize = 0;
    let finalizedWithDaysCount = 0;
    let instaurationDelayCount = 0;
    const municipioCounts = new Map<string, { label: string; count: number }>();

    mergedData.forEach((row) => {
      if (!row || !Array.isArray(row) || row.length < 10) return;
      const municipioRaw = String(row[2] || "").trim();
      if (municipioRaw) {
        const key = municipioRaw
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        const prev = municipioCounts.get(key);
        if (prev) prev.count += 1;
        else municipioCounts.set(key, { label: municipioRaw, count: 1 });
      }
      const diasVigenciaVal = parseInt(String(row[6] || ""), 10);
      const andamento = String(row[9] || "Pendente").trim().toLowerCase();
      const dataTomada = parseDate(String(row[7] || ""));
      const observacao = String(row[11] || "");
      const isFinalized = andamento.includes("finalizado") || andamento.includes("concluido");

      if (isFinalized) finalizadasCount++;
      if (!isNaN(diasVigenciaVal) && diasVigenciaVal > 90) instaurationDelayCount++;

      if (dataTomada && isFinalized) {
        const finDate = parseFinalizationDate(observacao);
        if (finDate) {
          const diffDays = Math.ceil(
            (finDate.getTime() - dataTomada.getTime()) / (1000 * 60 * 60 * 24)
          );
          if (diffDays >= 0) {
            totalDaysToFinalize += diffDays;
            finalizedWithDaysCount++;
            if (diffDays <= 180) finalizadasOnTimeCount++;
          } else {
            finalizadasOnTimeCount++;
            totalDaysToFinalize += 120;
            finalizedWithDaysCount++;
          }
        } else {
          finalizadasOnTimeCount++;
          totalDaysToFinalize += 120;
          finalizedWithDaysCount++;
        }
      }
    });

    const memberMap: Record<string, number> = { "João Rios": 0, Iraildes: 0, Pedro: 0 };
    const memberFinMap: Record<string, number> = { "João Rios": 0, Iraildes: 0, Pedro: 0 };
    let assignedCount = 0;

    yearFilteredWithoutCommission.forEach((row) => {
      if (!row || !Array.isArray(row) || row.length < 10) return;
      const andamento = String(row[9] || "").toLowerCase();
      const isFinalized = andamento.includes("finalizado") || andamento.includes("concluido");
      const comText = String(row[12] || row[11] || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      let hit = false;
      if (comText.includes("joao") && !comText.includes("sena")) {
        memberMap["João Rios"]++;
        if (isFinalized) memberFinMap["João Rios"]++;
        hit = true;
      }
      if (comText.includes("irail")) {
        memberMap["Iraildes"]++;
        if (isFinalized) memberFinMap["Iraildes"]++;
        hit = true;
      }
      if (comText.includes("pedro")) {
        memberMap["Pedro"]++;
        if (isFinalized) memberFinMap["Pedro"]++;
        hit = true;
      }
      if (hit) assignedCount++;
    });

    const total = mergedData.length;
    const pendentes = total - finalizadasCount;
    const finalizadasPercent =
      total > 0 ? parseFloat(((finalizadasCount / total) * 100).toFixed(1)) : 0;
    const averageDays =
      finalizedWithDaysCount > 0 ? Math.round(totalDaysToFinalize / finalizedWithDaysCount) : 0;
    const instaurationOnTimePercent =
      total > 0 ? Math.round(((total - instaurationDelayCount) / total) * 100) : 100;

    let topMunicipio = "—";
    let topMunicipioCount = 0;
    municipioCounts.forEach(({ label, count }) => {
      if (count > topMunicipioCount) {
        topMunicipio = label;
        topMunicipioCount = count;
      }
    });

    return {
      total,
      finalizadas: finalizadasCount,
      pendentes,
      finalizadasPercent,
      finalizadasOnTime: finalizadasOnTimeCount,
      averageDays,
      instaurationDelayCount,
      instaurationOnTimePercent,
      memberCounts: memberMap,
      memberFinalizedCounts: memberFinMap,
      assignedCount,
      uniqueMunicipalities: municipioCounts.size,
      topMunicipio,
      topMunicipioCount,
    };
  }, [mergedData, yearFilteredWithoutCommission]);

  // Multi-year distribution for Zentra Diagonal-Hatched Step Columns
  const yearColumns = useMemo(() => {
    const buckets = [
      { key: "2020-2016", shortLabel: "16–20", fullLabel: "2016 a 2020", total: 0, finalized: 0 },
      { key: "2021", shortLabel: "2021", fullLabel: "Exercício 2021", total: 0, finalized: 0 },
      { key: "2022", shortLabel: "2022", fullLabel: "Exercício 2022", total: 0, finalized: 0 },
      { key: "2023", shortLabel: "2023", fullLabel: "Exercício 2023", total: 0, finalized: 0 },
      { key: "2024", shortLabel: "2024", fullLabel: "Exercício 2024", total: 0, finalized: 0 },
      { key: "2025", shortLabel: "2025", fullLabel: "Exercício 2025", total: 0, finalized: 0 },
      { key: "2026", shortLabel: "2026", fullLabel: "Exercício 2026", total: 0, finalized: 0 },
    ];
    const map = new Map(buckets.map((b) => [b.key, b]));

    coreFilteredData.forEach((row) => {
      const yStr = String(row[8] || "").trim();
      const yNum = parseInt(yStr, 10);
      const status = String(row[9] || "").toLowerCase();
      const isFin = status.includes("finalizado") || status.includes("concluido");

      let targetKey = yStr;
      if (!isNaN(yNum) && yNum >= 2016 && yNum <= 2020) targetKey = "2020-2016";

      const bucket = map.get(targetKey);
      if (bucket) {
        bucket.total++;
        if (isFin) bucket.finalized++;
      }
    });

    const maxVal = Math.max(...buckets.map((b) => b.total), 1);
    return buckets.map((b) => ({
      ...b,
      heightPct: Math.max(10, Math.round((b.total / maxVal) * 100)),
      finPct: b.total > 0 ? Math.round((b.finalized / b.total) * 100) : 0,
    }));
  }, [coreFilteredData]);

  // Bevel 36-tick radial dial geometry for Average Days vs 180d legal limit
  const radialTicks = useMemo(() => {
    const count = 36;
    const ratio = Math.min(1, Math.max(0, stats.averageDays / 180));
    return Array.from({ length: count + 1 }, (_, i) => {
      const f = i / count;
      const deg = -210 + f * 240;
      const rad = (deg * Math.PI) / 180;
      const rOut = 54;
      const rIn = i % 6 === 0 ? 43 : 46.5;
      const lit = stats.averageDays > 0 && f <= ratio;
      return {
        x1: 64 + rOut * Math.cos(rad),
        y1: 64 + rOut * Math.sin(rad),
        x2: 64 + rIn * Math.cos(rad),
        y2: 64 + rIn * Math.sin(rad),
        lit,
      };
    });
  }, [stats.averageDays]);

  const activeBarsCount = Math.round((stats.finalizadasPercent / 100) * 20);
  const onTimeDotsCount = Math.round((stats.instaurationOnTimePercent / 100) * 24);

  const topbarSlot =
    mounted && typeof document !== "undefined"
      ? document.getElementById("topbar-actions-slot")
      : null;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 flex flex-col gap-5 select-none">
      {topbarSlot &&
        createPortal(
          <div className="flex items-center gap-2">
            <select
              value={activeYearFolder}
              onChange={(e) => setActiveYearFolder(e.target.value)}
              aria-label="Selecionar exercício"
              className="btn-ceramic h-[32px] px-3 rounded-[9px] text-[12px] font-medium text-[#111215] outline-none cursor-pointer"
            >
              {YEAR_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => fetchSheetData(true)}
              className="btn-ceramic h-[32px] w-[32px] rounded-[9px] inline-flex items-center justify-center cursor-pointer"
              title="Atualizar dados"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#525866] ${isLoading ? "animate-spin" : ""}`}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                addRecord();
                setActiveTab("inicio");
              }}
              className="btn-obsidian h-[32px] px-3.5 rounded-[9px] inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.2px]" />
              <span className="hidden sm:inline">Nova Tomada</span>
            </button>
          </div>,
          topbarSlot
        )}

      {/* Calm Executive Header (Reference 3 Zentra Overview) */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.03em] text-[#111215] leading-tight">
            Visão Geral
          </h1>
          <p className="text-[12.5px] text-[#7C828F] mt-0.5">
            Painel executivo do Setor de Tomada de Contas Especial • CAR
          </p>
        </div>

        {(activeYearFolder !== "all" || activeCommissionFilter) && (
          <button
            type="button"
            onClick={() => {
              setActiveYearFolder("all");
              if (activeCommissionFilter) toggleCommissionFilter(null);
            }}
            className="btn-ceramic h-7 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#525866] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>
              Limpar recorte (
              {[
                activeYearFolder !== "all" ? activeYearFolder : null,
                activeCommissionFilter,
              ]
                .filter(Boolean)
                .join(" · ")}
              )
            </span>
          </button>
        )}
      </div>

      {/* Section 1 (Indicators First): Zentra Asymmetric Bento (Volume por Ano + Relatorias) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Volume por Ano — Soft-3D Diagonal-Hatched Cobalt Columns */}
        <div className="surface-card lg:col-span-7 p-5 flex flex-col justify-between min-h-[285px]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-[14.5px] font-semibold text-[#111215] tracking-[-0.015em]">
                Volume por Ano
              </h2>
              <p className="text-[11.5px] text-[#7C828F] mt-0.5">
                Clique em qualquer coluna para abrir os processos daquele ano
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("inicio")}
              className="btn-ceramic h-7 px-2.5 rounded-full inline-flex items-center gap-1 text-[11px] font-medium text-[#525866] cursor-pointer"
            >
              <span>Ver planilha</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {/* Soft 3D Cobalt Step Columns */}
          <div className="relative flex-1 grid grid-cols-7 gap-2.5 pt-1 items-end min-h-[205px]">
            <svg width="0" height="0" className="absolute">
              <defs>
                <pattern
                  id="zentra-hatch-blue"
                  width="7"
                  height="7"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="7"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeOpacity="0.28"
                  />
                </pattern>
                <pattern
                  id="zentra-hatch-active"
                  width="7"
                  height="7"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="7"
                    stroke="#FFFFFF"
                    strokeWidth="2.1"
                    strokeOpacity="0.34"
                  />
                </pattern>
              </defs>
            </svg>

            {yearColumns.map((col, idx) => {
              const isSelected = activeYearFolder === col.key;
              const isHovered = hoveredBarIdx === idx;
              const highlighted = isSelected || isHovered;

              return (
                <button
                  key={col.key}
                  type="button"
                  onMouseEnter={() => setHoveredBarIdx(idx)}
                  onMouseLeave={() => setHoveredBarIdx(null)}
                  onClick={() => {
                    setActiveYearFolder(col.key);
                    setActiveTab("inicio");
                  }}
                  className="group relative h-full flex flex-col justify-between text-left bg-transparent border-0 p-0 cursor-pointer outline-none"
                >
                  {/* Top Metric Header */}
                  <div className="px-1 pb-2">
                    <span
                      className={`block text-[10.5px] font-medium transition-colors ${
                        highlighted ? "text-[#111215]" : "text-[#8E95A3]"
                      }`}
                    >
                      {col.shortLabel}
                    </span>
                    <span
                      className={`block text-[18px] sm:text-[20px] font-semibold tracking-[-0.03em] tabular-nums leading-tight mt-0.5 transition-colors ${
                        highlighted ? "text-[#111215]" : "text-[#9CA3AF]"
                      }`}
                    >
                      {col.total}
                    </span>
                  </div>

                  {/* Column Track + Soft-3D Sculpted Cobalt Bar */}
                  <div className="relative w-full h-[142px] flex items-end rounded-t-[10px] rounded-b-[6px] px-[2px] pb-[2px] bg-gradient-to-b from-[#F5F8FF] to-[#FAFBFE]">
                    <div
                      className="relative w-full rounded-t-[9px] rounded-b-[5px] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden"
                      style={{
                        height: `${col.heightPct}%`,
                        background: highlighted
                          ? "linear-gradient(180deg, #5AA0FF 0%, #2B6CF6 52%, #1D4ED8 100%)"
                          : "linear-gradient(180deg, #7BB6FF 0%, #4A8BFF 58%, #3470EB 100%)",
                        boxShadow: highlighted
                          ? "inset 0 2px 1px rgba(255,255,255,0.68), inset 2px 0 3px rgba(255,255,255,0.34), inset -2px -2px 5px rgba(15,23,42,0.22), 0 10px 18px -6px rgba(37,99,235,0.42)"
                          : "inset 0 2px 1px rgba(255,255,255,0.62), inset 1.5px 0 2px rgba(255,255,255,0.3), inset -1.5px -2px 4px rgba(29,78,216,0.2), 0 6px 14px -6px rgba(59,130,246,0.32)",
                        transform: highlighted ? "translateY(-2px)" : "translateY(0)",
                      }}
                    >
                      {/* Soft 3D Specular Top Cushion Sheen */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-1 top-[2px] h-[6px] rounded-full bg-white/40 blur-[1.5px]"
                      />

                      {/* Subtle 45° Diagonal Architectural Hatch Overlay */}
                      <svg className="w-full h-full">
                        <rect
                          width="100%"
                          height="100%"
                          fill={
                            highlighted
                              ? "url(#zentra-hatch-active)"
                              : "url(#zentra-hatch-blue)"
                          }
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Floating Callout Tooltip on Hover */}
                  {isHovered && (
                    <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-30 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#111215] shadow-[0_6px_18px_rgba(15,23,42,0.12),0_0_0_1px_rgba(15,23,42,0.06)] whitespace-nowrap">
                      <strong className="font-semibold">{col.total}</strong> proc. ·{" "}
                      <span className="text-emerald-700 font-semibold">{col.finPct}%</span> concl.
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Relatorias e Comissões with Real Team Avatars + 45°-Striped Capsules */}
        <div className="surface-card lg:col-span-5 p-5 flex flex-col justify-between min-h-[285px]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-[14.5px] font-semibold text-[#111215] tracking-[-0.015em]">
                Relatorias e Comissões
              </h2>
              <span className="soft-3d-pill pill-emerald text-[11px]">
                <span className="soft-3d-dot" />
                <span>{stats.finalizadasPercent}% concluído</span>
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-[36px] font-semibold tracking-[-0.035em] text-[#111215] tabular-nums leading-none">
                {stats.total}
              </span>
              <span className="text-[12px] font-medium text-[#7C828F]">
                processos no recorte atual
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            {PEOPLE.map((person) => {
              const count = stats.memberCounts[person.name] || 0;
              const fin = stats.memberFinalizedCounts[person.name] || 0;
              const maxRelator = Math.max(...Object.values(stats.memberCounts), 1);
              const barPct = count > 0 ? Math.max(8, Math.round((count / maxRelator) * 100)) : 0;
              const rate = count > 0 ? Math.round((fin / count) * 100) : 0;
              const isSelected = activeCommissionFilter === person.name;

              return (
                <button
                  key={person.name}
                  type="button"
                  onClick={() => toggleCommissionFilter(person.name)}
                  className={`w-full text-left p-2 -mx-2 rounded-[12px] transition-colors cursor-pointer border-0 bg-transparent outline-none ${
                    isSelected ? "bg-[#F4F5F8] ring-1 ring-black/[0.06]" : "hover:bg-[#F8F9FB]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="flex items-center gap-2.5">
                      <span className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-full bg-white p-[2px] ring-1 ring-black/[0.08] shadow-[0_1px_3px_rgba(15,23,42,0.08)] overflow-hidden flex-shrink-0">
                        <img
                          src={person.avatar}
                          alt={person.shortName}
                          className="h-full w-full object-contain rounded-full"
                        />
                      </span>
                      <span className="font-medium text-[#111215]">{person.shortName}</span>
                      <span className="text-[11px] text-[#8E95A3]">{person.role}</span>
                    </span>
                    <span className="font-semibold text-[#111215] tabular-nums">
                      {count}{" "}
                      <span className="text-[11px] font-normal text-[#7C828F]">({rate}%)</span>
                    </span>
                  </div>

                  <div className="soft-3d-track w-full h-[13px] rounded-full p-[2px]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${person.barClass}`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Bevel & Zentra Trio */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Card A: Bevel Velvet Sage-Emerald Completion Card */}
        <div className="velvet-emerald-card lg:col-span-4 p-5 flex flex-col justify-between min-h-[212px]">
          <div>
            <span className="text-[12px] font-semibold text-white/95 tracking-[-0.01em]">
              Índice de Conclusão do Setor
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-[38px] font-bold tracking-[-0.035em] text-white tabular-nums leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                {stats.finalizadasPercent}%
              </span>
            </div>
            <p className="text-[12px] font-medium text-white/90 mt-1">
              {stats.finalizadas} de {stats.total} tomadas finalizadas
            </p>
          </div>

          <div className="mt-4 rounded-[14px] bg-white/92 px-3 py-2.5 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] flex items-center justify-between gap-1">
            {Array.from({ length: 20 }, (_, i) => {
              const filled = i < activeBarsCount;
              return (
                <span
                  key={i}
                  className={`h-[20px] flex-1 rounded-full transition-colors ${
                    filled ? "bg-[#22C55E]" : "bg-[#E2E8F0]"
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveStatusFolder("finalized");
                setActiveTab("inicio");
              }}
              className="rounded-full bg-white/85 px-3 py-1 text-[11.5px] font-semibold text-[#156839] shadow-2xs border-0 cursor-pointer hover:bg-white transition-colors tabular-nums"
            >
              +{stats.finalizadas} concluídos
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStatusFolder("pending");
                setActiveTab("inicio");
              }}
              className="rounded-full bg-white/85 px-3 py-1 text-[11.5px] font-semibold text-[#B45309] shadow-2xs border-0 cursor-pointer hover:bg-white transition-colors tabular-nums"
            >
              {stats.pendentes} em aberto
            </button>
          </div>
        </div>

        {/* Card B: Bevel Ceramic Radial Tick Gauge & Instauration Wafer Matrix */}
        <div className="surface-card lg:col-span-4 p-5 flex flex-col justify-between min-h-[212px]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[14.5px] font-semibold text-[#111215] tracking-[-0.015em]">
                Tempo e Instauração
              </h2>
              <p className="text-[11.5px] text-[#7C828F] mt-0.5">
                Duração média vs. teto legal (180d)
              </p>
            </div>

            <div className="relative w-[108px] h-[94px] flex-shrink-0 -mt-1">
              <svg viewBox="0 0 128 112" className="w-full h-full overflow-visible">
                {radialTicks.map((t, idx) => (
                  <line
                    key={idx}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke={t.lit ? "#2563EB" : "#E2E5EC"}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                ))}
                <text
                  x="64"
                  y="64"
                  textAnchor="middle"
                  className="fill-[#111215] font-semibold tabular-nums"
                  fontSize="24"
                >
                  {stats.averageDays}
                </text>
                <text
                  x="64"
                  y="80"
                  textAnchor="middle"
                  className="fill-[#7C828F] font-medium"
                  fontSize="10.5"
                >
                  dias médios
                </text>
              </svg>
            </div>
          </div>

          <div className="pt-2 border-t border-[#F1F2F6]">
            <div className="flex items-center justify-between text-[11.5px] mb-2">
              <span className="font-medium text-[#525866]">Instauração até 90 dias</span>
              <span className="font-semibold text-[#111215] tabular-nums">
                {stats.instaurationOnTimePercent}% regular ·{" "}
                <span className="text-rose-600">{stats.instaurationDelayCount} fora</span>
              </span>
            </div>
            <div className="grid grid-cols-12 gap-1.5">
              {Array.from({ length: 24 }, (_, idx) => {
                const ok = idx < onTimeDotsCount;
                return (
                  <span
                    key={idx}
                    className={`h-2.5 w-2.5 rounded-full ${
                      ok ? "bg-emerald-500/85" : "bg-rose-400/85"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Card C: Apple Maps Widget Preview — Mapa da Bahia + Cobertura de Municípios */}
        <a
          href="https://maps.app.goo.gl/iyNf2Mgyu9hFtVDt8"
          target="_blank"
          rel="noopener noreferrer"
          className="surface-card lg:col-span-4 relative overflow-hidden min-h-[212px] flex flex-col justify-between p-4 text-left cursor-pointer group outline-none no-underline bg-[#EAF1F8]"
          title="Abrir Mapa da Bahia no Google Maps"
        >
          {/* Live Embedded Bahia Map Preview (overscaled cleanly to crop Google default chrome) */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <iframe
              src="https://maps.google.com/maps?ll=-12.95,-41.75&q=Bahia,Brasil&t=m&z=5&hl=pt-BR&output=embed"
              title="Preview do Mapa da Bahia"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={-1}
              className="absolute -top-14 -bottom-10 -left-4 w-[calc(100%+32px)] h-[calc(100%+96px)] border-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] saturate-[0.92] contrast-[1.03]"
            />
            {/* Top & bottom subtle frosted readability scrims */}
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/75 via-white/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111215]/72 via-[#111215]/28 to-transparent" />
          </div>

          {/* Top Floating Glass Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#111215] shadow-[0_2px_8px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-black/[0.06]">
              <MapPin className="w-3 h-3 text-[#2563EB] stroke-[2.2px]" />
              <span>Mapa da Bahia</span>
            </span>

            <span className="h-7 w-7 rounded-full bg-white/90 backdrop-blur-md text-[#111215] shadow-[0_2px_8px_rgba(15,23,42,0.12)] ring-1 ring-black/[0.06] flex items-center justify-center group-hover:bg-[#18181B] group-hover:text-white transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Bottom Floating Coverage Readout */}
          <div className="relative z-10 flex items-end justify-between gap-3 pt-10">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[32px] font-semibold tracking-[-0.035em] text-white tabular-nums leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
                  {stats.uniqueMunicipalities}
                </span>
                <span className="text-[12px] font-medium text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                  municípios
                </span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-white/85 truncate max-w-[230px] drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                {stats.topMunicipioCount > 0
                  ? `Maior volume: ${stats.topMunicipio} (${stats.topMunicipioCount})`
                  : "Abrangência territorial do setor"}
              </p>
            </div>

            <span className="rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[10.5px] font-semibold text-[#111215] shadow-xs ring-1 ring-black/[0.06] whitespace-nowrap">
              Abrir mapa
            </span>
          </div>
        </a>
      </section>

      {/* Section 3 (Below Indicators): Compact Snug Soft-3D Module Buttons */}
      <section aria-label="Acesso rápido aos módulos" className="pt-1 pb-2">
        <div className="flex flex-wrap items-stretch gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("inicio")}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[178px] px-3.5 py-3.5 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <Folder3D
              variant="graphite"
              tag={`${stats.total} proc.`}
              avatars={PEOPLE.map((p) => ({
                initials: p.initials,
                img: p.avatar,
                bg: p.badgeBg,
                text: p.badgeText,
              }))}
            />
            <span className="mt-2.5 text-[13px] font-semibold text-[#111215] tracking-[-0.015em]">
              Base de Processos
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("levantamento")}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[178px] px-3.5 py-3.5 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <div className="h-[108px] flex items-center justify-center">
              <ChartTile3D badge={String(levantamentoTotal)} />
            </div>
            <span className="mt-2.5 text-[13px] font-semibold text-[#111215] tracking-[-0.015em]">
              Levantamento Mensal
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("portarias")}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[178px] px-3.5 py-3.5 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <Folder3D variant="cobalt" watermark="180" tag="Prazos TCE" />
            <span className="mt-2.5 text-[13px] font-semibold text-[#111215] tracking-[-0.015em]">
              Portarias e Prazos
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsViagensOpen(true)}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[178px] px-3.5 py-3.5 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <div className="h-[108px] flex items-center justify-center">
              <DispatchTile3D monthLabel="VIAGENS" />
            </div>
            <span className="mt-2.5 text-[13px] font-semibold text-[#111215] tracking-[-0.015em]">
              Relação de Viagens
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
