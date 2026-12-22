"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import Sidebar from "@/components/Sidebar";
import SpotlightSearch from "@/components/SpotlightSearch";
import Spreadsheet from "@/components/Spreadsheet";
import DashboardView from "@/components/DashboardView";
import LevantamentoView from "@/components/LevantamentoView";
import ViagensView from "@/components/ViagensView";
import SyncModal from "@/components/SyncModal";
import YearFolders from "@/components/YearFolders";
import PortariasView from "@/components/PortariasView";
import BottomTabBar from "@/components/BottomTabBar";
import { LogoIntroOverlay } from "@/components/GlassIconReveal";
import {
  RefreshCw,
  Plus,
  AlertCircle,
  CheckCircle,
  ChevronRight,
} from "lucide-react";
import { TAB_LABELS } from "@/lib/utils";

function DashboardContent() {
  const {
    activeTab,
    setActiveTab,
    activeYearFolder,
    addRecord,
    fetchSheetData,
    isSyncOpen,
    toastMessage,
    isLoading,
  } = useApp();

  const [mostrarIntro, setMostrarIntro] = useState(true);
  const finalizarIntro = useCallback(() => setMostrarIntro(false), []);

  // Lazy keep-alive mount: mount each heavy tab only on first visit, then keep cached in DOM
  // so navigating back & forth is instantaneous with zero remount stutter.
  const [visitedTabs, setVisitedTabs] = useState<Record<string, boolean>>({
    dashboard: true,
  });

  useEffect(() => {
    setVisitedTabs((prev) => (prev[activeTab] ? prev : { ...prev, [activeTab]: true }));
  }, [activeTab]);

  const handleNewRecord = () => {
    addRecord();
    if (activeTab !== "inicio") {
      setActiveTab("inicio");
    }
  };

  return (
    <>
      <LogoIntroOverlay visivel={mostrarIntro} onFinalizar={finalizarIntro} />

      {/* Studio Backdrop + Single Unified macOS Window */}
      <div className="app w-full h-[100dvh] p-0 md:p-3 flex items-stretch justify-center overflow-hidden print:p-0 print:h-auto print:overflow-visible">
        <div className="studio-window w-full max-w-[1760px] h-full md:rounded-[22px] flex flex-col md:flex-row overflow-hidden print:border-none print:shadow-none print:rounded-none">
          {/* Left macOS Workspace Sidebar */}
          <Sidebar />

          {/* Main Workspace Surface */}
          <main className="main flex flex-col flex-1 h-full min-w-0 bg-white overflow-hidden pb-[74px] md:pb-0 print:h-auto print:overflow-visible">
            {/* Clean Breadcrumb & Context Action Bar (Reference 1 & Reference 3 grammar) */}
            <header className="topbar flex items-center justify-between gap-3 h-[54px] px-4 md:px-6 border-b border-[#ECEEF2] flex-shrink-0 print:hidden">
              {/* Left Breadcrumb */}
              <div className="flex items-center gap-2 min-w-0">
                {/* Mobile brand squircle */}
                <button
                  type="button"
                  onClick={() => setActiveTab("dashboard")}
                  className="md:hidden w-7 h-7 flex items-center justify-center flex-shrink-0 border-0 bg-transparent p-0 cursor-pointer"
                  aria-label="Ir para Visão Geral"
                >
                  <img
                    src="/imagens/logo.webp"
                    alt="Tomada de Contas"
                    className="w-7 h-7 object-contain drop-shadow-[0_1px_3px_rgba(15,23,42,0.16)]"
                  />
                </button>

                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] min-w-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab("dashboard")}
                    className="hidden sm:inline font-medium text-[#7C828F] hover:text-[#111215] transition-colors bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Portal TCE
                  </button>
                  <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-[#C4C8D1] flex-shrink-0" />
                  <span className="font-semibold text-[#111215] tracking-[-0.015em] truncate">
                    {TAB_LABELS[activeTab] || "Visão Geral"}
                  </span>
                  {activeTab === "inicio" && activeYearFolder !== "all" && (
                    <>
                      <ChevronRight className="w-3.5 h-3.5 text-[#C4C8D1] flex-shrink-0" />
                      <span className="soft-3d-pill pill-slate text-[11px] py-0.5 px-2">
                        {activeYearFolder}
                      </span>
                    </>
                  )}
                </nav>
              </div>

              {/* Right Contextual Controls */}
              {activeTab === "inicio" && (
                <div className="flex items-center gap-2 min-w-0 justify-end flex-1 max-w-[680px]">
                  <SpotlightSearch />

                  <button
                    type="button"
                    onClick={() => fetchSheetData(true)}
                    className="btn-ceramic h-[32px] w-[32px] sm:w-auto sm:px-3 rounded-[9px] inline-flex items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer flex-shrink-0"
                    title="Recarregar dados da planilha"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 text-[#525866] ${
                        isLoading ? "animate-spin text-[#111215]" : ""
                      }`}
                    />
                    <span className="hidden lg:inline">Atualizar</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNewRecord}
                    className="btn-obsidian h-[32px] px-3 sm:px-3.5 rounded-[9px] inline-flex items-center justify-center gap-1.5 text-[12px] font-medium cursor-pointer flex-shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.2px]" />
                    <span className="hidden sm:inline">Nova Tomada</span>
                  </button>
                </div>
              )}
              <div
                id="topbar-actions-slot"
                className={
                  activeTab === "inicio"
                    ? "hidden"
                    : "flex items-center gap-2 ml-auto min-w-0 overflow-x-auto hide-scrollbar flex-nowrap"
                }
              />
            </header>

            {/* Primary View Container — Keep-Alive Cached Tabs for Instant Navigation */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden px-3.5 py-3 md:px-6 md:py-4 print:p-0 print:overflow-visible">
              {visitedTabs.dashboard && (
                <div
                  className={
                    activeTab === "dashboard"
                      ? "flex-1 min-h-0 flex flex-col overflow-hidden"
                      : "hidden"
                  }
                >
                  <DashboardView isActive={activeTab === "dashboard"} />
                </div>
              )}

              {visitedTabs.levantamento && (
                <div
                  className={
                    activeTab === "levantamento"
                      ? "flex-1 min-h-0 flex flex-col overflow-hidden"
                      : "hidden"
                  }
                >
                  <LevantamentoView isActive={activeTab === "levantamento"} />
                </div>
              )}

              {visitedTabs.portarias && (
                <div
                  className={
                    activeTab === "portarias"
                      ? "flex-1 min-h-0 flex flex-col overflow-hidden"
                      : "hidden"
                  }
                >
                  <PortariasView isActive={activeTab === "portarias"} />
                </div>
              )}

              {visitedTabs.viagens && (
                <div
                  className={
                    activeTab === "viagens"
                      ? "flex-1 min-h-0 flex flex-col overflow-hidden print:overflow-visible"
                      : "hidden"
                  }
                >
                  <ViagensView isActive={activeTab === "viagens"} />
                </div>
              )}

              {visitedTabs.inicio && (
                <div
                  className={
                    activeTab === "inicio"
                      ? "flex-1 min-h-0 flex flex-col overflow-hidden"
                      : "hidden"
                  }
                >
                  <YearFolders />
                  <Spreadsheet />
                </div>
              )}
            </div>
          </main>
        </div>

        {/* Mobile Bottom Navigation */}
        <BottomTabBar />

        {/* Slide-over Sheets — Mounted lazily only when opened */}
        {isSyncOpen && <SyncModal />}

        {/* Refined Ceramic Toast Notification */}
        {toastMessage && (
          <div
            className={`fixed left-1/2 bottom-7 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-xs z-[1000] shadow-[0_12px_28px_-6px_rgba(15,23,42,0.18)] border bg-white text-[#111215] animate-in fade-in slide-in-from-bottom-2 duration-200 ${
              toastMessage.success ? "border-emerald-500/25" : "border-rose-500/25"
            }`}
            role="status"
          >
            {toastMessage.success ? (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
            <span>{toastMessage.msg}</span>
          </div>
        )}
      </div>
    </>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
