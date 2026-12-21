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
import { Folder3D, ChartTile3D, DispatchTile3D, BahiaAppleMap } from "@/components/Soft3DAssets";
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

    const IGNORED_MUNICIPIOS = new Set([
      "diversos",
      "varios",
      "varias",
      "geral",
      "estado da bahia",
      "bahia",
      "-",
    ]);

    mergedData.forEach((row) => {
      if (!row || !Array.isArray(row) || row.length < 10) return;
      const municipioRaw = String(row[2] || "").trim();
      if (municipioRaw) {
        const key = municipioRaw
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        if (!IGNORED_MUNICIPIOS.has(key)) {
          const prev = municipioCounts.get(key);
          if (prev) prev.count += 1;
          else municipioCounts.set(key, { label: municipioRaw, count: 1 });
        }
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
        {/* Left: Clean Apple/Zentra Soft-3D Blue Column Chart (zero empty grey boxes) */}
        <div className="surface-card lg:col-span-7 p-4 sm:px-5 flex flex-col justify-between min-h-[248px]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                Volume por Ano
              </h2>
              <p className="text-[11.5px] text-[#8E95A3] mt-0.5">
                Clique em uma coluna para abrir os processos daquele ano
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

            {/* Clean baseline bar plot */}
            <div className="grid grid-cols-7 gap-3 items-end h-[150px] border-b border-[#ECEEF2] pb-[2px] px-1">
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
                    className="group relative h-full flex flex-col justify-end items-center bg-transparent border-0 p-0 cursor-pointer outline-none"
                  >
                    {/* Crisp count resting directly above its bar */}
                    <span
                      className={`mb-1.5 text-[12px] font-semibold tabular-nums transition-colors ${
                        highlighted ? "text-[#111215]" : "text-[#7C828F]"
                      }`}
                    >
                      {col.total}
                    </span>

                    {/* Soft-3D Sculpted Cobalt Bar */}
                    <div
                      className="relative w-full max-w-[54px] rounded-t-[10px] rounded-b-[4px] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden"
                      style={{
                        height: `${Math.max(12, Math.round(col.heightPct * 0.78))}%`,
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
                      <svg className="w-full h-full">
                        <rect width="100%" height="100%" fill="url(#zentra-hatch-blue)" />
                      </svg>
                    </div>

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

            {/* Clean Year Axis Labels */}
            <div className="grid grid-cols-7 gap-3 pt-2 px-1">
              {yearColumns.map((col, idx) => {
                const active = activeYearFolder === col.key || hoveredBarIdx === idx;
                return (
                  <span
                    key={col.key}
                    className={`text-center text-[11px] font-medium tabular-nums transition-colors ${
                      active ? "text-[#111215] font-semibold" : "text-[#8E95A3]"
                    }`}
                  >
                    {col.shortLabel}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Relatorias e Comissões */}
        <div className="surface-card lg:col-span-5 p-4 sm:px-5 flex flex-col justify-between min-h-[248px]">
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
                      <span className="text-[11px] text-[#8E95A3]">{person.role}</span>
                    </span>
                    <span className="font-semibold text-[#111215] tabular-nums">
                      {count}{" "}
                      <span className="text-[11px] font-normal text-[#7C828F]">({rate}%)</span>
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

      {/* Row 2: Bevel Velvet Completion + Balanced Ceramic Radial Gauge + Apple Maps Bahia */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Card A: Bevel Velvet Sage-Emerald Completion Card */}
        <div className="velvet-emerald-card lg:col-span-4 p-4 sm:px-5 flex flex-col justify-between min-h-[192px]">
          <div>
            <span className="text-[12px] font-semibold text-white/95 tracking-[-0.01em]">
              Índice de Conclusão do Setor
            </span>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-[36px] font-bold tracking-[-0.035em] text-white tabular-nums leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                {stats.finalizadasPercent}%
              </span>
              <span className="text-[11.5px] font-medium text-white/90">
                {stats.finalizadas} de {stats.total}
              </span>
            </div>
          </div>

          <div className="my-2.5 rounded-[13px] bg-white/92 px-2.5 py-2 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] flex items-center justify-between gap-1">
            {Array.from({ length: 20 }, (_, i) => {
              const filled = i < activeBarsCount;
              return (
                <span
                  key={i}
                  className={`h-[18px] flex-1 rounded-full transition-colors ${
                    filled ? "bg-[#22C55E]" : "bg-[#E2E8F0]"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveStatusFolder("finalized");
                setActiveTab("inicio");
              }}
              className="rounded-full bg-white/88 px-3 py-1 text-[11px] font-semibold text-[#156839] shadow-2xs border-0 cursor-pointer hover:bg-white transition-colors tabular-nums"
            >
              +{stats.finalizadas} concluídos
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStatusFolder("pending");
                setActiveTab("inicio");
              }}
              className="rounded-full bg-white/88 px-3 py-1 text-[11px] font-semibold text-[#B45309] shadow-2xs border-0 cursor-pointer hover:bg-white transition-colors tabular-nums"
            >
              {stats.pendentes} em aberto
            </button>
          </div>
        </div>

        {/* Card B: Balanced Apple Health / Bevel Tempo e Instauração */}
        <div className="surface-card lg:col-span-4 p-4 sm:px-5 flex flex-col justify-between min-h-[192px]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                Tempo e Instauração
              </h2>
              <p className="text-[11px] text-[#8E95A3] mt-0.5">
                Média de conclusão vs. limite legal (180d)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 my-1">
            {/* Prominent Bevel Radial Tick Gauge */}
            <div className="relative w-[104px] h-[92px] flex-shrink-0">
              <svg viewBox="0 0 128 112" className="w-full h-full overflow-visible">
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

            {/* Clean Right-Hand Compliance Stack */}
            <div className="flex-1 min-w-0 flex flex-col gap-2.5">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-medium text-[#525866]">Instauração ≤ 90d</span>
                  <span className="font-semibold text-[#111215] tabular-nums">
                    {stats.instaurationOnTimePercent}%
                  </span>
                </div>
                <div className="soft-3d-track w-full h-[10px] rounded-full p-[1.5px]">
                  <div
                    className="h-full rounded-full striped-bar-emerald transition-all duration-500"
                    style={{ width: `${Math.max(8, stats.instaurationOnTimePercent)}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#F1F2F6] text-[11px]">
                <span className="text-[#7C828F]">Acima de 90 dias</span>
                <span className="soft-3d-pill pill-crimson text-[10.5px] py-0.5 px-2 tabular-nums">
                  <span className="soft-3d-dot" />
                  <span>{stats.instaurationDelayCount} fora</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card C: Authentic Apple Maps Style Bahia Territory Card (Vector Cartography) */}
        <a
          href="https://maps.app.goo.gl/iyNf2Mgyu9hFtVDt8"
          target="_blank"
          rel="noopener noreferrer"
          className="surface-card lg:col-span-4 relative overflow-hidden min-h-[192px] flex flex-col justify-between p-4 text-left cursor-pointer group outline-none no-underline"
          title="Abrir Mapa da Bahia no Google Maps"
        >
          {/* Apple Maps Light Vector Cartography Layer */}
          <div className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]">
            <BahiaAppleMap />
          </div>

          {/* Subtle Left Readability Mist so text stays razor-crisp on left while Bahia shines on right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-white/95 via-white/82 to-transparent"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#111215] shadow-[0_2px_6px_rgba(15,23,42,0.08),inset_0_1px_0_#fff] ring-1 ring-black/[0.06]">
              <MapPin className="w-3 h-3 text-[#2563EB] stroke-[2.2px]" />
              <span>Bahia</span>
            </span>

            <span className="h-7 w-7 rounded-full bg-white/92 text-[#111215] shadow-[0_2px_6px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.06] flex items-center justify-center group-hover:bg-[#18181B] group-hover:text-white transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Bottom Clean Typography */}
          <div className="relative z-10 mt-auto pt-6">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[32px] font-semibold tracking-[-0.035em] text-[#111215] tabular-nums leading-none">
                {stats.uniqueMunicipalities}
              </span>
              <span className="text-[12px] font-medium text-[#525866]">municípios</span>
            </div>
            <p className="mt-1 text-[11px] font-medium text-[#646A77] truncate max-w-[190px]">
              {stats.topMunicipioCount > 0
                ? `Destaque: ${stats.topMunicipio} (${stats.topMunicipioCount})`
                : "Abrangência no estado"}
            </p>
          </div>
        </a>
      </section>

      {/* Row 3: Compact Snug Soft-3D Module Dock (macOS Finder-style section) */}
      <section aria-label="Acesso rápido aos módulos" className="pb-1">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[12px] font-semibold tracking-[-0.01em] text-[#7C828F]">
            Acesso rápido
          </h2>
        </div>
        <div className="flex flex-wrap items-stretch gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("inicio")}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[168px] px-3 py-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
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
            <span className="mt-2 text-[12.5px] font-semibold text-[#111215] tracking-[-0.015em]">
              Base de Processos
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("levantamento")}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[168px] px-3 py-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <div className="h-[88px] flex items-center justify-center">
              <ChartTile3D compact badge={String(levantamentoTotal)} />
            </div>
            <span className="mt-2 text-[12.5px] font-semibold text-[#111215] tracking-[-0.015em]">
              Levantamento Mensal
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("portarias")}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[168px] px-3 py-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <Folder3D variant="cobalt" compact watermark="180" tag="Prazos" />
            <span className="mt-2 text-[12.5px] font-semibold text-[#111215] tracking-[-0.015em]">
              Portarias e Prazos
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsViagensOpen(true)}
            className="matte-pedestal w-[calc(50%-6px)] sm:w-[168px] px-3 py-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none"
          >
            <div className="h-[88px] flex items-center justify-center">
              <DispatchTile3D compact monthLabel="VIAGENS" />
            </div>
            <span className="mt-2 text-[12.5px] font-semibold text-[#111215] tracking-[-0.015em]">
              Relação de Viagens
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
