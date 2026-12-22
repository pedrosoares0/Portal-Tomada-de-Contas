"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/context/AppContext";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Plus,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import {
  parseDate,
  parseFinalizationDate,
  PEOPLE,
  getCellDisplayValue,
  getCommissionAvatars,
} from "@/lib/utils";
import { Folder3D, ChartTile3D, DispatchTile3D } from "@/components/Soft3DAssets";
import {
  formatarTermo,
  obterConveniosAtualizados,
} from "@/components/levantamento/data/convenios";
import { obterAssociacoesAtualizadas } from "@/components/levantamento/data/associacoes";

function DashboardViewInner({ isActive = true }: { isActive?: boolean }) {
  const {
    sheetData,
    mergedData,
    localEdits,
    searchQuery,
    setSearchQuery,
    activeCommissionFilter,
    toggleCommissionFilter,
    activeFilters,
    activeYearFolder,
    setActiveYearFolder,
    setActiveStatusFolder,
    setActiveTab,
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

  // Live Levantamento Mensal data: Prefeituras & Consórcios alerts + total count for 3D chart button
  const prefeiturasAlertas = useMemo(() => {
    const lista = obterConveniosAtualizados(currentDate);
    const prefeituras = lista.filter((c) => c.tipo === "Prefeitura").length;
    const consorcios = lista.filter((c) => c.tipo === "Consórcio").length;
    const mais90 = lista.filter((c) => c.faixaPrazo === "vermelho").length;
    const de30a89 = lista.filter(
      (c) => c.faixaPrazo === "laranja" || c.faixaPrazo === "amarelo"
    ).length;
    const menos30 = lista.filter((c) => c.faixaPrazo === "verde").length;
    const top3Atrasos = [...lista].sort((a, b) => b.prazo - a.prazo).slice(0, 3);
    const total = lista.length;
    return {
      total,
      prefeituras,
      consorcios,
      mais90,
      de30a89,
      menos30,
      pctMais90: total > 0 ? Math.round((mais90 / total) * 100) : 0,
      pct30a89: total > 0 ? Math.round((de30a89 / total) * 100) : 0,
      pctMenos30: total > 0 ? Math.round((menos30 / total) * 100) : 0,
      top3Atrasos,
    };
  }, [currentDate]);

  const levantamentoTotal = useMemo(() => {
    const assocs = obterAssociacoesAtualizadas(currentDate);
    return prefeiturasAlertas.total + assocs.length;
  }, [currentDate, prefeiturasAlertas.total]);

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

  // Radar de Pendentes (somente 2026 e próximos anos) usando a mesma lógica de prazo de 180d de Portarias
  const pendingRadar2026Plus = useMemo(() => {
    const today = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate()
    );
    const items: {
      id: string;
      convenio: string;
      municipio: string;
      entidade: string;
      ano: string;
      elapsed: number | null;
      remaining: number | null;
      avatars: ReturnType<typeof getCommissionAvatars>;
    }[] = [];

    coreFilteredData.forEach((row) => {
      if (!row || !Array.isArray(row) || row.length < 10) return;
      const anoStr = String(row[8] || "").trim();
      const anoNum = parseInt(anoStr, 10);
      if (isNaN(anoNum) || anoNum < 2026) return;

      const andamento = String(row[9] || "Pendente").trim().toLowerCase();
      const isFinalized = andamento.includes("finalizado") || andamento.includes("concluido");
      if (isFinalized) return;

      const dataTomada = parseDate(String(row[7] || ""));
      let elapsed: number | null = null;
      let remaining: number | null = null;
      if (dataTomada) {
        const dt = new Date(
          dataTomada.getFullYear(),
          dataTomada.getMonth(),
          dataTomada.getDate()
        );
        elapsed = Math.floor((today.getTime() - dt.getTime()) / (1000 * 60 * 60 * 24));
        remaining = 180 - elapsed;
      }

      items.push({
        id: String(row[0] || `${anoStr}-${items.length}`),
        convenio: String(row[0] || "—").trim(),
        municipio: String(row[2] || "—").trim(),
        entidade: String(row[3] || "—").trim(),
        ano: anoStr,
        elapsed,
        remaining,
        avatars: getCommissionAvatars(String(row[12] || row[11] || "")),
      });
    });

    // Mais urgentes primeiro (menor tempo restante; sem data por último)
    items.sort((a, b) => {
      if (a.remaining === null && b.remaining === null) return 0;
      if (a.remaining === null) return 1;
      if (b.remaining === null) return -1;
      return a.remaining - b.remaining;
    });
    return items;
  }, [coreFilteredData, currentDate]);

  // Dynamic Soft-3D bar theme synchronized with the selected Relator
  const barTheme = useMemo(() => {
    const filter = (activeCommissionFilter || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    if (filter.includes("pedro")) {
      return {
        bg: "linear-gradient(180deg, #525866 0%, #23262E 52%, #111216 100%)",
        bgHover: "linear-gradient(180deg, #3F4450 0%, #181A20 50%, #090A0D 100%)",
        shadow:
          "inset 0 2px 1px rgba(255,255,255,0.34), inset 1.5px 0 2px rgba(255,255,255,0.16), inset -1.5px -2px 4px rgba(0,0,0,0.45), 0 6px 14px -6px rgba(9,10,13,0.42)",
        shadowHover:
          "inset 0 2px 1px rgba(255,255,255,0.42), inset 1.5px 0 2px rgba(255,255,255,0.22), inset -1.5px -2px 4px rgba(0,0,0,0.55), 0 8px 18px -6px rgba(9,10,13,0.52)",
        labelActiveClass: "text-[#111215]",
        hatchOpacity: 0.16,
      };
    }

    if (filter.includes("joao")) {
      return {
        bg: "linear-gradient(180deg, #6EE798 0%, #22C55E 56%, #16A34A 100%)",
        bgHover: "linear-gradient(180deg, #4ADE80 0%, #16A34A 52%, #15803D 100%)",
        shadow:
          "inset 0 2px 1px rgba(255,255,255,0.62), inset 1.5px 0 2px rgba(255,255,255,0.28), inset -1.5px -2px 4px rgba(21,128,61,0.2), 0 5px 12px -6px rgba(22,163,74,0.34)",
        shadowHover:
          "inset 0 2px 1px rgba(255,255,255,0.68), inset 1.5px 0 2px rgba(255,255,255,0.34), inset -1.5px -2px 4px rgba(21,128,61,0.25), 0 8px 16px -6px rgba(22,163,74,0.45)",
        labelActiveClass: "text-[#15803D]",
        hatchOpacity: 0.24,
      };
    }

    if (filter.includes("irail")) {
      return {
        bg: "linear-gradient(180deg, #F9A8D4 0%, #EC4899 56%, #DB2777 100%)",
        bgHover: "linear-gradient(180deg, #F472B6 0%, #DB2777 52%, #BE185D 100%)",
        shadow:
          "inset 0 2px 1px rgba(255,255,255,0.62), inset 1.5px 0 2px rgba(255,255,255,0.28), inset -1.5px -2px 4px rgba(157,23,77,0.2), 0 5px 12px -6px rgba(219,39,119,0.34)",
        shadowHover:
          "inset 0 2px 1px rgba(255,255,255,0.68), inset 1.5px 0 2px rgba(255,255,255,0.34), inset -1.5px -2px 4px rgba(157,23,77,0.26), 0 8px 16px -6px rgba(219,39,119,0.44)",
        labelActiveClass: "text-[#BE185D]",
        hatchOpacity: 0.24,
      };
    }

    return {
      bg: "linear-gradient(180deg, #7AB5FF 0%, #4688FA 56%, #2F6DE6 100%)",
      bgHover: "linear-gradient(180deg, #5AA0FF 0%, #2B6CF6 52%, #1D4ED8 100%)",
      shadow:
        "inset 0 2px 1px rgba(255,255,255,0.62), inset 1.5px 0 2px rgba(255,255,255,0.28), inset -1.5px -2px 4px rgba(29,78,216,0.18), 0 5px 12px -6px rgba(59,130,246,0.3)",
      shadowHover:
        "inset 0 2px 1px rgba(255,255,255,0.68), inset 1.5px 0 2px rgba(255,255,255,0.34), inset -1.5px -2px 4px rgba(15,23,42,0.22), 0 8px 16px -6px rgba(37,99,235,0.42)",
      labelActiveClass: "text-[#1D4ED8]",
      hatchOpacity: 0.24,
    };
  }, [activeCommissionFilter]);

  // Bevel 26-tick compact radial dial geometry for Average Days vs 180d legal limit
  const radialTicks = useMemo(() => {
    const count = 26;
    const ratio = Math.min(1, Math.max(0, stats.averageDays / 180));
    return Array.from({ length: count + 1 }, (_, i) => {
      const f = i / count;
      const deg = -200 + f * 220;
      const rad = (deg * Math.PI) / 180;
      const rOut = 42;
      const rIn = i % 5 === 0 ? 33 : 36;
      const lit = stats.averageDays > 0 && f <= ratio;
      return {
        x1: 60 + rOut * Math.cos(rad),
        y1: 54 + rOut * Math.sin(rad),
        x2: 60 + rIn * Math.cos(rad),
        y2: 54 + rIn * Math.sin(rad),
        lit,
      };
    });
  }, [stats.averageDays]);

  const topbarSlot =
    mounted && typeof document !== "undefined"
      ? document.getElementById("topbar-actions-slot")
      : null;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-0 md:pr-1 flex flex-col gap-3 md:gap-3.5 pb-5 md:pb-1 select-none">
      {isActive && topbarSlot &&
        createPortal(
          <div className="flex items-center gap-1.5 sm:gap-2">
            {(activeYearFolder !== "all" || activeCommissionFilter) && (
              <button
                type="button"
                onClick={() => {
                  setActiveYearFolder("all");
                  if (activeCommissionFilter) toggleCommissionFilter(null);
                }}
                className="soft-3d-pill pill-slate py-1 px-2 sm:px-2.5 text-[10.5px] sm:text-[11px] max-w-[140px] sm:max-w-none cursor-pointer active:scale-[0.97] transition-transform"
              >
                <RotateCcw className="w-3 h-3 shrink-0" />
                <span className="truncate">
                  Limpar (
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

      {/* Row 1: Volume por Ano + Comissões (2nd on mobile, 1st on desktop) */}
      <section className="order-2 lg:order-1 grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-3.5">
        {/* Left: Clean Apple/Zentra Soft-3D Wide Column Chart */}
        <div className="surface-card lg:col-span-7 p-3.5 sm:p-4 sm:px-5 flex flex-col justify-between min-h-[224px] sm:min-h-[252px]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="min-w-0">
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                Volume por Ano
              </h2>
              <p className="text-[11px] sm:text-[11.5px] text-[#8E95A3] mt-0.5 truncate">
                <span className="sm:hidden">Toque em um ano para filtrar</span>
                <span className="hidden sm:inline">
                  Clique em uma coluna para filtrar os indicadores por ano
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("inicio", { preserveFilters: true })}
              className="soft-3d-pill pill-slate text-[10.5px] sm:text-[11px] py-1 px-2.5 shrink-0 cursor-pointer hover:brightness-[0.98] active:scale-[0.97] transition-transform"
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
                    strokeOpacity={barTheme.hatchOpacity}
                  />
                </pattern>
              </defs>
            </svg>

            {/* Wide almost-touching bars with bold, high-contrast year labels underneath */}
            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {yearColumns.map((col, idx) => {
                const isSelected = activeYearFolder === col.key;
                const isHovered = hoveredBarIdx === idx;
                const highlighted = isSelected || isHovered;
                const dimmed = activeYearFolder !== "all" && !highlighted;
                const isZero = col.total === 0;
                const barHeightPx = isZero ? 5 : Math.max(16, Math.round((col.heightPct / 100) * 124));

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
                    <div className="w-full h-[132px] sm:h-[148px] flex flex-col justify-end items-center border-b border-[#E5E7EE] pb-[2px]">
                      <span
                        className={`mb-1 sm:mb-1.5 text-[11px] sm:text-[12.5px] font-bold tabular-nums leading-none transition-colors ${
                          isZero
                            ? "text-[#A6ACB8]"
                            : highlighted
                              ? "text-[#111215]"
                              : "text-[#525866]"
                        }`}
                      >
                        {col.total}
                      </span>

                      <div
                        className="relative w-full rounded-t-[8px] sm:rounded-t-[10px] rounded-b-[3px] sm:rounded-b-[4px] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden"
                        style={
                          isZero
                            ? {
                                height: "5px",
                                background: "#E9ECF2",
                              }
                            : {
                                height: `${barHeightPx}px`,
                                background: highlighted ? barTheme.bgHover : barTheme.bg,
                                boxShadow: highlighted ? barTheme.shadowHover : barTheme.shadow,
                                transform: highlighted ? "translateY(-2px)" : "translateY(0)",
                              }
                        }
                      >
                        {!isZero && (
                          <>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-1 top-[2px] h-[5px] rounded-full"
                              style={{
                                background:
                                  "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 100%)",
                              }}
                            />
                            <svg className="absolute inset-0 w-full h-full">
                              <rect width="100%" height="100%" fill="url(#zentra-hatch-blue)" />
                            </svg>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Bold High-Contrast Year Axis Label */}
                    <span
                      className={`mt-1.5 sm:mt-2 text-[10px] sm:text-[12.5px] font-bold tabular-nums leading-none tracking-[-0.02em] sm:tracking-[-0.015em] whitespace-nowrap transition-colors ${
                        highlighted ? barTheme.labelActiveClass : "text-[#1D1D1F]"
                      }`}
                    >
                      {col.shortLabel}
                    </span>

                    {isHovered && (
                      <div className="hidden sm:block pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full z-30 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#111215] shadow-[0_6px_18px_rgba(15,23,42,0.12),0_0_0_1px_rgba(15,23,42,0.06)] whitespace-nowrap">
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

        {/* Right: Comissões */}
        <div className="surface-card lg:col-span-5 p-3.5 sm:p-4 sm:px-5 flex flex-col justify-between min-h-[230px] sm:min-h-[252px]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                Comissões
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
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-2.5">
                      <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white p-[1.5px] ring-1 ring-black/[0.08] shadow-[0_2px_5px_rgba(15,23,42,0.1)] overflow-hidden flex-shrink-0">
                        <img
                          src={person.avatar}
                          alt={person.shortName}
                          className="h-full w-full object-contain rounded-full"
                        />
                      </span>
                      <span className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em]">
                        {person.shortName}
                      </span>
                    </span>
                    <span className="text-[14px] font-bold text-[#111215] tabular-nums">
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

      {/* Row 2: Hero KPIs + Quick Module Grid (1st on mobile for instant thumb access, 2nd on desktop) */}
      <section
        aria-label="Indicadores e acesso rápido"
        className="order-1 lg:order-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 items-stretch"
      >
        {/* Tile 1: Soft-3D Emerald Pillow — Índice de Conclusão */}
        <div
          style={{
            background: "linear-gradient(180deg, #42CF6B 0%, #1A993F 100%)",
            boxShadow:
              "0 0 24px 3px rgba(26, 153, 63, 0.22), 0 10px 22px -10px rgba(26, 153, 63, 0.28)",
          }}
          className="soft-pillow-card rounded-[20px]! font-nunito min-h-[146px] sm:min-h-[150px] text-white select-none"
        >
          <div aria-hidden className="soft-pillow-glow" />
          <div className="relative z-10 flex h-full flex-col justify-between p-3 sm:p-3.5">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="icon-3d-badge flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#18913B]" strokeWidth={2.6} />
              </span>
              <span className="text-[10px] sm:text-[10.5px] font-extrabold tracking-[0.04em] uppercase text-white/95 [text-shadow:0_1px_1px_rgba(0,0,0,0.12)] truncate">
                Conclusão
              </span>
            </div>

            <div className="my-1">
              <span className="block text-[28px] sm:text-[31px] font-black tracking-[-0.025em] text-white tabular-nums leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.14)]">
                {stats.finalizadasPercent}%
              </span>
              <span className="mt-1 block text-[10.5px] sm:text-[11px] font-bold text-white/90 tabular-nums">
                {stats.total} no total
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setActiveStatusFolder("finalized");
                  setActiveTab("inicio", { preserveFilters: true });
                }}
                className="soft-3d-pill pill-emerald sm:flex-1 justify-center py-0.5 px-1.5 text-[9.5px] cursor-pointer active:scale-[0.97] transition-transform"
                title="Ver processos finalizados"
              >
                <span className="soft-3d-dot" />
                <span>{stats.finalizadas} Finalizadas</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveStatusFolder("pending");
                  setActiveTab("inicio", { preserveFilters: true });
                }}
                className="soft-3d-pill pill-amber sm:flex-1 justify-center py-0.5 px-1.5 text-[9.5px] cursor-pointer active:scale-[0.97] transition-transform"
                title="Ver processos em aberto"
              >
                <span className="soft-3d-dot" />
                <span>{stats.pendentes} Em aberto</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tile 2: Soft-3D Cobalt Pillow — Média p/ Conclusão (matching inner glow!) */}
        <div
          style={{
            background: "linear-gradient(180deg, #4C8DFF 0%, #1C58E0 100%)",
            boxShadow:
              "0 0 24px 3px rgba(28, 88, 224, 0.22), 0 10px 22px -10px rgba(28, 88, 224, 0.28)",
          }}
          className="soft-pillow-card rounded-[20px]! font-nunito min-h-[146px] sm:min-h-[150px] text-white select-none"
        >
          <div aria-hidden className="soft-pillow-glow" />
          <div className="relative z-10 flex h-full flex-col justify-between p-2.5 sm:p-3">
            <div className="flex items-center justify-between gap-1 sm:gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="icon-3d-badge flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Clock className="h-3.5 w-3.5 text-[#1C58E0]" strokeWidth={2.6} />
                </span>
                <span className="text-[10px] sm:text-[10.5px] font-extrabold tracking-[0.04em] uppercase text-white/95 [text-shadow:0_1px_1px_rgba(0,0,0,0.12)] truncate">
                  Média
                </span>
              </div>
              <span className="fb-chip font-nunito! font-bold! text-[9px]! sm:text-[9.5px]! h-[19px]! sm:h-[20px]! px-1.5! sm:px-2! whitespace-nowrap shrink-0">
                Limite 180
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-[90px] sm:w-[96px] h-[50px] sm:h-[54px] flex-shrink-0">
                <svg viewBox="0 0 120 68" className="w-full h-full overflow-visible">
                  {radialTicks.map((t, idx) => (
                    <line
                      key={idx}
                      x1={t.x1}
                      y1={t.y1}
                      x2={t.x2}
                      y2={t.y2}
                      stroke={t.lit ? "#FFFFFF" : "rgba(255,255,255,0.28)"}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  ))}
                  <text
                    x="60"
                    y="54"
                    textAnchor="middle"
                    className="fill-white font-black tabular-nums"
                    fontSize="28"
                  >
                    {stats.averageDays}
                  </text>
                </svg>
              </div>
              <span className="mt-0.5 text-[9.5px] sm:text-[10px] font-bold text-white/90 text-center leading-tight">
                média de dias para finalizar
              </span>
            </div>

            <div className="flex justify-center">
              <span
                className={`soft-3d-pill ${
                  stats.averageDays <= 180 ? "pill-blue" : "pill-crimson"
                } py-0.5 px-2 sm:px-2.5 text-[9.5px] sm:text-[10px]`}
              >
                <span className="soft-3d-dot" />
                <span>
                  {Math.min(100, Math.round((stats.averageDays / 180) * 100))}% de aproveitamento
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Tile 3: Base de Processos */}
        <button
          type="button"
          onClick={() => setActiveTab("inicio")}
          className="matte-pedestal p-2.5 sm:p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[132px] sm:min-h-[150px]"
        >
          <Folder3D
            variant="graphite"
            compact
            avatars={PEOPLE.map((p) => ({
              initials: p.initials,
              img: p.avatar,
              bg: p.badgeBg,
              text: p.badgeText,
            }))}
          />
          <span className="mt-1.5 sm:mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Base de Processos
          </span>
        </button>

        {/* Tile 4: Levantamento Mensal */}
        <button
          type="button"
          onClick={() => setActiveTab("levantamento")}
          className="matte-pedestal p-2.5 sm:p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[132px] sm:min-h-[150px]"
        >
          <div className="h-[80px] sm:h-[88px] flex items-center justify-center">
            <ChartTile3D compact badge={String(levantamentoTotal)} />
          </div>
          <span className="mt-1.5 sm:mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Levantamento Mensal
          </span>
        </button>

        {/* Tile 5: Portarias e Prazos */}
        <button
          type="button"
          onClick={() => setActiveTab("portarias")}
          className="matte-pedestal p-2.5 sm:p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[132px] sm:min-h-[150px]"
        >
          <Folder3D variant="cobalt" compact watermark="180 dias" />
          <span className="mt-1.5 sm:mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Portarias e Prazos
          </span>
        </button>

        {/* Tile 6: Relação de Viagens */}
        <button
          type="button"
          onClick={() => setActiveTab("viagens")}
          className="matte-pedestal p-2.5 sm:p-3 flex flex-col items-center justify-center text-center cursor-pointer outline-none min-h-[132px] sm:min-h-[150px]"
        >
          <div className="h-[80px] sm:h-[88px] flex items-center justify-center">
            <DispatchTile3D compact monthLabel="VIAGENS" />
          </div>
          <span className="mt-1.5 sm:mt-2 text-[12px] font-semibold text-[#111215] tracking-[-0.015em] leading-tight">
            Relação de Viagens
          </span>
        </button>
      </section>

      {/* Row 3: Radar de Pendentes (2026+) + Alertas de Prefeituras e Consórcios */}
      <section className="order-3 grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-3.5 items-stretch pb-2 md:pb-1">
        {/* Left 7 Cols: Radar de Pendentes (somente 2026 e próximos anos) */}
        <div className="surface-card lg:col-span-7 p-3.5 sm:p-4 sm:px-5 flex flex-col justify-between min-h-[220px] sm:min-h-[240px]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <h2 className="text-[14px] font-semibold text-[#111215] tracking-[-0.015em] truncate">
                Radar de Pendentes
              </h2>
              <span className="soft-3d-pill pill-amber text-[10.5px] py-0.5 px-2.5 tabular-nums">
                <span className="soft-3d-dot" />
                <span>{pendingRadar2026Plus.length} de 2026+</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveYearFolder("2026");
                setActiveStatusFolder("pending");
                setActiveTab("inicio", { preserveFilters: true });
              }}
              className="soft-3d-pill pill-slate text-[10.5px] py-0.5 px-2.5 cursor-pointer hover:brightness-[0.98] active:scale-[0.97] transition-transform"
            >
              <span>Ver pendentes</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {pendingRadar2026Plus.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-6 text-center gap-2">
              <span className="soft-3d-pill pill-emerald text-[11.5px] py-1 px-3">
                <span className="soft-3d-dot" />
                <span>Nenhuma tomada pendente a partir de 2026</span>
              </span>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#F1F2F6] flex-1">
              {pendingRadar2026Plus.slice(0, 5).map((item) => {
                let pillTone = "pill-slate";
                let prazoText = "Sem data";

                if (item.elapsed !== null && item.remaining !== null) {
                  if (item.elapsed < 0) {
                    const faltam = Math.abs(item.elapsed);
                    pillTone = "pill-blue";
                    prazoText = `Inicia em ${faltam} ${faltam === 1 ? "dia" : "dias"}`;
                  } else if (item.remaining < 0) {
                    const atraso = Math.abs(item.remaining);
                    pillTone = "pill-crimson";
                    prazoText = `Vencido há ${atraso} ${atraso === 1 ? "dia" : "dias"}`;
                  } else if (item.remaining <= 30) {
                    pillTone = "pill-crimson";
                    prazoText = `Restam ${item.remaining} ${item.remaining === 1 ? "dia" : "dias"}`;
                  } else if (item.remaining <= 90) {
                    pillTone = "pill-amber";
                    prazoText = `Restam ${item.remaining} dias`;
                  } else {
                    pillTone = "pill-emerald";
                    prazoText = `Restam ${item.remaining} dias`;
                  }
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveYearFolder("all");
                      setActiveStatusFolder("all");
                      setSearchQuery(item.convenio);
                      setActiveTab("inicio", { preserveFilters: true });
                    }}
                    className="group w-full flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 py-2.5 px-1.5 -mx-1.5 rounded-[10px] hover:bg-[#F7F8FB] active:bg-[#F1F3F7] transition-colors text-left bg-transparent border-0 cursor-pointer outline-none"
                  >
                    <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-2.5 min-w-0 w-full sm:w-auto sm:flex-1">
                      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
                        <span className="soft-3d-pill pill-slate font-geist-mono text-[10.5px] py-0.5 px-2 shrink-0">
                          {item.convenio}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12.5px] font-semibold text-[#111215] truncate leading-snug">
                            {item.municipio}
                            <span className="hidden sm:inline font-normal text-[#7C828F]">
                              {" "}
                              · {item.entidade}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Mobile-only right-aligned deadline pill on top line */}
                      <span
                        className={`sm:hidden soft-3d-pill ${pillTone} text-[10px] py-0.5 px-2 shrink-0 tabular-nums`}
                      >
                        <span className="soft-3d-dot" />
                        <span>{prazoText}</span>
                      </span>
                    </div>

                    {/* Mobile-only second line: full Entidade + Avatars */}
                    <div className="flex sm:hidden items-center justify-between gap-2 w-full pl-0.5">
                      <span className="text-[11px] font-medium text-[#7C828F] truncate">
                        {item.entidade}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="soft-3d-pill pill-slate text-[9.5px] py-0 px-1.5 tabular-nums">
                          {item.ano}
                        </span>
                        {item.avatars.length > 0 && (
                          <div className="flex items-center -space-x-1.5">
                            {item.avatars.slice(0, 2).map((av) => (
                              <span
                                key={av.name}
                                title={av.name}
                                className="inline-flex h-[20px] w-[20px] items-center justify-center rounded-full bg-white p-[1px] ring-1 ring-black/[0.08] overflow-hidden"
                              >
                                <img
                                  src={av.img}
                                  alt={av.name}
                                  className="h-full w-full object-contain rounded-full"
                                />
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Desktop-only right column (unchanged!) */}
                    <div className="hidden sm:flex items-center gap-2.5 shrink-0">
                      <span className="inline-flex soft-3d-pill pill-slate text-[10px] py-0.5 px-2 tabular-nums">
                        {item.ano}
                      </span>

                      {item.avatars.length > 0 && (
                        <div className="flex items-center -space-x-1.5">
                          {item.avatars.slice(0, 2).map((av) => (
                            <span
                              key={av.name}
                              title={av.name}
                              className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white p-[1px] ring-1 ring-black/[0.08] shadow-2xs overflow-hidden"
                            >
                              <img
                                src={av.img}
                                alt={av.name}
                                className="h-full w-full object-contain rounded-full"
                              />
                            </span>
                          ))}
                        </div>
                      )}

                      <span className={`soft-3d-pill ${pillTone} text-[10.5px] py-0.5 px-2.5 tabular-nums`}>
                        <span className="soft-3d-dot" />
                        <span>{prazoText}</span>
                      </span>
                    </div>
                  </button>
                );
              })}

              {pendingRadar2026Plus.length > 5 && (
                <div className="pt-2 flex items-center justify-between text-[11px] text-[#7C828F]">
                  <span>
                    Exibindo os 5 mais urgentes de{" "}
                    <strong className="text-[#111215] font-semibold tabular-nums">
                      {pendingRadar2026Plus.length}
                    </strong>{" "}
                    em aberto (2026+)
                  </span>
                  <span className="text-[#525866] font-medium">Clique em um processo para abrir</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right 5 Cols: Soft-3D Lighter Titanium-Slate Pillow — Alertas Prefeituras e Consórcios */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("levantamento")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveTab("levantamento");
            }
          }}
          style={{
            background: "linear-gradient(180deg, #7C879C 0%, #555F73 100%)",
            boxShadow:
              "0 0 24px 3px rgba(85, 95, 115, 0.18), 0 10px 24px -10px rgba(85, 95, 115, 0.28)",
          }}
          className="soft-pillow-card rounded-[20px]! font-nunito lg:col-span-5 text-white select-none cursor-pointer group min-h-[240px]"
        >
          <div aria-hidden className="soft-pillow-glow" />

          <div className="relative z-10 flex h-full flex-col justify-between p-3.5 sm:p-4 sm:px-5">
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <span className="icon-3d-badge flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Building2 className="h-3.5 w-3.5 text-[#4A5366]" strokeWidth={2.5} />
                </span>
                <span className="text-[11px] sm:text-[11.5px] font-extrabold tracking-[0.04em] uppercase text-white truncate">
                  Prefeituras e Consórcios
                </span>
              </div>

              <span className="fb-chip font-nunito! font-bold! group-hover:bg-white/25! transition-colors inline-flex items-center gap-1 shrink-0">
                <span>Levantamento</span>
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>

            {/* Hero Count */}
            <div className="my-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <div className="flex items-baseline gap-2">
                <span className="text-[30px] sm:text-[32px] font-black tracking-[-0.025em] text-white tabular-nums leading-none [text-shadow:0_1px_2px_rgba(0,0,0,0.14)]">
                  {prefeiturasAlertas.total}
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-bold text-white/90">
                  vencidos sem tomada
                </span>
              </div>
              <span className="text-[11px] font-bold text-white/80 tabular-nums whitespace-nowrap">
                {prefeiturasAlertas.prefeituras} Pref. · {prefeiturasAlertas.consorcios} Cons.
              </span>
            </div>

            {/* 3 Soft-3D Mini Colored Breakdown Tiles */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              <div
                style={{
                  background: "linear-gradient(180deg, #F66368 0%, #CE2B33 100%)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 10px -4px rgba(0,0,0,0.24)",
                }}
                className="rounded-[12px] sm:rounded-[13px] px-2 sm:px-2.5 py-2 flex flex-col justify-between"
              >
                <span className="text-[9px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.02em] sm:tracking-[0.03em] text-white/95 whitespace-nowrap">
                  &gt; 90 dias
                </span>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-[17px] sm:text-[19px] font-black leading-none tabular-nums">
                    {prefeiturasAlertas.mais90}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] font-bold text-white/90 tabular-nums">
                    {prefeiturasAlertas.pctMais90}%
                  </span>
                </div>
              </div>

              <div
                style={{
                  background: "linear-gradient(180deg, #FFAD42 0%, #DE7409 100%)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 10px -4px rgba(0,0,0,0.24)",
                }}
                className="rounded-[12px] sm:rounded-[13px] px-2 sm:px-2.5 py-2 flex flex-col justify-between"
              >
                <span className="text-[9px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.02em] sm:tracking-[0.03em] text-white/95 whitespace-nowrap">
                  30–89 dias
                </span>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-[17px] sm:text-[19px] font-black leading-none tabular-nums">
                    {prefeiturasAlertas.de30a89}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] font-bold text-white/90 tabular-nums">
                    {prefeiturasAlertas.pct30a89}%
                  </span>
                </div>
              </div>

              <div
                style={{
                  background: "linear-gradient(180deg, #42CF6B 0%, #1A993F 100%)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 10px -4px rgba(0,0,0,0.24)",
                }}
                className="rounded-[12px] sm:rounded-[13px] px-2 sm:px-2.5 py-2 flex flex-col justify-between"
              >
                <span className="text-[9px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.02em] sm:tracking-[0.03em] text-white/95 whitespace-nowrap">
                  &lt; 30 dias
                </span>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-[17px] sm:text-[19px] font-black leading-none tabular-nums">
                    {prefeiturasAlertas.menos30}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] font-bold text-white/90 tabular-nums">
                    {prefeiturasAlertas.pctMenos30}%
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Top 3 Most Overdue List */}
            {prefeiturasAlertas.top3Atrasos.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-white/18">
                <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.06em] text-white/75 mb-1">
                  Maiores atrasos
                </span>
                <div className="flex flex-col divide-y divide-white/12">
                  {prefeiturasAlertas.top3Atrasos.map((c) => (
                    <div
                      key={c.instrumento}
                      className="flex items-center justify-between gap-2 py-1 text-[11px]"
                    >
                      <span className="truncate text-white/95 font-bold">
                        {c.municipio}{" "}
                        <span className="font-semibold text-white/75">
                          ({formatarTermo(c.instrumento)})
                        </span>
                      </span>
                      <span className="soft-3d-pill pill-crimson text-[10px] py-0.5 px-2 shrink-0 tabular-nums">
                        <span className="soft-3d-dot" />
                        <span>{c.prazo} dias</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

const DashboardView = React.memo(DashboardViewInner);
export default DashboardView;
