"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  LayoutGrid,
  Table2,
  CalendarRange,
  FolderClosed,
  Menu,
  Car,
  Settings,
  MapPin,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BottomTabBar() {
  const { activeTab, setActiveTab, setIsViagensOpen, setIsSyncOpen } = useApp();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const primaryTabs = [
    { id: "dashboard", label: "Visão Geral", icon: LayoutGrid },
    { id: "inicio", label: "Processos", icon: Table2 },
    { id: "levantamento", label: "Mensal", icon: CalendarRange },
    { id: "portarias", label: "Portarias", icon: FolderClosed },
  ];

  const handleSecondaryClick = (action: () => void) => {
    setIsDrawerOpen(false);
    setTimeout(action, 180);
  };

  return (
    <>
      <div className="fixed bottom-3 left-3 right-3 h-[58px] bg-white/95 backdrop-blur-md border border-[#E4E6EC] rounded-full flex items-center justify-around px-2 z-40 md:hidden shadow-[0_12px_32px_-8px_rgba(15,23,42,0.14)] select-none print:hidden">
        {primaryTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer outline-none border-0 bg-transparent transition-colors ${
                isActive ? "text-[#111215]" : "text-[#7C828F]"
              }`}
            >
              <div className="relative flex items-center justify-center p-1">
                <Icon
                  className={`w-[18px] h-[18px] ${
                    isActive ? "stroke-[2.2px]" : "stroke-[1.75px]"
                  }`}
                />
                {isActive && (
                  <motion.span
                    layoutId="active-dot-bottom"
                    className="absolute -bottom-0.5 w-1 h-1 bg-[#111215] rounded-full"
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  />
                )}
              </div>
              <span className="text-[9.5px] font-semibold mt-0.5 tracking-tight leading-none">
                {tab.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer outline-none border-0 bg-transparent ${
            isDrawerOpen ? "text-[#111215]" : "text-[#7C828F]"
          }`}
        >
          <div className="relative flex items-center justify-center p-1">
            <Menu className="w-[18px] h-[18px] stroke-[1.75px]" />
          </div>
          <span className="text-[9.5px] font-semibold mt-0.5 tracking-tight leading-none">
            Mais
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/25 z-50 md:hidden"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.32 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[24px] border-t border-[#ECEEF2] p-4 pb-8 z-50 md:hidden flex flex-col gap-3 shadow-2xl select-none"
            >
              <div
                className="w-10 h-1 bg-slate-200 rounded-full mx-auto cursor-pointer"
                onClick={() => setIsDrawerOpen(false)}
              />

              <div className="flex justify-between items-center px-1 pb-2 border-b border-[#ECEEF2]">
                <h3 className="text-xs font-semibold text-[#111215]">Utilitários do Setor</h3>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="btn-ceramic p-1.5 rounded-full text-[#525866] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleSecondaryClick(() => setIsViagensOpen(true))}
                  className="matte-pedestal flex items-center gap-3 p-3.5 text-left cursor-pointer border-0"
                >
                  <Car className="w-4 h-4 text-[#111215]" />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#111215]">
                      Relação de Viagens
                    </span>
                    <span className="text-[10.5px] text-[#7C828F]">
                      Programação mensal de campo
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSecondaryClick(() => setIsSyncOpen(true))}
                  className="matte-pedestal flex items-center gap-3 p-3.5 text-left cursor-pointer border-0"
                >
                  <Settings className="w-4 h-4 text-[#111215]" />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#111215]">
                      Sincronização Google Sheets
                    </span>
                    <span className="text-[10.5px] text-[#7C828F]">
                      Configurar integração bilateral
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleSecondaryClick(() => {
                      window.open(
                        "https://www.google.com/maps/d/u/0/viewer?hl=pt-BR&mid=1jQYv-EgT6W8SrZvi43_ZIl4tCESFRg3d&ll=-13.491084402633808%2C-41.979122&z=6",
                        "_blank"
                      );
                    })
                  }
                  className="matte-pedestal flex items-center gap-3 p-3.5 text-left cursor-pointer border-0"
                >
                  <MapPin className="w-4 h-4 text-[#111215]" />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#111215]">
                      Territórios SETAFs
                    </span>
                    <span className="text-[10.5px] text-[#7C828F]">
                      Mapa territorial do Estado da Bahia
                    </span>
                  </div>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
