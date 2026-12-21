"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useApp } from "@/context/AppContext";
import {
  PanelLeftClose,
  PanelLeft,
  LayoutGrid,
  Table2,
  CalendarRange,
  FolderClosed,
  Search,
  ChevronDown,
  ChevronRight,
  Car,
  MapPin,
  RefreshCw,
  Plus,
  X,
} from "lucide-react";
import { MiniFolderIcon } from "@/components/Soft3DAssets";
import { CONVENIOS } from "@/components/levantamento/data/convenios";
import { ASSOCIACOES } from "@/components/levantamento/data/associacoes";

const YEAR_TREE = [
  { id: "all", label: "Todos os processos", color: "#525866" },
  { id: "2026", label: "2026", color: "#10B981" },
  { id: "2025", label: "2025", color: "#3B82F6" },
  { id: "2024", label: "2024", color: "#8B5CF6" },
  { id: "2023", label: "2023", color: "#EC4899" },
  { id: "2022", label: "2022", color: "#F59E0B" },
  { id: "2021", label: "2021", color: "#06B6D4" },
  { id: "2020-2016", label: "2020 – 2016", color: "#64748B" },
];

export default function Sidebar() {
  const {
    sheetData,
    localEdits,
    activeTab,
    setActiveTab,
    activeYearFolder,
    setActiveYearFolder,
    searchQuery,
    setSearchQuery,
    setIsViagensOpen,
    setIsSyncOpen,
    addRecord,
    isLoading,
    isSyncing,
  } = useApp();

  const [isMinimized, setIsMinimized] = useState(true);
  const [treeOpen, setTreeOpen] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sempre manter o sidemenu recolhido ao navegar entre abas
  useEffect(() => {
    setIsMinimized(true);
  }, [activeTab]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (isMinimized) setIsMinimized(false);
        e.preventDefault();
        setTimeout(() => searchInputRef.current?.focus(), 40);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMinimized]);

  const toggleMinimize = () => {
    setIsMinimized((prev) => !prev);
  };

  // Compute live total & per-year counts from Google Sheet + local edits
  const yearCounts = useMemo(() => {
    let merged = sheetData.filter((row) => !localEdits.deleted.includes(String(row[0])));
    merged = merged.map((row) => localEdits.updated[String(row[0])] || row);
    const allRows = [...merged, ...localEdits.added];

    const counts: Record<string, number> = {
      all: allRows.length,
      "2026": 0,
      "2025": 0,
      "2024": 0,
      "2023": 0,
      "2022": 0,
      "2021": 0,
      "2020-2016": 0,
    };

    allRows.forEach((r) => {
      const y = String(r[8] || "").trim();
      const yNum = parseInt(y, 10);
      if (!isNaN(yNum) && yNum >= 2016 && yNum <= 2020) {
        counts["2020-2016"] += 1;
      } else if (counts[y] !== undefined) {
        counts[y] += 1;
      }
    });

    return counts;
  }, [sheetData, localEdits]);

  const levantamentoTotal = CONVENIOS.length + ASSOCIACOES.length;

  const primaryNav = [
    { id: "dashboard", label: "Visão Geral", icon: LayoutGrid },
    {
      id: "inicio",
      label: "Base de Processos",
      icon: Table2,
      count: yearCounts.all || undefined,
    },
    {
      id: "levantamento",
      label: "Levantamento Mensal",
      icon: CalendarRange,
      count: levantamentoTotal,
    },
    { id: "portarias", label: "Portarias e Prazos", icon: FolderClosed },
  ];

  return (
    <aside
      className={`sidebar hidden md:flex flex-shrink-0 h-full flex-col justify-between bg-[#F8F9FB] border-r border-[#ECEEF2] select-none transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] print:hidden ${
        isMinimized ? "w-[64px] px-2.5 py-3.5" : "w-[244px] px-3.5 py-3.5"
      }`}
    >
      <div className="flex flex-col gap-3.5 min-h-0 flex-1">
        {/* Workspace Brand Header (Reference 1 style) */}
        <div
          className={`flex ${
            isMinimized ? "flex-col items-center gap-2" : "items-center justify-between gap-2 px-1"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setActiveTab("dashboard");
              setIsMinimized(true);
            }}
            title={isMinimized ? "Tomada de Contas — Visão Geral" : undefined}
            className={`flex items-center min-w-0 text-left bg-transparent border-0 p-0 cursor-pointer outline-none group ${
              isMinimized ? "justify-center" : "gap-2.5"
            }`}
          >
            <img
              src="/imagens/logo.webp"
              alt="Tomada de Contas"
              className="w-8 h-8 object-contain flex-shrink-0 drop-shadow-[0_2px_5px_rgba(15,23,42,0.18)] group-hover:scale-[1.04] transition-transform"
            />
            {!isMinimized && (
              <div className="flex flex-col min-w-0 leading-tight">
                <span className="text-[13px] font-semibold text-[#111215] tracking-[-0.015em] truncate">
                  Tomada de Contas
                </span>
                <span className="text-[11px] font-medium text-[#7C828F] truncate mt-0.5">
                  Setor TCE • CAR
                </span>
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={toggleMinimize}
            className="w-7 h-7 rounded-[8px] hover:bg-black/[0.05] text-[#7C828F] hover:text-[#111215] flex items-center justify-center transition-colors border-0 bg-transparent cursor-pointer outline-none flex-shrink-0"
            title={isMinimized ? "Expandir barra lateral" : "Recolher barra lateral"}
          >
            {isMinimized ? (
              <PanelLeft className="w-4 h-4 stroke-[1.75px]" />
            ) : (
              <PanelLeftClose className="w-4 h-4 stroke-[1.75px]" />
            )}
          </button>
        </div>

        {/* Integrated Search Input (Reference 1 style: Search + ⌘K) */}
        {!isMinimized ? (
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8E95A3]" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== "inicio") setActiveTab("inicio");
              }}
              placeholder="Buscar processo..."
              className="w-full h-[34px] pl-8 pr-11 rounded-[10px] bg-white border border-[#E4E6EC] text-[12.5px] font-medium text-[#111215] placeholder-[#8E95A3] shadow-[0_1px_2px_rgba(15,23,42,0.02)] outline-none transition-all focus:border-[#18181B]/35 focus:ring-2 focus:ring-[#18181B]/8"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-black/10 text-[#7C828F] cursor-pointer border-0 bg-transparent"
              >
                <X className="w-3 h-3" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-[5px] bg-[#F3F4F7] border border-[#E4E6EC] px-1.5 py-0.5 font-geist-mono text-[9.5px] font-medium text-[#7C828F]">
                ⌘K
              </kbd>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setIsMinimized(false);
              setTimeout(() => searchInputRef.current?.focus(), 60);
            }}
            title="Buscar processo (⌘K)"
            className="w-9 h-9 mx-auto rounded-[10px] bg-white border border-[#E4E6EC] text-[#525866] hover:text-[#111215] flex items-center justify-center shadow-2xs cursor-pointer"
          >
            <Search className="w-4 h-4 stroke-[1.8px]" />
          </button>
        )}

        {/* Primary Navigation */}
        <nav aria-label="Menu principal" className="w-full">
          <ul className="flex flex-col gap-0.5 m-0 p-0 list-none">
            {primaryNav.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMinimized(true);
                    }}
                    title={isMinimized ? item.label : undefined}
                    className={`apple-press w-full flex items-center rounded-[10px] cursor-pointer border-0 outline-none ${
                      isMinimized
                        ? "h-9 w-9 mx-auto justify-center p-0"
                        : "h-[34px] px-2.5 justify-between text-[12.5px]"
                    } ${
                      isActive
                        ? "bg-white text-[#111215] font-semibold shadow-[0_1px_3px_rgba(15,23,42,0.06),0_0_0_1px_rgba(15,23,42,0.05)]"
                        : "bg-transparent text-[#525866] font-medium hover:bg-black/[0.035] hover:text-[#111215]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-[15px] h-[15px] flex-shrink-0 ${
                          isActive
                            ? "text-[#111215] stroke-[2px]"
                            : "text-[#7C828F] stroke-[1.75px]"
                        }`}
                      />
                      {!isMinimized && <span className="truncate">{item.label}</span>}
                    </span>

                    {!isMinimized && item.count !== undefined && (
                      <span
                        className={`text-[11px] tabular-nums font-medium ${
                          isActive ? "text-[#111215]" : "text-[#8E95A3]"
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Exercise Folder Tree (Exact Reference 1 Knowledge Base Tree) */}
        {!isMinimized && (
          <div className="flex flex-col min-h-0 flex-1 pt-2 border-t border-[#ECEEF2]">
            <div className="flex items-center justify-between px-2 mb-1.5">
              <span className="text-[10px] font-semibold tracking-[0.08em] text-[#8E95A3] uppercase">
                Por ano
              </span>
              <button
                type="button"
                onClick={() => {
                  addRecord();
                  setActiveTab("inicio");
                }}
                title="Adicionar nova tomada de contas"
                className="w-5 h-5 rounded-[6px] hover:bg-black/[0.05] text-[#7C828F] hover:text-[#111215] flex items-center justify-center border-0 bg-transparent cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-y-auto custom-scrollbar pr-0.5">
              {/* Root Folder Node */}
              <button
                type="button"
                onClick={() => setTreeOpen((v) => !v)}
                className="w-full h-[32px] px-2 rounded-[9px] flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111215] hover:bg-black/[0.03] bg-transparent border-0 cursor-pointer text-left"
              >
                {treeOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 text-[#8E95A3] flex-shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-[#8E95A3] flex-shrink-0" />
                )}
                <MiniFolderIcon color="#3F3F46" open={treeOpen} className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">Processos TCE</span>
              </button>

              {treeOpen && (
                <ul className="m-0 mt-0.5 ml-[15px] pl-2.5 border-l border-[#E4E6EC] list-none flex flex-col gap-0.5">
                  {YEAR_TREE.map((yr) => {
                    const selected = activeTab === "inicio" && activeYearFolder === yr.id;
                    const count = yearCounts[yr.id] ?? 0;
                    return (
                      <li key={yr.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveYearFolder(yr.id);
                            setActiveTab("inicio");
                            setIsMinimized(true);
                          }}
                          className={`w-full h-[29px] px-2 rounded-[8px] flex items-center justify-between text-[12px] cursor-pointer border-0 outline-none transition-colors ${
                            selected
                              ? "bg-white text-[#111215] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.05),0_0_0_1px_rgba(15,23,42,0.05)]"
                              : "bg-transparent text-[#525866] font-medium hover:bg-black/[0.03] hover:text-[#111215]"
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <MiniFolderIcon
                              color={yr.color}
                              open={selected}
                              className="w-3.5 h-3.5 flex-shrink-0"
                            />
                            <span className="truncate">{yr.label}</span>
                          </span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              selected ? "text-[#111215] font-semibold" : "text-[#8E95A3]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Utilities Footer */}
      <div className="pt-2.5 border-t border-[#ECEEF2] flex flex-col gap-0.5">
        <button
          type="button"
          onClick={() => {
            setIsViagensOpen(true);
            setIsMinimized(true);
          }}
          title={isMinimized ? "Relação de Viagens" : undefined}
          className={`apple-press w-full flex items-center rounded-[9px] text-[#525866] hover:text-[#111215] hover:bg-black/[0.035] bg-transparent border-0 cursor-pointer outline-none ${
            isMinimized
              ? "h-9 w-9 mx-auto justify-center p-0"
              : "h-[31px] px-2.5 gap-2.5 text-[12px] font-medium"
          }`}
        >
          <Car className="w-[14.5px] h-[14.5px] text-[#7C828F] stroke-[1.75px] flex-shrink-0" />
          {!isMinimized && <span className="truncate">Relação de Viagens</span>}
        </button>

        <button
          type="button"
          onClick={() =>
            window.open(
              "https://www.google.com/maps/d/u/0/viewer?hl=pt-BR&mid=1jQYv-EgT6W8SrZvi43_ZIl4tCESFRg3d&ll=-13.491084402633808%2C-41.979122&z=6",
              "_blank"
            )
          }
          title={isMinimized ? "Mapa SETAFs" : undefined}
          className={`apple-press w-full flex items-center rounded-[9px] text-[#525866] hover:text-[#111215] hover:bg-black/[0.035] bg-transparent border-0 cursor-pointer outline-none ${
            isMinimized
              ? "h-9 w-9 mx-auto justify-center p-0"
              : "h-[31px] px-2.5 gap-2.5 text-[12px] font-medium"
          }`}
        >
          <MapPin className="w-[14.5px] h-[14.5px] text-[#7C828F] stroke-[1.75px] flex-shrink-0" />
          {!isMinimized && <span className="truncate">Territórios SETAFs</span>}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSyncOpen(true);
            setIsMinimized(true);
          }}
          title="Sincronização Google Sheets"
          className={`apple-press w-full flex items-center rounded-[9px] text-[#525866] hover:text-[#111215] hover:bg-black/[0.035] bg-transparent border-0 cursor-pointer outline-none ${
            isMinimized
              ? "h-9 w-9 mx-auto justify-center p-0 relative"
              : "h-[31px] px-2.5 justify-between text-[12px] font-medium"
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <RefreshCw
              className={`w-[14px] h-[14px] text-[#7C828F] stroke-[1.75px] flex-shrink-0 ${
                isLoading || isSyncing ? "animate-spin text-emerald-600" : ""
              }`}
            />
            {!isMinimized && <span className="truncate">Google Sheets</span>}
          </span>
          <span
            className={`h-2 w-2 rounded-full flex-shrink-0 ${
              isSyncing
                ? "bg-amber-400 animate-pulse"
                : isLoading
                  ? "bg-blue-400 animate-pulse"
                  : "bg-emerald-500"
            } ${isMinimized ? "absolute top-1.5 right-1.5 h-1.5 w-1.5" : ""}`}
          />
        </button>
      </div>
    </aside>
  );
}
