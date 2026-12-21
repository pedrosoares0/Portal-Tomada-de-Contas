"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/context/AppContext";
import {
  ArrowUpRight,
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
        memberCounts: { "João Rios": 0, Iraildes: 0, Pedro: 0 } as Record<string, number>,
        memberFinalizedCounts: { "João Rios": 0, Iraildes: 0, Pedro: 0 } as Record<string, number>,
        assignedCount: 0,
      };
    }

    let finalizadasCount = 0;
    let finalizadasOnTimeCount = 0;
    let totalDaysToFinalize = 0;
    let finalizedWithDaysCount = 0;

    mergedData.forEach((row) => {
      if (!row || !Array.isArray(row) || row.length < 10) return;
      const andamento = String(row[9] || "Pendente").trim().toLowerCase();
      const dataTomada = parseDate(String(row[7] || ""));
      const observacao = String(row[11] || "");
      const isFinalized = andamento.includes("finalizado") || andamento.includes("concluido");

      if (isFinalized) finalizadasCount++;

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

    return {
      total,
      finalizadas: finalizadasCount,
      pendentes,
      finalizadasPercent,
      finalizadasOnTime: finalizadasOnTimeCount,
      averageDays,
      memberCounts: memberMap,
      memberFinalizedCounts: memberFinMap,
      assignedCount,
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

  // Bevel 30-tick compact radial dial geometry for Average Days vs 180d legal limit
  const radialTicks = useMemo(() => {
    const count = 30;
    const ratio = Math.min(1, Math.max(0, stats.averageDays / 180));
    return Array.from({ length: count + 1 }, (_, i) => {
      const f = i / count;
      const deg = -200 + f * 220;
      const rad = (deg * Math.PI) / 180;
      const rOut = 44;
      const rIn = i % 6 === 0 ? 34.5 : 37.5;
      const lit = stats.averageDays > 0 && f <= ratio;
      return {
        x1: 60 + rOut * Math.cos(rad),
        y1: 56 + rOut * Math.sin(rad),
        x2: 60 + rIn * Math.cos(rad),
        y2: 56 + rIn * Math.sin(rad),
        lit,
      };
    });
  }, [stats.averageDays]);

  const topbarSlot =
    mounted && typeof document !== "undefined"
      ? document.getElementById("topbar-actions-slot")
      : null;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 flex flex-col gap-3.5 select-none">
      {topbarSlot &&
        createPortal(
          <div className="flex items-center gap-2">
            <select
              value={activeYearFolder}
              onChange={(e) => setActiveYearFolder(e.target.value)}
              aria-label="Selecionar ano"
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

      {/* Compact Apple-style Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-[21px] font-semibold tracking-[-0.03em] text-[#111215] leading-tight">
            Visão Geral
          </h1>
          <span className="hidden sm:inline text-[12px] text-[#8E95A3]">
            Setor de Tomada de Contas Especial • CAR
          </span>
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

      {/* Row 1: Volume por Ano + Relatorias e Comissões */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Left: Clean Apple/Zentra Soft-3D Wide Blue Column Chart */}
        <div className="surface-card lg:col-span-7 p-4 sm:px-5 flex flex-col justify-between min-h-[280px]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                Volume por Ano
              </h2>
              <p className="text-[11.5px] text-[#8E95A3] mt-0.5">
                Clique em uma coluna para filtrar os indicadores por ano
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

          <div className="relative flex-1 flex flex-col justify-end">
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
                    strokeWidth="1.6"
                    strokeOpacity="0.24"
                  />
                </pattern>
              </defs>
            </svg>

            {/* Wide almost-touching bars with bold, high-contrast year labels underneath */}
            <div className="grid grid-cols-7 gap-1.5">
              {yearColumns.map((col, idx) => {
                const isSelected = activeYearFolder === col.key;
                const isHovered = hoveredBarIdx === idx;
                const highlighted = isSelected || isHovered;
                const dimmed = activeYearFolder !== "all" && !highlighted;
                const barHeightPx = Math.max(18, Math.round((col.heightPct / 100) * 144));

                return (
                  <button
                    key={col.key}
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHoveredBarIdx(idx)}
                    onMouseLeave={() => setHoveredBarIdx(null)}
                    onClick={() => {
                      setActiveYearFolder(isSelected ? "all" : col.key);
                    }}
                    className={`group relative flex flex-col items-center bg-transparent border-0 p-0 cursor-pointer outline-none transition-opacity duration-200 ${
                      dimmed ? "opacity-45 hover:opacity-85" : "opacity-100"
                    }`}
                  >
                    {/* Fixed bar lane so bars never overflow onto axis labels */}
                    <div className="w-full h-[170px] flex flex-col justify-end items-center border-b border-[#E5E7EE] pb-[2px]">
                      <span
                        className={`mb-1.5 text-[12.5px] font-bold tabular-nums leading-none transition-colors ${
                          highlighted ? "text-[#111215]" : "text-[#525866]"
                        }`}
                      >
                        {col.total}
                      </span>

                      <div
                        className="relative w-full rounded-t-[10px] rounded-b-[4px] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden"
                        style={{
                          height: `${barHeightPx}px`,
                          background: highlighted
                            ? "linear-gradient(180deg, #5AA0FF 0%, #2B6CF6 52%, #1D4ED8 100%)"
                            : "linear-gradient(180deg, #7AB5FF 0%, #4688FA 56%, #2F6DE6 100%)",
                          boxShadow: highlighted
                            ? "inset 0 2px 1px rgba(255,255,255,0.68), inset 1.5px 0 2px rgba(255,255,255,0.34), inset -1.5px -2px 4px rgba(15,23,42,0.22), 0 8px 16px -6px rgba(37,99,235,0.42)"
                            : "inset 0 2px 1px rgba(255,255,255,0.62), inset 1.5px 0 2px rgba(255,255,255,0.28), inset -1.5px -2px 4px rgba(29,78,216,0.18), 0 5px 12px -6px rgba(59,130,246,0.3)",
                          transform: highlighted ? "translateY(-2px)" : "translateY(0)",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-1 top-[2px] h-[5px] rounded-full bg-white/40 blur-[1.5px]"
                        />
                        <svg className="absolute inset-0 w-full h-full">
                          <rect width="100%" height="100%" fill="url(#zentra-hatch-blue)" />
                        </svg>
                      </div>
                    </div>

                    {/* Bold High-Contrast Year Axis Label */}
                    <span
                      className={`mt-2 text-[12.5px] font-bold tabular-nums leading-none tracking-[-0.015em] transition-colors ${
                        highlighted ? "text-[#1D4ED8]" : "text-[#1D1D1F]"
                      }`}
                    >
                      {col.shortLabel}
                    </span>

                    {isHovered && (
                      <div className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full z-30 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#111215] shadow-[0_6px_18px_rgba(15,23,42,0.12),0_0_0_1px_rgba(15,23,42,0.06)] whitespace-nowrap">
                        <strong className="font-semibold">{col.total}</strong> proc. ·{" "}
                        <span className="text-emerald-700 font-semibold">{col.finPct}%</span> concl.
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Relatorias e Comissões */}
        <div className="surface-card lg:col-span-5 p-4 sm:px-5 flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                Relatorias e Comissões
              </h2>
              <span className="soft-3d-pill pill-emerald text-[11px]">
                <span className="soft-3d-dot" />
                <span>{stats.finalizadasPercent}% concluído</span>
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-[32px] font-semibold tracking-[-0.035em] text-[#111215] tabular-nums leading-none">
                {stats.total}
              </span>
              <span className="text-[12px] font-medium text-[#7C828F]">
                processos no recorte atual
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 mt-3">
            {PEOPLE.map((person) => {
              const count = stats.memberCounts[person.name] || 0;
              const maxRelator = Math.max(...Object.values(stats.memberCounts), 1);
              const barPct = count > 0 ? Math.max(8, Math.round((count / maxRelator) * 100)) : 0;
              const isSelected = activeCommissionFilter === person.name;

              return (
                <button
                  key={person.name}
                  type="button"
                  onClick={() => toggleCommissionFilter(person.name)}
                  className={`w-full text-left px-2 py-1.5 -mx-2 rounded-[12px] transition-colors cursor-pointer border-0 bg-transparent outline-none ${
                    isSelected ? "bg-[#F4F5F8] ring-1 ring-black/[0.06]" : "hover:bg-[#F8F9FB]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="flex items-center gap-2">
                      <span className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white p-[1.5px] ring-1 ring-black/[0.08] shadow-[0_1px_3px_rgba(15,23,42,0.08)] overflow-hidden flex-shrink-0">
                        <img
                          src={person.avatar}
                          alt={person.shortName}
                          className="h-full w-full object-contain rounded-full"
                        />
                      </span>
                      <span className="font-medium text-[#111215]">{person.shortName}</span>
                    </span>
                    <span className="font-semibold text-[#111215] tabular-nums">
                      {count}
                    </span>
                  </div>

                  <div className="soft-3d-track w-full h-[12px] rounded-full p-[2px]">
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

      {/* Row 2: Single Unified Horizontal Strip — 2 Compact KPIs + 4 Soft-3D Module Buttons (Equal Size & Height) */}
      <section
        aria-label="Indicadores e acesso rápido"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-stretch pb-1"
      >
        {/* Tile 1: Compact Velvet Sage-Emerald Conclusion Card */}
        <div className="velvet-emerald-card p-3.5 flex flex-col justify-between min-h-[150px]">
          <span className="text-[11.5px] font-semibold text-white/95 tracking-[-0.01em] leading-tight">
            Índice de Conclusão
          </span>

          <div className="my-1">
            <span className="block text-[30px] font-bold tracking-[-0.035em] text-white tabular-nums leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
              {stats.finalizadasPercent}%
            </span>
            <span className="mt-1 block text-[11px] font-medium text-white/90 tabular-nums">
              {stats.total} no total
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setActiveStatusFolder("finalized");
                setActiveTab("inicio");
              }}
              className="flex-1 rounded-full bg-white/92 px-2 py-1 text-[10px] font-semibold text-[#156839] shadow-[0_2px_6px_rgba(15,23,42,0.08)] border-0 cursor-pointer hover:bg-white transition-colors tabular-nums whitespace-nowrap text-center"
              title="Ver processos concluídos"
            >
              {stats.finalizadas} concl.
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStatusFolder("pending");
                setActiveTab("inicio");
              }}
              className="flex-1 rounded-full bg-white/92 px-2 py-1 text-[10px] font-semibold text-[#B45309] shadow-[0_2px_6px_rgba(15,23,42,0.08)] border-0 cursor-pointer hover:bg-white transition-colors tabular-nums whitespace-nowrap text-center"
              title="Ver processos em aberto"
            >
              {stats.pendentes} abertos
            </button>
          </div>
        </div>

        {/* Tile 2: Compact Bevel Média para Conclusão Card */}
        <div className="surface-card p-3.5 flex flex-col items-center justify-between text-center min-h-[150px]">
          <h2 className="text-[11.5px] font-semibold text-[#111215] tracking-[-0.01em] leading-tight">
            Média p/ Conclusão
          </h2>

          <div className="relative w-[112px] h-[72px] flex-shrink-0">
            <svg viewBox="0 0 120 76" className="w-full h-full overflow-visible">
              {radialTicks.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.lit ? "#2563EB" : "#E4E7EE"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              <text
                x="60"
                y="54"
                textAnchor="middle"
                className="fill-[#111215] font-bold tabular-nums"
                fontSize="26"
              >
                {stats.averageDays}
              </text>
              <text
                x="60"
                y="68"
                textAnchor="middle"
                className="fill-[#7C828F] font-semibold"
                fontSize="9.5"
              >
                dias
              </text>
            </svg>
          </div>

          <span className="text-[10.5px] font-medium text-[#7C828F] tabular-nums">
            Teto legal: 180d
          </span>
        </div>

        {/* Tile 3: Base de Processos */}
        <button
          type="button"
          onClick={() => setActiveTab("inicio")}
          className="matte-pedestal p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[150px]"
        >
          <Folder3D
            variant="graphite"
            compact
            tag={`${stats.total} proc.`}
            avatars={PEOPLE.map((p) => ({
              initials: p.initials,
              img: p.avatar,
              bg: p.badgeBg,
              text: p.badgeText,
            }))}
          />
          <span className="mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Base de Processos
          </span>
        </button>

        {/* Tile 4: Levantamento Mensal */}
        <button
          type="button"
          onClick={() => setActiveTab("levantamento")}
          className="matte-pedestal p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[150px]"
        >
          <div className="h-[88px] flex items-center justify-center">
            <ChartTile3D compact badge={String(levantamentoTotal)} />
          </div>
          <span className="mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Levantamento Mensal
          </span>
        </button>

        {/* Tile 5: Portarias e Prazos */}
        <button
          type="button"
          onClick={() => setActiveTab("portarias")}
          className="matte-pedestal p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[150px]"
        >
          <Folder3D variant="cobalt" compact watermark="180" tag="Prazos" />
          <span className="mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Portarias e Prazos
          </span>
        </button>

        {/* Tile 6: Relação de Viagens */}
        <button
          type="button"
          onClick={() => setIsViagensOpen(true)}
          className="matte-pedestal p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[150px]"
        >
          <div className="h-[88px] flex items-center justify-center">
            <DispatchTile3D compact monthLabel="VIAGENS" />
          </div>
          <span className="mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Relação de Viagens
          </span>
        </button>
      </section>
    </div>
  );
}
