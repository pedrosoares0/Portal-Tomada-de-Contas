"use client";

import React, { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";
import { getCellDisplayValue, PEOPLE } from "@/lib/utils";
import { RotateCcw } from "lucide-react";

const YEAR_PILLS = [
  { id: "all", label: "Todos" },
  { id: "2026", label: "2026" },
  { id: "2025", label: "2025" },
  { id: "2024", label: "2024" },
  { id: "2023", label: "2023" },
  { id: "2022", label: "2022" },
  { id: "2021", label: "2021" },
  { id: "2020-2016", label: "20–16" },
];

const STATUS_TABS = [
  { id: "all", label: "Todos" },
  { id: "pending", label: "Pendentes" },
  { id: "finalized", label: "Finalizados" },
];

export default function YearFolders() {
  const {
    sheetData,
    localEdits,
    searchQuery,
    activeCommissionFilter,
    toggleCommissionFilter,
    activeFilters,
    setColumnFilter,
    activeYearFolder,
    setActiveYearFolder,
    activeStatusFolder,
    setActiveStatusFolder,
  } = useApp();

  const baseMergedData = useMemo(() => {
    let merged = sheetData.filter((row) => !localEdits.deleted.includes(String(row[0])));
    merged = merged.map((row) => localEdits.updated[String(row[0])] || row);
    return [...merged, ...localEdits.added];
  }, [sheetData, localEdits]);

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
        const normSearch = String(row[12] || row[11] || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        const filterName = activeCommissionFilter
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");

        if (filterName.includes("joao")) {
          if (!normSearch.includes("joao") || normSearch.includes("sena")) {
            matchCommission = false;
          }
        } else if (filterName.includes("irail")) {
          if (!normSearch.includes("irail")) matchCommission = false;
        } else if (filterName.includes("pedro")) {
          if (!normSearch.includes("pedro")) matchCommission = false;
        } else if (!normSearch.includes(filterName)) {
          matchCommission = false;
        }
      }

      return matchSearch && matchFilters && matchCommission;
    });
  }, [baseMergedData, searchQuery, activeCommissionFilter, activeFilters]);

  const baseFilteredForStatus = useMemo(() => {
    return coreFilteredData.filter((row) => {
      if (activeYearFolder !== "all") {
        const rowYear = String(row[8] || "").trim();
        if (activeYearFolder === "2020-2016") {
          const yNum = parseInt(rowYear, 10);
          return !isNaN(yNum) && yNum >= 2016 && yNum <= 2020;
        }
        return rowYear === activeYearFolder;
      }
      return true;
    });
  }, [coreFilteredData, activeYearFolder]);

  const statusCounts = useMemo(() => {
    let pending = 0;
    let finalized = 0;
    baseFilteredForStatus.forEach((row) => {
      const s = String(row[9] || "").trim().toLowerCase();
      if (s.includes("finalizado") || s.includes("concluido")) finalized++;
      else pending++;
    });
    return {
      all: baseFilteredForStatus.length,
      pending,
      finalized,
    };
  }, [baseFilteredForStatus]);

  const hasAnyActiveFilter =
    activeYearFolder !== "all" ||
    activeStatusFolder !== "all" ||
    Boolean(activeCommissionFilter) ||
    Object.keys(activeFilters).length > 0;

  return (
    <div className="flex items-center justify-between w-full pb-3 gap-3 overflow-x-auto hide-scrollbar flex-nowrap select-none print:hidden">
      {/* Left: Status Segmented Control + Compact Year Strip */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <div className="segmented-track flex p-[3px] rounded-[10px] items-center gap-0.5 h-[34px]">
          {STATUS_TABS.map((tab) => {
            const isActive = activeStatusFolder === tab.id;
            const count = statusCounts[tab.id as "all" | "pending" | "finalized"] || 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveStatusFolder(tab.id)}
                className={`relative z-10 h-[26px] px-2.5 rounded-[7px] flex items-center gap-1.5 text-[12px] font-medium cursor-pointer border-0 bg-transparent transition-colors outline-none ${
                  isActive ? "text-[#111215] font-semibold" : "text-[#646A77] hover:text-[#111215]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="status-seg-thumb"
                    className="segmented-thumb absolute inset-0 rounded-[7px] -z-10"
                    transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                  />
                )}
                <span>{tab.label}</span>
                <span
                  className={`text-[10.5px] tabular-nums ${
                    isActive ? "text-[#111215] font-semibold" : "text-[#8E95A3]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiet Horizontal Year Pills (Zentra style: obsidian active pill, quiet text inactive) */}
        <div className="hidden xl:flex items-center gap-0.5 pl-1 border-l border-[#ECEEF2]">
          {YEAR_PILLS.map((yr) => {
            const active = activeYearFolder === yr.id;
            return (
              <button
                key={yr.id}
                type="button"
                onClick={() => setActiveYearFolder(yr.id)}
                className={`apple-press h-[28px] px-2.5 rounded-full text-[11.5px] cursor-pointer border-0 outline-none ${
                  active
                    ? "bg-[#18181B] text-white font-semibold"
                    : "bg-transparent text-[#646A77] font-medium hover:bg-[#F3F4F7] hover:text-[#111215]"
                }`}
              >
                {yr.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Executive Monogram Relator Filter Chips (Reference 1 aesthetic) */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {PEOPLE.map((person) => {
          const isSelected = activeCommissionFilter === person.name;
          return (
            <button
              key={person.name}
              type="button"
              onClick={() => toggleCommissionFilter(person.name)}
              title={`Filtrar por ${person.shortName}`}
              className={`apple-press h-[30px] pl-1.5 pr-2.5 rounded-full inline-flex items-center gap-1.5 text-[11.5px] cursor-pointer outline-none border transition-all ${
                isSelected
                  ? "bg-[#18181B] text-white border-[#18181B] font-semibold shadow-xs"
                  : "bg-white text-[#525866] border-[#E4E6EC] hover:border-[#D1D5DE] hover:text-[#111215] font-medium"
              }`}
            >
              <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white p-[1.5px] ring-1 ring-black/[0.08] overflow-hidden flex-shrink-0">
                <img
                  src={person.avatar}
                  alt={person.shortName}
                  className="h-full w-full object-contain rounded-full"
                />
              </span>
              <span>{person.name.split(" ")[0]}</span>
            </button>
          );
        })}

        {hasAnyActiveFilter && (
          <button
            type="button"
            onClick={() => {
              setActiveYearFolder("all");
              setActiveStatusFolder("all");
              if (activeCommissionFilter) toggleCommissionFilter(null);
              Object.keys(activeFilters).forEach((col) => setColumnFilter(Number(col), null));
            }}
            className="btn-ceramic h-[30px] px-2.5 rounded-full inline-flex items-center gap-1 text-[11px] font-medium text-[#525866] cursor-pointer ml-1"
            title="Limpar todos os filtros"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Limpar</span>
          </button>
        )}
      </div>
    </div>
  );
}
