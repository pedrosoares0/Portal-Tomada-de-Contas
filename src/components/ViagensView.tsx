"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/context/AppContext";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  Printer,
  Save,
  Trash2,
  X,
} from "lucide-react";

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const EMPTY_ROW = () => ["", "", "", "", ""];
const DEFAULT_ROWS = () => Array.from({ length: 5 }, EMPTY_ROW);

function sanitizeRows(loadedRows: unknown[]): string[][] {
  return loadedRows.map((r) => {
    if (!Array.isArray(r)) return EMPTY_ROW();
    const row = r.map((c) => String(c || ""));
    if (row.length === 6) {
      // Legacy 6-column format: drop "Objeto" column at index 2
      return [row[0], row[1], row[3], row[4], row[5]];
    }
    if (row.length < 5) {
      return [...row, ...Array(5 - row.length).fill("")];
    }
    return row.slice(0, 5);
  });
}

function formatDDMM(val: string): string {
  const digits = val.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function normalizeDDMM(val: string): string {
  const d = val.replace(/\D/g, "");
  let dd = d.slice(0, 2);
  let mm = d.slice(2, 4);
  if (dd) dd = String(Math.max(1, Math.min(31, parseInt(dd, 10)))).padStart(2, "0");
  if (mm) mm = String(Math.max(1, Math.min(12, parseInt(mm, 10)))).padStart(2, "0");
  if (dd && mm) return `${dd}/${mm}`;
  return dd || "";
}

function shiftMonth(yyyyMm: string, delta: number): string {
  const [yStr, mStr] = yyyyMm.split("-");
  const y = parseInt(yStr, 10);
  const m = parseInt(mStr, 10);
  if (isNaN(y) || isNaN(m)) return yyyyMm;
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function ViagensViewInner({ isActive = true }: { isActive?: boolean }) {
  const { sheetData, showToast } = useApp();
  const [mounted, setMounted] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [rows, setRows] = useState<string[][]>(DEFAULT_ROWS);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingMonth, setIsLoadingMonth] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // Fast lookup map: convênio -> { municipio, comissao } for instant autofill
  const convenioLookup = useMemo(() => {
    const map = new Map<string, { municipio: string; comissao: string }>();
    sheetData.forEach((row) => {
      const conv = String(row[0] || "").trim();
      if (!conv) return;
      map.set(conv.toLowerCase(), {
        municipio: String(row[2] || "").trim(),
        comissao: String(row[12] || "").trim(),
      });
    });
    return map;
  }, [sheetData]);

  const loadMonthData = useCallback(async (month: string) => {
    if (!month) return;
    setIsLoadingMonth(true);
    setIsDirty(false);

    // 1. Server backend API
    try {
      const response = await fetch(`/api/viagens?month=${encodeURIComponent(month)}`);
      if (response.ok) {
        const resJson = await response.json();
        if (resJson && Array.isArray(resJson.rows)) {
          const sanitized = sanitizeRows(resJson.rows);
          setRows(sanitized.length > 0 ? sanitized : DEFAULT_ROWS());
          setIsLoadingMonth(false);
          return;
        }
      }
    } catch {
      // Fallback to localStorage below
    }

    // 2. LocalStorage fallback
    try {
      const saved = localStorage.getItem(`viagens:${month}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.rows)) {
          const sanitized = sanitizeRows(parsed.rows);
          setRows(sanitized.length > 0 ? sanitized : DEFAULT_ROWS());
          setIsLoadingMonth(false);
          return;
        }
      }
    } catch {
      // ignore
    }

    setRows(DEFAULT_ROWS());
    setIsLoadingMonth(false);
  }, []);

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    setSelectedMonth(currentMonth);
    loadMonthData(currentMonth);
  }, [loadMonthData]);

  const formattedMonthLabel = useMemo(() => {
    if (!selectedMonth) return "";
    const [yyyy, mm] = selectedMonth.split("-");
    const monthName = MONTH_NAMES[parseInt(mm, 10) - 1] || mm;
    return `${monthName} / ${yyyy}`;
  }, [selectedMonth]);

  const todayBR = useMemo(() => new Date().toLocaleDateString("pt-BR"), []);

  const filledRows = useMemo(
    () => rows.filter((r) => r.some((cell) => cell.trim() !== "")),
    [rows]
  );

  const uniqueMunicipios = useMemo(() => {
    const set = new Set<string>();
    filledRows.forEach((r) => {
      const m = r[2].trim().toLowerCase();
      if (m) set.add(m);
    });
    return set.size;
  }, [filledRows]);

  // Rows shown in print: only filled rows, or 6 clean ruled lines if table is blank
  const printRows = useMemo(
    () => (filledRows.length > 0 ? filledRows : Array.from({ length: 6 }, EMPTY_ROW)),
    [filledRows]
  );

  const selectMonth = (m: string) => {
    if (!m) return;
    setSelectedMonth(m);
    loadMonthData(m);
  };

  const updateCell = (rIdx: number, cIdx: number, val: string) => {
    setIsDirty(true);
    setRows((prev) => {
      const next = [...prev];
      const updatedRow = [...next[rIdx]];
      updatedRow[cIdx] = val;
      next[rIdx] = updatedRow;
      return next;
    });
  };

  const handleCellInput = (rIdx: number, cIdx: number, val: string) => {
    const finalVal = cIdx === 3 || cIdx === 4 ? formatDDMM(val) : val;
    updateCell(rIdx, cIdx, finalVal);
  };

  const handleCellBlur = (rIdx: number, cIdx: number, val: string) => {
    if (cIdx === 3 || cIdx === 4) {
      const normalized = normalizeDDMM(val);
      if (normalized !== val) updateCell(rIdx, cIdx, normalized);
      return;
    }

    // Smart autofill: when a known Convênio is typed in col 1, fill empty Município & Comissão
    if (cIdx === 1 && val.trim()) {
      const match = convenioLookup.get(val.trim().toLowerCase());
      if (match) {
        setRows((prev) => {
          const cur = prev[rIdx];
          if (!cur) return prev;
          const needMun = !cur[2].trim() && match.municipio;
          const needCom = !cur[0].trim() && match.comissao;
          if (!needMun && !needCom) return prev;
          const next = [...prev];
          const updated = [...cur];
          if (needMun) updated[2] = match.municipio;
          if (needCom) updated[0] = match.comissao;
          next[rIdx] = updated;
          return next;
        });
      }
    }
  };

  const addRow = () => {
    setRows((prev) => [...prev, EMPTY_ROW()]);
  };

  const removeRow = (rIdx: number) => {
    setIsDirty(true);
    setRows((prev) => {
      if (prev.length <= 1) return [EMPTY_ROW()];
      return prev.filter((_, idx) => idx !== rIdx);
    });
  };

  const handleSave = useCallback(async () => {
    if (!selectedMonth || isSaving) return;
    setIsSaving(true);
    const toSave = rows.filter((r) => r.some((cell) => cell.trim() !== ""));

    try {
      localStorage.setItem(`viagens:${selectedMonth}`, JSON.stringify({ month: selectedMonth, rows: toSave }));
    } catch {
      // ignore quota errors
    }

    let savedOnServer = false;
    try {
      const response = await fetch("/api/viagens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month: selectedMonth, rows: toSave }),
      });
      if (response.ok) savedOnServer = true;
    } catch {
      // handled via toast
    } finally {
      setIsSaving(false);
    }

    setIsDirty(false);
    if (savedOnServer) {
      showToast(`Relação de viagens salva • ${formattedMonthLabel}`);
    } else {
      showToast(`Salva localmente • ${formattedMonthLabel}`, false);
    }
  }, [selectedMonth, isSaving, rows, formattedMonthLabel, showToast]);

  const executeClear = async () => {
    setRows(DEFAULT_ROWS());
    setIsDirty(false);
    try {
      localStorage.removeItem(`viagens:${selectedMonth}`);
    } catch {
      // ignore
    }

    try {
      const response = await fetch("/api/viagens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month: selectedMonth, rows: [] }),
      });
      if (response.ok) {
        showToast("Registros do mês apagados com sucesso!");
      } else {
        showToast("Erro ao apagar dados no servidor", false);
      }
    } catch {
      showToast("Erro de rede ao apagar dados", false);
    }
  };

  // Keyboard shortcut: Ctrl/Cmd + S saves when active
  useEffect(() => {
    if (!isActive) return;
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleSave();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, handleSave]);

  const topbarSlot =
    mounted && typeof document !== "undefined"
      ? document.getElementById("topbar-actions-slot")
      : null;

  return (
    <div className="viagens-workspace flex flex-col flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1 print:overflow-visible print:pr-0">
      {/* Dedicated print rules for crisp A4 portrait institutional output (active tab only) */}
      {isActive && (
        <style
          dangerouslySetInnerHTML={{
            __html: `
          @media print {
            @page {
              size: A4 portrait;
              margin: 14mm 15mm;
            }

            html, body {
              background: #ffffff !important;
              color: #0f172a !important;
              height: auto !important;
              min-height: 0 !important;
              overflow: visible !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            .viagens-print-sheet {
              max-width: 100% !important;
              width: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
              border: 0 !important;
              border-radius: 0 !important;
              box-shadow: none !important;
              background: #ffffff !important;
            }

            .viagens-print-table {
              width: 100% !important;
              border-collapse: collapse !important;
              table-layout: fixed !important;
            }

            .viagens-print-table thead {
              display: table-header-group !important;
            }

            .viagens-print-table tr {
              break-inside: avoid !important;
              page-break-inside: avoid !important;
            }

            .viagens-print-table th,
            .viagens-print-table td {
              border: 0.8pt solid #cbd5e1 !important;
              padding: 6.5pt 7pt !important;
              font-size: 9pt !important;
              line-height: 1.35 !important;
              color: #0f172a !important;
              word-wrap: break-word !important;
            }

            .viagens-print-table th {
              background: #f1f5f9 !important;
              font-weight: 700 !important;
              font-size: 8pt !important;
              letter-spacing: 0.04em !important;
              color: #334155 !important;
            }
          }
        `,
          }}
        />
      )}

      {/* Contextual Topbar Actions (macOS Document Toolbar) */}
      {isActive &&
        topbarSlot &&
        createPortal(
          <div className="no-print flex items-center gap-2 flex-nowrap">
            {/* Month Switcher Pill */}
            <div className="inline-flex items-center h-[32px] rounded-[9px] bg-[#F4F5F8] border border-[#E3E5EB] p-0.5">
              <button
                type="button"
                onClick={() => selectMonth(shiftMonth(selectedMonth, -1))}
                className="h-[26px] w-[26px] rounded-[7px] hover:bg-white text-[#525866] hover:text-[#111215] inline-flex items-center justify-center border-0 bg-transparent cursor-pointer transition-colors"
                title="Mês anterior"
                aria-label="Mês anterior"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <input
                id="viagens-month-input"
                type="month"
                value={selectedMonth}
                onChange={(e) => selectMonth(e.target.value)}
                aria-label="Selecionar mês de referência"
                className="h-[26px] px-2 text-[12px] font-semibold bg-transparent border-0 outline-none cursor-pointer text-[#111215]"
              />
              <button
                type="button"
                onClick={() => selectMonth(shiftMonth(selectedMonth, 1))}
                className="h-[26px] w-[26px] rounded-[7px] hover:bg-white text-[#525866] hover:text-[#111215] inline-flex items-center justify-center border-0 bg-transparent cursor-pointer transition-colors"
                title="Próximo mês"
                aria-label="Próximo mês"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={addRow}
              className="btn-ceramic h-[32px] px-3 rounded-[9px] inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#525866]" />
              <span className="hidden sm:inline">Nova linha</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-ceramic h-[32px] px-3 rounded-[9px] inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer"
              title="Imprimir relação de viagens (A4)"
            >
              <Printer className="w-3.5 h-3.5 text-[#525866]" />
              <span className="hidden sm:inline">Imprimir</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="btn-obsidian h-[32px] px-3.5 rounded-[9px] inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer disabled:opacity-60"
              title="Salvar tabela (Ctrl+S)"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? "Salvando..." : "Salvar"}</span>
            </button>
          </div>,
          topbarSlot
        )}

      {/* Screen Context Header + Soft 3D Status Pills */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2.5 max-w-[980px] w-full mx-auto">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111215] leading-tight mr-1">
            Relação de Viagens
          </h1>
          <span className="soft-3d-pill pill-blue text-[11px] tabular-nums">
            <span className="soft-3d-dot" />
            <span>
              {filledRows.length} {filledRows.length === 1 ? "viagem" : "viagens"}
            </span>
          </span>
          <span className="soft-3d-pill pill-slate text-[11px] tabular-nums">
            <span className="soft-3d-dot" />
            <span>
              {uniqueMunicipios} {uniqueMunicipios === 1 ? "município" : "municípios"}
            </span>
          </span>
          {isLoadingMonth ? (
            <span className="soft-3d-pill pill-slate text-[11px]">Carregando...</span>
          ) : isDirty ? (
            <span className="soft-3d-pill pill-amber text-[11px]">
              <span className="soft-3d-dot" />
              <span>Alterações pendentes</span>
            </span>
          ) : (
            <span className="soft-3d-pill pill-emerald text-[11px]">
              <span className="soft-3d-dot" />
              <span>Sincronizado</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsConfirmOpen(true)}
          className="soft-3d-pill pill-crimson text-[11px] py-1 px-3 cursor-pointer active:scale-[0.97] transition-transform"
        >
          <Trash2 className="w-3 h-3" />
          <span>Limpar mês</span>
        </button>
      </div>

      {/* Centered Crisp A4 Institutional Document Surface */}
      <div className="viagens-print-sheet surface-card max-w-[980px] w-full mx-auto p-5 sm:p-8 flex flex-col gap-5 mb-4">
        {/* Institutional Header (CAR + Governo da Bahia) */}
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-between w-full gap-4 mb-4 print:mb-5">
            <div className="h-9 sm:h-11 print:h-11 w-auto flex items-center">
              <img
                src="/imagens/logo-car.png"
                alt="CAR — Companhia de Desenvolvimento e Ação Regional"
                className="h-full w-auto object-contain"
              />
            </div>

            <div className="h-9 sm:h-11 print:h-11 w-auto flex items-center">
              <img
                src="https://www.ba.gov.br/comunicacao/modules/custom/bagov_base_blocks/assets/images/logo-governo-rodape.png"
                alt="Governo do Estado da Bahia"
                className="h-full w-auto object-contain"
              />
            </div>
          </div>

          <div className="text-center w-full border-t border-[#ECEEF2] pt-4 print:border-slate-300 print:pt-3">
            <h2 className="text-[14px] sm:text-[15px] font-bold tracking-[0.12em] uppercase text-[#111215] print:text-[12pt] print:text-slate-900">
              Relação de Viagens
            </h2>
            <p className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#7C828F] mt-1 print:text-[8.5pt] print:text-slate-600">
              Setor de Tomada de Contas Especial (TCE) — CAR
            </p>

            <div className="mt-3 flex justify-center">
              <span className="soft-3d-pill pill-slate text-[11px] uppercase tracking-[0.05em] px-3.5 py-1 print:border print:border-slate-300 print:bg-slate-50 print:shadow-none print:text-slate-900">
                <Calendar className="w-3 h-3 text-[#525866] print:hidden" />
                <span>Mês de Referência: {formattedMonthLabel}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Screen Interactive Editor Table */}
        <div className="no-print w-full overflow-x-auto rounded-[14px] border border-[#E6E8EE] bg-white custom-scrollbar">
          <datalist id="viagens-comissao-list">
            <option value="João Rios" />
            <option value="Iraildes" />
            <option value="Pedro Soares" />
            <option value="Pablo" />
          </datalist>

          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F8F9FB] border-b border-[#E6E8EE] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#646A77]">
                <th className="py-2.5 px-2.5 w-10 text-center border-r border-[#ECEEF2]">#</th>
                <th className="py-2.5 px-3 border-r border-[#ECEEF2] w-[26%]">Comissão</th>
                <th className="py-2.5 px-3 border-r border-[#ECEEF2] w-[14%] text-center">
                  Convênio
                </th>
                <th className="py-2.5 px-3 border-r border-[#ECEEF2]">Município</th>
                <th className="py-2.5 px-3 border-r border-[#ECEEF2] w-[112px] text-center">
                  Data Saída
                </th>
                <th className="py-2.5 px-3 border-r border-[#ECEEF2] w-[112px] text-center">
                  Data Retorno
                </th>
                <th className="py-2.5 px-2 w-10 text-center" aria-label="Ações" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F1F5] text-[12.5px]">
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="group bg-white hover:bg-[#FAFBFD] transition-colors"
                >
                  <td className="py-1.5 px-2 text-center text-[11px] font-semibold text-[#9CA3AF] tabular-nums border-r border-[#F0F1F5] select-none">
                    {rIdx + 1}
                  </td>

                  {row.map((cellVal, cIdx) => {
                    const isCentered = cIdx === 1 || cIdx === 3 || cIdx === 4;
                    const placeholders = [
                      "Nome da comissão...",
                      "Ex.: 15024",
                      "Município de destino...",
                      "DD/MM",
                      "DD/MM",
                    ];

                    return (
                      <td
                        key={cIdx}
                        className="p-1 border-r border-[#F0F1F5]"
                      >
                        <input
                          type="text"
                          list={cIdx === 0 ? "viagens-comissao-list" : undefined}
                          value={cellVal}
                          onChange={(e) => handleCellInput(rIdx, cIdx, e.target.value)}
                          onBlur={(e) => handleCellBlur(rIdx, cIdx, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && rIdx === rows.length - 1) {
                              e.preventDefault();
                              addRow();
                            }
                          }}
                          placeholder={placeholders[cIdx]}
                          className={`w-full h-8 px-2.5 rounded-[8px] bg-transparent text-[12.5px] font-medium text-[#111215] placeholder-[#B6BCC8] outline-none transition-colors focus:bg-[#F4F6FA] focus:ring-1 focus:ring-[#2563EB]/30 ${
                            isCentered ? "text-center font-geist-mono" : "text-left"
                          }`}
                        />
                      </td>
                    );
                  })}

                  <td className="p-1 text-center">
                    <button
                      type="button"
                      onClick={() => removeRow(rIdx)}
                      className="h-7 w-7 rounded-[7px] inline-flex items-center justify-center text-[#B0B6C2] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-rose-50 hover:text-rose-600 transition-all border-0 bg-transparent cursor-pointer"
                      title="Remover linha"
                      aria-label={`Remover linha ${rIdx + 1}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Screen Helpful Footer Row */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1 text-[11.5px] text-[#7C828F]">
          <p>
            Dica: ao digitar um <strong className="font-semibold text-[#525866]">Convênio</strong>{" "}
            já cadastrado na planilha, o município e a comissão são preenchidos automaticamente.
          </p>
          <button
            type="button"
            onClick={addRow}
            className="soft-3d-pill pill-slate text-[11px] py-1 px-3 cursor-pointer active:scale-[0.97] transition-transform"
          >
            <Plus className="w-3 h-3" />
            <span>Adicionar linha</span>
          </button>
        </div>

        {/* Print-Only Publication Table (zero input chrome, empty trailing rows stripped, crisp A4 borders) */}
        <div className="hidden print:block">
          <table className="viagens-print-table">
            <thead>
              <tr>
                <th style={{ width: "6%", textAlign: "center" }}>Nº</th>
                <th style={{ width: "28%", textAlign: "left" }}>COMISSÃO</th>
                <th style={{ width: "14%", textAlign: "center" }}>CONVÊNIO</th>
                <th style={{ width: "28%", textAlign: "left" }}>MUNICÍPIO</th>
                <th style={{ width: "12%", textAlign: "center" }}>SAÍDA</th>
                <th style={{ width: "12%", textAlign: "center" }}>RETORNO</th>
              </tr>
            </thead>
            <tbody>
              {printRows.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ textAlign: "center", fontWeight: 600 }}>{idx + 1}</td>
                  <td style={{ textAlign: "left", fontWeight: 500 }}>{row[0] || "\u00A0"}</td>
                  <td style={{ textAlign: "center", fontFamily: "monospace", fontWeight: 600 }}>
                    {row[1] || "\u00A0"}
                  </td>
                  <td style={{ textAlign: "left" }}>{row[2] || "\u00A0"}</td>
                  <td style={{ textAlign: "center", fontFamily: "monospace" }}>
                    {row[3] || "\u00A0"}
                  </td>
                  <td style={{ textAlign: "center", fontFamily: "monospace" }}>
                    {row[4] || "\u00A0"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Print Official Signature & Metadata Footer */}
          <div className="mt-12 pt-4 border-t border-slate-200 flex items-end justify-between text-[8.5pt] text-slate-600">
            <div>
              <p className="font-semibold text-slate-800">
                Total de viagens programadas: {filledRows.length}
              </p>
              <p className="mt-0.5 text-slate-500">
                Documento emitido pelo Portal Tomada de Contas Especial em {todayBR}
              </p>
            </div>
            <div className="text-center w-64 pt-6 border-t border-slate-400">
              <p className="font-semibold text-slate-800">Coordenação — Setor TCE / CAR</p>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Clear Dialog */}
      {isConfirmOpen && (
        <div className="no-print fixed inset-0 bg-black/25 z-[200] flex items-center justify-center p-4">
          <div className="surface-card max-w-sm w-full p-6 flex flex-col items-center text-center shadow-2xl">
            <div className="w-11 h-11 rounded-full bg-rose-50 border border-rose-200/70 flex items-center justify-center text-rose-600 mb-3.5">
              <Trash2 className="w-5 h-5" />
            </div>
            <h3 className="text-[14px] font-semibold text-[#111215]">Apagar registros do mês?</h3>
            <p className="text-[12px] text-[#646A77] mt-1.5 leading-relaxed">
              Todos os lançamentos de viagens de{" "}
              <strong className="text-[#111215] font-semibold">{formattedMonthLabel}</strong> serão
              removidos permanentemente.
            </p>
            <div className="flex gap-2.5 w-full mt-5">
              <button
                type="button"
                onClick={() => setIsConfirmOpen(false)}
                className="btn-ceramic flex-1 h-9 rounded-[10px] text-[12px] font-medium cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsConfirmOpen(false);
                  executeClear();
                }}
                className="flex-1 h-9 rounded-[10px] bg-rose-600 hover:bg-rose-700 text-white text-[12px] font-semibold cursor-pointer border-0 transition-colors"
              >
                Apagar tudo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const ViagensView = React.memo(ViagensViewInner);
export default ViagensView;
