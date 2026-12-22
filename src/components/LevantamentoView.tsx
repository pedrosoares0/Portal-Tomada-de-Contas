"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Clock,
  Download,
  Filter,
  Info,
  PanelTopClose,
  PanelTopOpen,
  Printer,
  X,
} from "lucide-react";
import type { Convenio } from "@/types/levantamento";
import {
  formatarTermo,
  METADADOS_RELATORIO,
  obterConveniosAtualizados,
} from "@/components/levantamento/data/convenios";
import {
  ASSOCIACOES,
  METADADOS_ASSOCIACOES,
  obterAssociacoesAtualizadas,
} from "@/components/levantamento/data/associacoes";
import {
  LINHAS_PRD_EM_ANDAMENTO,
  PROCESSOS_PRD,
  type ProcessoPrd,
} from "@/components/levantamento/data/processosPrd";
import { PillNav, type PillNavItem } from "./levantamento/PillNav";
import { ExecutiveSummary, type FiltroFaixa } from "./levantamento/ExecutiveSummary";
import { FilterBar, type FiltroTipo, type OpcaoFiltroTipo } from "./levantamento/FilterBar";
import {
  ConveniosTable,
  type CampoOrdenacao,
  type DirecaoOrdenacao,
} from "./levantamento/ConveniosTable";
import { ConvenioDetailSheet } from "./levantamento/ConvenioDetailSheet";
import { PrdExecutiveSummary } from "./levantamento/PrdExecutiveSummary";
import {
  PrdFilterBar,
  type FiltroAndamentoPrd,
  type FiltroStatusPrd,
} from "./levantamento/PrdFilterBar";
import {
  PrdTable,
  type CampoOrdenacaoPrd,
  type DirecaoOrdenacaoPrd,
} from "./levantamento/PrdTable";
import { PrdDetailSheet } from "./levantamento/PrdDetailSheet";

export type PaginaRelatorio = "convenios" | "associacoes" | "prd";

const ABAS_NAVEGACAO: {
  pagina: PaginaRelatorio;
  rotuloBotao: string;
  tituloCompleto: string;
  subtitulo: string;
}[] = [
  {
    pagina: "convenios",
    rotuloBotao: "Prefeituras",
    tituloCompleto: "Prefeituras e Consórcios",
    subtitulo: "Convênios vencidos sem tomada de contas",
  },
  {
    pagina: "associacoes",
    rotuloBotao: "Associação",
    tituloCompleto: "Associações e Cooperativas",
    subtitulo: "Convênios vencidos sem tomada de contas",
  },
  {
    pagina: "prd",
    rotuloBotao: "PRD",
    tituloCompleto: "Reparação de Danos (PRD)",
    subtitulo: "Processos TCE — débitos, devoluções e menções à CAR",
  },
];

const ITENS_NAV: PillNavItem<PaginaRelatorio>[] = ABAS_NAVEGACAO.map((aba) => ({
  value: aba.pagina,
  label: aba.rotuloBotao,
  title: aba.tituloCompleto,
}));

const OPCOES_TIPO_ASSOCIACOES: OpcaoFiltroTipo[] = [
  { valor: "Todos", rotulo: "Todos", total: ASSOCIACOES.length },
  {
    valor: "Associação",
    rotulo: "Associações",
    total: ASSOCIACOES.filter((c) => c.tipo === "Associação").length,
  },
  {
    valor: "Cooperativa",
    rotulo: "Cooperativas",
    total: ASSOCIACOES.filter((c) => c.tipo === "Cooperativa").length,
  },
  {
    valor: "Outras",
    rotulo: "Outras",
    total: ASSOCIACOES.filter((c) => c.tipo === "Outras").length,
  },
];

const ROTULO_FAIXA_PRAZO: Record<Exclude<FiltroFaixa, "todas">, string> = {
  vermelho: "Mais de 90 dias",
  "30a89": "Entre 30 e 89 dias",
  laranja: "60 a 89 dias",
  amarelo: "30 a 59 dias",
  verde: "Menos de 30 dias",
};

interface ChipFiltro {
  chave: string;
  rotulo: string;
  onRemover: () => void;
}

function ResumoFiltrosAtivos({
  exibindo,
  total,
  chips,
  onLimparTudo,
}: {
  exibindo: number;
  total: number;
  chips: ChipFiltro[];
  onLimparTudo: () => void;
}) {
  if (chips.length === 0) return null;

  return (
    <div className="no-print flex flex-wrap items-center gap-1.5 px-1 text-xs text-[#646a77]">
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#515154]">
        <Filter className="h-3 w-3 text-emerald-600" />
        <span>
          Exibindo <strong className="font-bold text-[#15171a] tabular-nums">{exibindo}</strong> de{" "}
          <strong className="font-bold text-[#15171a] tabular-nums">{total}</strong>
        </span>
      </span>
      <span aria-hidden className="text-black/20">
        ·
      </span>
      {chips.map((chip) => (
        <button
          key={chip.chave}
          type="button"
          onClick={chip.onRemover}
          className="apple-press inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-500/25 hover:bg-emerald-500/18 cursor-pointer border-0"
          title={`Remover filtro: ${chip.rotulo}`}
        >
          <span>{chip.rotulo}</span>
          <X className="h-3 w-3 shrink-0" />
        </button>
      ))}
      <button
        type="button"
        onClick={onLimparTudo}
        className="ml-0.5 text-[11px] font-semibold text-[#646a77] underline decoration-black/20 underline-offset-2 hover:text-[#15171a] cursor-pointer bg-transparent border-0"
      >
        Limpar tudo
      </button>
    </div>
  );
}

function normalizarBusca(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function chaveDataLocal(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function filtrarListaConvenios(
  lista: Convenio[],
  filtros: {
    busca: string;
    tipo: FiltroTipo;
    situacaoFinanceira: string;
    programa: string;
    gestor: string;
  }
): Convenio[] {
  const termo = normalizarBusca(filtros.busca.trim());
  return lista.filter((c) => {
    if (filtros.tipo !== "Todos" && c.tipo !== filtros.tipo) return false;
    if (
      filtros.situacaoFinanceira !== "Todas" &&
      c.situacaoFinanceira !== filtros.situacaoFinanceira
    ) {
      return false;
    }
    if (filtros.programa !== "Todos" && c.programa !== filtros.programa) return false;
    if (filtros.gestor !== "Todos" && c.gestorPrograma !== filtros.gestor) return false;

    if (termo) {
      const alvo = normalizarBusca(
        `${c.instrumento} ${formatarTermo(c.instrumento)} ${c.municipio} ${c.entidade} ${c.programa} ${c.situacaoFisica} ${c.situacaoFinanceira} ${c.gestorPrograma} ${c.meta} ${c.estagio}`
      );
      if (!alvo.includes(termo)) return false;
    }
    return true;
  });
}

function ordenarEFiltrarFaixaConvenios(
  base: Convenio[],
  faixaPrazo: FiltroFaixa,
  campoOrdenacao: CampoOrdenacao,
  direcaoOrdenacao: DirecaoOrdenacao
): Convenio[] {
  const filtrados =
    faixaPrazo === "todas"
      ? base
      : faixaPrazo === "30a89"
        ? base.filter((c) => c.faixaPrazo === "laranja" || c.faixaPrazo === "amarelo")
        : base.filter((c) => c.faixaPrazo === faixaPrazo);

  return [...filtrados].sort((a, b) => {
    const fator = direcaoOrdenacao === "asc" ? 1 : -1;
    const valA = a[campoOrdenacao];
    const valB = b[campoOrdenacao];

    if (typeof valA === "number" && typeof valB === "number") {
      return (valA - valB) * fator;
    }
    return String(valA).localeCompare(String(valB), "pt-BR", { numeric: true }) * fator;
  });
}

function LevantamentoViewInner({ isActive = true }: { isActive?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [paginaAtiva, setPaginaAtiva] = useState<PaginaRelatorio>("convenios");
  const [abasMontadas, setAbasMontadas] = useState<Record<PaginaRelatorio, boolean>>({
    convenios: true,
    associacoes: false,
    prd: false,
  });
  const [ocultarResumo, setOcultarResumo] = useState(false);
  const [hoje, setHoje] = useState(() => new Date());

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setAbasMontadas((prev) => (prev[paginaAtiva] ? prev : { ...prev, [paginaAtiva]: true }));
  }, [paginaAtiva]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const agora = new Date();
      setHoje((prev) => (chaveDataLocal(prev) === chaveDataLocal(agora) ? prev : agora));
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const dataReferenciaBR = useMemo(() => hoje.toLocaleDateString("pt-BR"), [hoje]);
  const conveniosAtualizados = useMemo(() => obterConveniosAtualizados(hoje), [hoje]);
  const associacoesAtualizadas = useMemo(() => obterAssociacoesAtualizadas(hoje), [hoje]);

  // Aba Prefeituras e Consórcios
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState<FiltroTipo>("Todos");
  const [faixaPrazo, setFaixaPrazo] = useState<FiltroFaixa>("todas");
  const [situacaoFinanceira, setSituacaoFinanceira] = useState("Todas");
  const [programa, setPrograma] = useState("Todos");
  const [gestor, setGestor] = useState("Todos");
  const [campoOrdenacao, setCampoOrdenacao] = useState<CampoOrdenacao>("prazo");
  const [direcaoOrdenacao, setDirecaoOrdenacao] = useState<DirecaoOrdenacao>("desc");
  const [selecionadoInstrumento, setSelecionadoInstrumento] = useState<string | null>(null);

  // Aba Associações e Cooperativas
  const [buscaAssoc, setBuscaAssoc] = useState("");
  const [tipoAssoc, setTipoAssoc] = useState<FiltroTipo>("Todos");
  const [faixaPrazoAssoc, setFaixaPrazoAssoc] = useState<FiltroFaixa>("todas");
  const [situacaoFinanceiraAssoc, setSituacaoFinanceiraAssoc] = useState("Todas");
  const [programaAssoc, setProgramaAssoc] = useState("Todos");
  const [gestorAssoc, setGestorAssoc] = useState("Todos");
  const [campoOrdenacaoAssoc, setCampoOrdenacaoAssoc] = useState<CampoOrdenacao>("prazo");
  const [direcaoOrdenacaoAssoc, setDirecaoOrdenacaoAssoc] = useState<DirecaoOrdenacao>("desc");
  const [selecionadoAssocInstrumento, setSelecionadoAssocInstrumento] = useState<string | null>(
    null
  );

  // Aba PRD
  const [buscaPrd, setBuscaPrd] = useState("");
  const [filtroAndamentoPrd, setFiltroAndamentoPrd] = useState<FiltroAndamentoPrd>("Todos");
  const [filtroDebitoPrd, setFiltroDebitoPrd] = useState<FiltroStatusPrd>("Todos");
  const [filtroMencaoCarPrd, setFiltroMencaoCarPrd] = useState<FiltroStatusPrd>("Todos");
  const [campoOrdenacaoPrd, setCampoOrdenacaoPrd] = useState<CampoOrdenacaoPrd>("processoTce");
  const [direcaoOrdenacaoPrd, setDirecaoOrdenacaoPrd] = useState<DirecaoOrdenacaoPrd>("asc");
  const [selecionadoPrdId, setSelecionadoPrdId] = useState<number | null>(null);

  const temFiltrosAtivos =
    busca.trim() !== "" ||
    tipo !== "Todos" ||
    faixaPrazo !== "todas" ||
    situacaoFinanceira !== "Todas" ||
    programa !== "Todos" ||
    gestor !== "Todos";

  function limparFiltros() {
    setBusca("");
    setTipo("Todos");
    setFaixaPrazo("todas");
    setSituacaoFinanceira("Todas");
    setPrograma("Todos");
    setGestor("Todos");
  }

  function alternarOrdenacao(campo: CampoOrdenacao) {
    if (campoOrdenacao === campo) {
      setDirecaoOrdenacao((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setCampoOrdenacao(campo);
      setDirecaoOrdenacao(campo === "prazo" ? "desc" : "asc");
    }
  }

  const temFiltrosAssocAtivos =
    buscaAssoc.trim() !== "" ||
    tipoAssoc !== "Todos" ||
    faixaPrazoAssoc !== "todas" ||
    situacaoFinanceiraAssoc !== "Todas" ||
    programaAssoc !== "Todos" ||
    gestorAssoc !== "Todos";

  function limparFiltrosAssoc() {
    setBuscaAssoc("");
    setTipoAssoc("Todos");
    setFaixaPrazoAssoc("todas");
    setSituacaoFinanceiraAssoc("Todas");
    setProgramaAssoc("Todos");
    setGestorAssoc("Todos");
  }

  function alternarOrdenacaoAssoc(campo: CampoOrdenacao) {
    if (campoOrdenacaoAssoc === campo) {
      setDirecaoOrdenacaoAssoc((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setCampoOrdenacaoAssoc(campo);
      setDirecaoOrdenacaoAssoc(campo === "prazo" ? "desc" : "asc");
    }
  }

  const conveniosBase = useMemo(
    () =>
      filtrarListaConvenios(conveniosAtualizados, {
        busca,
        tipo,
        situacaoFinanceira,
        programa,
        gestor,
      }),
    [conveniosAtualizados, busca, tipo, situacaoFinanceira, programa, gestor]
  );

  const conveniosFiltradosEOrdenados = useMemo(
    () =>
      ordenarEFiltrarFaixaConvenios(conveniosBase, faixaPrazo, campoOrdenacao, direcaoOrdenacao),
    [conveniosBase, faixaPrazo, campoOrdenacao, direcaoOrdenacao]
  );

  const associacoesBase = useMemo(
    () =>
      filtrarListaConvenios(associacoesAtualizadas, {
        busca: buscaAssoc,
        tipo: tipoAssoc,
        situacaoFinanceira: situacaoFinanceiraAssoc,
        programa: programaAssoc,
        gestor: gestorAssoc,
      }),
    [
      associacoesAtualizadas,
      buscaAssoc,
      tipoAssoc,
      situacaoFinanceiraAssoc,
      programaAssoc,
      gestorAssoc,
    ]
  );

  const associacoesFiltradasEOrdenadas = useMemo(
    () =>
      ordenarEFiltrarFaixaConvenios(
        associacoesBase,
        faixaPrazoAssoc,
        campoOrdenacaoAssoc,
        direcaoOrdenacaoAssoc
      ),
    [associacoesBase, faixaPrazoAssoc, campoOrdenacaoAssoc, direcaoOrdenacaoAssoc]
  );

  const convenioSelecionado: Convenio | null = useMemo(() => {
    if (!selecionadoInstrumento) return null;
    return conveniosAtualizados.find((c) => c.instrumento === selecionadoInstrumento) ?? null;
  }, [conveniosAtualizados, selecionadoInstrumento]);

  const associacaoSelecionada: Convenio | null = useMemo(() => {
    if (!selecionadoAssocInstrumento) return null;
    return (
      associacoesAtualizadas.find((c) => c.instrumento === selecionadoAssocInstrumento) ?? null
    );
  }, [associacoesAtualizadas, selecionadoAssocInstrumento]);

  const processosPrdBaseFiltradosEOrdenados = useMemo(() => {
    const termo = normalizarBusca(buscaPrd.trim());
    return PROCESSOS_PRD.filter((registro) => {
      if (filtroDebitoPrd !== "Todos" && registro.debitoDevolucao !== filtroDebitoPrd) {
        return false;
      }
      if (filtroMencaoCarPrd !== "Todos" && registro.mencaoCar !== filtroMencaoCarPrd) {
        return false;
      }
      if (termo) {
        const alvo = normalizarBusca(
          [
            registro.processoTce,
            registro.convenio,
            registro.resultado,
            registro.debitoDevolucao,
            registro.mencaoCar,
            registro.resolucao,
            registro.registroOriginal,
          ].join(" ")
        );
        if (!alvo.includes(termo)) return false;
      }
      return true;
    }).sort((a, b) => {
      const fator = direcaoOrdenacaoPrd === "asc" ? 1 : -1;
      return (
        String(a[campoOrdenacaoPrd]).localeCompare(String(b[campoOrdenacaoPrd]), "pt-BR", {
          numeric: true,
        }) * fator
      );
    });
  }, [buscaPrd, filtroDebitoPrd, filtroMencaoCarPrd, campoOrdenacaoPrd, direcaoOrdenacaoPrd]);

  const processosPrdFiltradosEOrdenados = useMemo(() => {
    if (filtroAndamentoPrd === "Todos") return processosPrdBaseFiltradosEOrdenados;
    return processosPrdBaseFiltradosEOrdenados.filter((registro) =>
      LINHAS_PRD_EM_ANDAMENTO.has(registro.sourceRow)
    );
  }, [processosPrdBaseFiltradosEOrdenados, filtroAndamentoPrd]);

  const processoPrdSelecionado: ProcessoPrd | null = useMemo(
    () => PROCESSOS_PRD.find((registro) => registro.sourceRow === selecionadoPrdId) ?? null,
    [selecionadoPrdId]
  );

  const temFiltrosPrdAtivos =
    buscaPrd.trim() !== "" ||
    filtroAndamentoPrd !== "Todos" ||
    filtroDebitoPrd !== "Todos" ||
    filtroMencaoCarPrd !== "Todos";

  function limparFiltrosPrd() {
    setBuscaPrd("");
    setFiltroAndamentoPrd("Todos");
    setFiltroDebitoPrd("Todos");
    setFiltroMencaoCarPrd("Todos");
  }

  function alternarOrdenacaoPrd(campo: CampoOrdenacaoPrd) {
    if (campoOrdenacaoPrd === campo) {
      setDirecaoOrdenacaoPrd((direcao) => (direcao === "asc" ? "desc" : "asc"));
    } else {
      setCampoOrdenacaoPrd(campo);
      setDirecaoOrdenacaoPrd("asc");
    }
  }

  function alterarPagina(pagina: PaginaRelatorio) {
    setPaginaAtiva(pagina);
    limparFiltros();
    limparFiltrosAssoc();
    limparFiltrosPrd();
    setSelecionadoInstrumento(null);
    setSelecionadoAssocInstrumento(null);
    setSelecionadoPrdId(null);
  }

  // Limpa filtros locais e painéis de detalhe ao sair da aba Levantamento Mensal
  useEffect(() => {
    if (!isActive) {
      setBusca("");
      setTipo("Todos");
      setFaixaPrazo("todas");
      setSituacaoFinanceira("Todas");
      setPrograma("Todos");
      setGestor("Todos");
      setBuscaAssoc("");
      setTipoAssoc("Todos");
      setFaixaPrazoAssoc("todas");
      setSituacaoFinanceiraAssoc("Todas");
      setProgramaAssoc("Todos");
      setGestorAssoc("Todos");
      setBuscaPrd("");
      setFiltroAndamentoPrd("Todos");
      setFiltroDebitoPrd("Todos");
      setFiltroMencaoCarPrd("Todos");
      setSelecionadoInstrumento(null);
      setSelecionadoAssocInstrumento(null);
      setSelecionadoPrdId(null);
    }
  }, [isActive]);

  function exportarListaConveniosCSV(lista: Convenio[], nomeArquivo: string) {
    const cabecalho = [
      "Instrumentos",
      "Municípios",
      "Tipo",
      "Entidade",
      "Programa",
      "Gestor",
      "Meta",
      "Situação Física",
      "Vigência",
      "Prazo",
      "Situação Financeira",
      "Estágio",
    ];

    const linhas = lista.map((c) =>
      [
        formatarTermo(c.instrumento),
        c.municipio,
        c.tipo,
        c.entidade,
        c.programa,
        c.gestorPrograma,
        c.meta,
        c.situacaoFisica,
        c.vigencia,
        String(c.prazo),
        c.situacaoFinanceira,
        c.estagio,
      ]
        .map((campo) => `"${campo.replace(/"/g, '""')}"`)
        .join(";")
    );

    const conteudo = "\uFEFF" + [cabecalho.join(";"), ...linhas].join("\r\n");
    const blob = new Blob([conteudo], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = nomeArquivo;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportarPrdCSV() {
    const cabecalho = [
      "Processo TCE",
      "Convênio",
      "Resultado / decisão (texto original)",
      "Há débito/devolução?",
      "Menção à CAR?",
      "Resolução",
      "Registro original",
    ];

    const linhas = processosPrdFiltradosEOrdenados.map((registro) =>
      [
        registro.processoTce,
        registro.convenio,
        registro.resultado,
        registro.debitoDevolucao,
        registro.mencaoCar,
        registro.resolucao,
        registro.registroOriginal,
      ]
        .map((campo) => `"${campo.replace(/"/g, '""')}"`)
        .join(";")
    );

    const conteudo = "\uFEFF" + [cabecalho.join(";"), ...linhas].join("\r\n");
    const blob = new Blob([conteudo], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "processos-prd.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportarVisaoAtivaCSV() {
    if (paginaAtiva === "prd") {
      exportarPrdCSV();
    } else if (paginaAtiva === "associacoes") {
      exportarListaConveniosCSV(
        associacoesFiltradasEOrdenadas,
        "convenios-associacoes-vencidos.csv"
      );
    } else {
      exportarListaConveniosCSV(
        conveniosFiltradosEOrdenados,
        "convenios-vencidos-sem-tomada.csv"
      );
    }
  }

  const chipsFiltrosConvenios = useMemo<ChipFiltro[]>(() => {
    const out: ChipFiltro[] = [];
    if (tipo !== "Todos") {
      out.push({ chave: "tipo", rotulo: `Tipo: ${tipo}`, onRemover: () => setTipo("Todos") });
    }
    if (faixaPrazo !== "todas") {
      out.push({
        chave: "faixa",
        rotulo: `Prazo: ${ROTULO_FAIXA_PRAZO[faixaPrazo]}`,
        onRemover: () => setFaixaPrazo("todas"),
      });
    }
    if (situacaoFinanceira !== "Todas") {
      out.push({
        chave: "fin",
        rotulo: `Financeira: ${situacaoFinanceira === "—" ? "Sem registro" : situacaoFinanceira}`,
        onRemover: () => setSituacaoFinanceira("Todas"),
      });
    }
    if (programa !== "Todos") {
      out.push({
        chave: "prog",
        rotulo: `Programa: ${programa}`,
        onRemover: () => setPrograma("Todos"),
      });
    }
    if (gestor !== "Todos") {
      out.push({
        chave: "gestor",
        rotulo: `Gestor: ${gestor}`,
        onRemover: () => setGestor("Todos"),
      });
    }
    if (busca.trim() !== "") {
      out.push({
        chave: "busca",
        rotulo: `Busca: "${busca.trim()}"`,
        onRemover: () => setBusca(""),
      });
    }
    return out;
  }, [tipo, faixaPrazo, situacaoFinanceira, programa, gestor, busca]);

  const chipsFiltrosAssoc = useMemo<ChipFiltro[]>(() => {
    const out: ChipFiltro[] = [];
    if (tipoAssoc !== "Todos") {
      out.push({
        chave: "tipo",
        rotulo: `Tipo: ${tipoAssoc}`,
        onRemover: () => setTipoAssoc("Todos"),
      });
    }
    if (faixaPrazoAssoc !== "todas") {
      out.push({
        chave: "faixa",
        rotulo: `Prazo: ${ROTULO_FAIXA_PRAZO[faixaPrazoAssoc]}`,
        onRemover: () => setFaixaPrazoAssoc("todas"),
      });
    }
    if (situacaoFinanceiraAssoc !== "Todas") {
      out.push({
        chave: "fin",
        rotulo: `Financeira: ${situacaoFinanceiraAssoc === "—" ? "Sem registro" : situacaoFinanceiraAssoc}`,
        onRemover: () => setSituacaoFinanceiraAssoc("Todas"),
      });
    }
    if (programaAssoc !== "Todos") {
      out.push({
        chave: "prog",
        rotulo: `Programa: ${programaAssoc}`,
        onRemover: () => setProgramaAssoc("Todos"),
      });
    }
    if (gestorAssoc !== "Todos") {
      out.push({
        chave: "gestor",
        rotulo: `Gestor: ${gestorAssoc}`,
        onRemover: () => setGestorAssoc("Todos"),
      });
    }
    if (buscaAssoc.trim() !== "") {
      out.push({
        chave: "busca",
        rotulo: `Busca: "${buscaAssoc.trim()}"`,
        onRemover: () => setBuscaAssoc(""),
      });
    }
    return out;
  }, [
    tipoAssoc,
    faixaPrazoAssoc,
    situacaoFinanceiraAssoc,
    programaAssoc,
    gestorAssoc,
    buscaAssoc,
  ]);

  const chipsFiltrosPrd = useMemo<ChipFiltro[]>(() => {
    const out: ChipFiltro[] = [];
    if (filtroAndamentoPrd !== "Todos") {
      out.push({
        chave: "andamento",
        rotulo: `Andamento: ${filtroAndamentoPrd}`,
        onRemover: () => setFiltroAndamentoPrd("Todos"),
      });
    }
    if (filtroDebitoPrd !== "Todos") {
      out.push({
        chave: "debito",
        rotulo: `Débito: ${filtroDebitoPrd}`,
        onRemover: () => setFiltroDebitoPrd("Todos"),
      });
    }
    if (filtroMencaoCarPrd !== "Todos") {
      out.push({
        chave: "car",
        rotulo: `Menção CAR: ${filtroMencaoCarPrd}`,
        onRemover: () => setFiltroMencaoCarPrd("Todos"),
      });
    }
    if (buscaPrd.trim() !== "") {
      out.push({
        chave: "busca",
        rotulo: `Busca: "${buscaPrd.trim()}"`,
        onRemover: () => setBuscaPrd(""),
      });
    }
    return out;
  }, [filtroAndamentoPrd, filtroDebitoPrd, filtroMencaoCarPrd, buscaPrd]);

  const abaAtual = ABAS_NAVEGACAO.find((a) => a.pagina === paginaAtiva) ?? ABAS_NAVEGACAO[0];

  const topbarSlot =
    mounted && typeof document !== "undefined"
      ? document.getElementById("topbar-actions-slot")
      : null;

  return (
    <div className="custom-scrollbar flex flex-1 min-h-0 flex-col overflow-y-auto pr-1">
      {isActive && topbarSlot &&
        createPortal(
          <div className="no-print flex items-center gap-2 flex-nowrap">
            <PillNav
              items={ITENS_NAV}
              activeValue={paginaAtiva}
              onSelect={alterarPagina}
              itemStyle="pill"
              hoverEffect="fill"
              indicator="dot"
              ariaLabel="Alternar painel do levantamento mensal"
            />

            <button
              type="button"
              onClick={() => setOcultarResumo((v) => !v)}
              className={`apple-press hidden items-center gap-1.5 rounded-full px-3 h-[31px] text-xs font-medium cursor-pointer lg:inline-flex ${
                ocultarResumo
                  ? "bg-[#18181B] text-white border-0 font-semibold"
                  : "btn-ceramic text-[#111215]"
              }`}
              title={ocultarResumo ? "Mostrar indicadores de resumo" : "Focar apenas na tabela"}
            >
              {ocultarResumo ? (
                <PanelTopOpen className="h-3.5 w-3.5" />
              ) : (
                <PanelTopClose className="h-3.5 w-3.5" />
              )}
              <span>{ocultarResumo ? "Mostrar Resumo" : "Foco na Tabela"}</span>
            </button>

            <button
              type="button"
              onClick={exportarVisaoAtivaCSV}
              className="btn-ceramic inline-flex h-[31px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium text-[#111215] cursor-pointer"
              title="Exportar visão atual para CSV"
            >
              <Download className="h-3.5 w-3.5 text-[#525866]" />
              <span className="hidden sm:inline">CSV</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-ceramic hidden h-[31px] w-[31px] items-center justify-center rounded-full text-[#525866] hover:text-[#111215] cursor-pointer sm:inline-flex"
              title="Imprimir relatório"
              aria-label="Imprimir"
            >
              <Printer className="h-3.5 w-3.5" />
            </button>
          </div>,
          topbarSlot
        )}

      {/* Contextual sub-header matching original prefeiturasvencidas.netlify.app */}
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2 px-0.5">
        <div>
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.04em] text-[#6E6E73] uppercase">
            {paginaAtiva === "prd" ? "BASE TCE · PRD" : `REF: ${dataReferenciaBR}`}
          </p>
          <h2 className="mt-0.5 text-[18px] sm:text-[20px] font-semibold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
            {abaAtual.tituloCompleto}
          </h2>
        </div>
      </div>

      {/* Tab 1: Prefeituras e Consórcios */}
      {abasMontadas.convenios && (
        <div
          aria-hidden={paginaAtiva !== "convenios"}
          className={paginaAtiva === "convenios" ? "tab-panel-active space-y-3.5 pb-2" : "hidden"}
        >
          {!ocultarResumo && (
            <ExecutiveSummary
              conveniosBase={conveniosBase}
              faixaAtiva={faixaPrazo}
              onSelectFaixa={setFaixaPrazo}
              modoEntidade="prefeituras"
            />
          )}

          <FilterBar
            busca={busca}
            onBuscaChange={setBusca}
            tipo={tipo}
            onTipoChange={setTipo}
            situacaoFinanceira={situacaoFinanceira}
            onSituacaoFinanceiraChange={setSituacaoFinanceira}
            programa={programa}
            onProgramaChange={setPrograma}
            gestor={gestor}
            onGestorChange={setGestor}
            temFiltrosAtivos={temFiltrosAtivos}
            onLimparFiltros={limparFiltros}
          />

          <ResumoFiltrosAtivos
            exibindo={conveniosFiltradosEOrdenados.length}
            total={METADADOS_RELATORIO.totalRegistros}
            chips={chipsFiltrosConvenios}
            onLimparTudo={limparFiltros}
          />

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-xs text-[#646a77]">
            <div className="flex items-center gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#86868B]" />
              <p>
                <span className="font-semibold text-[#15171a]">Aviso:</span> há convênios de{" "}
                <span className="font-semibold text-[#15171a]">Camacan</span> nesta relação.
              </p>
            </div>

            <div className="ml-auto flex items-center gap-1.5 text-right">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#86868B]" />
              <p>
                Última atualização em{" "}
                <span className="font-semibold text-[#1D1D1F] tabular-nums">
                  {METADADOS_RELATORIO.referencia}
                </span>
              </p>
            </div>
          </div>

          <ConveniosTable
            convenios={conveniosFiltradosEOrdenados}
            totalTermos={METADADOS_RELATORIO.totalRegistros}
            mostrarEstagio
            campoOrdenacao={campoOrdenacao}
            direcaoOrdenacao={direcaoOrdenacao}
            onOrdenar={alternarOrdenacao}
            selecionadoId={selecionadoInstrumento}
            onSelecionar={(c) => setSelecionadoInstrumento(c.instrumento)}
            onLimparFiltros={limparFiltros}
          />
        </div>
      )}

      {/* Tab 2: Associações e Cooperativas */}
      {abasMontadas.associacoes && (
        <div
          aria-hidden={paginaAtiva !== "associacoes"}
          className={paginaAtiva === "associacoes" ? "tab-panel-active space-y-3.5 pb-2" : "hidden"}
        >
          {!ocultarResumo && (
            <ExecutiveSummary
              conveniosBase={associacoesBase}
              faixaAtiva={faixaPrazoAssoc}
              onSelectFaixa={setFaixaPrazoAssoc}
              modoEntidade="associacoes"
            />
          )}

          <FilterBar
            registrosFonte={associacoesAtualizadas}
            opcoesTipo={OPCOES_TIPO_ASSOCIACOES}
            pillLayoutId="segmentedTipoAssocPill"
            busca={buscaAssoc}
            onBuscaChange={setBuscaAssoc}
            tipo={tipoAssoc}
            onTipoChange={setTipoAssoc}
            situacaoFinanceira={situacaoFinanceiraAssoc}
            onSituacaoFinanceiraChange={setSituacaoFinanceiraAssoc}
            programa={programaAssoc}
            onProgramaChange={setProgramaAssoc}
            gestor={gestorAssoc}
            onGestorChange={setGestorAssoc}
            temFiltrosAtivos={temFiltrosAssocAtivos}
            onLimparFiltros={limparFiltrosAssoc}
          />

          <ResumoFiltrosAtivos
            exibindo={associacoesFiltradasEOrdenadas.length}
            total={METADADOS_ASSOCIACOES.totalRegistros}
            chips={chipsFiltrosAssoc}
            onLimparTudo={limparFiltrosAssoc}
          />

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-xs text-[#646a77]">
            <div className="flex items-center gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#86868B]" />
              <p>
                <span className="font-semibold text-[#15171a]">Aviso:</span> inclui associações,
                cooperativas, federações, institutos e sindicatos.
              </p>
            </div>

            <div className="ml-auto flex items-center gap-1.5 text-right">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#86868B]" />
              <p>
                Última atualização em{" "}
                <span className="font-semibold text-[#1D1D1F] tabular-nums">
                  {METADADOS_ASSOCIACOES.referencia}
                </span>
              </p>
            </div>
          </div>

          <ConveniosTable
            convenios={associacoesFiltradasEOrdenadas}
            totalTermos={METADADOS_ASSOCIACOES.totalRegistros}
            mostrarEstagio={false}
            campoOrdenacao={campoOrdenacaoAssoc}
            direcaoOrdenacao={direcaoOrdenacaoAssoc}
            onOrdenar={alternarOrdenacaoAssoc}
            selecionadoId={selecionadoAssocInstrumento}
            onSelecionar={(c) => setSelecionadoAssocInstrumento(c.instrumento)}
            onLimparFiltros={limparFiltrosAssoc}
          />
        </div>
      )}

      {/* Tab 3: Reparação de Danos (PRD) */}
      {abasMontadas.prd && (
        <div
          aria-hidden={paginaAtiva !== "prd"}
          className={paginaAtiva === "prd" ? "tab-panel-active space-y-3.5 pb-2" : "hidden"}
        >
          {!ocultarResumo && (
            <PrdExecutiveSummary
              registros={processosPrdBaseFiltradosEOrdenados}
              andamento={filtroAndamentoPrd}
              onAndamentoChange={setFiltroAndamentoPrd}
            />
          )}

          <PrdFilterBar
            busca={buscaPrd}
            onBuscaChange={setBuscaPrd}
            andamento={filtroAndamentoPrd}
            onAndamentoChange={setFiltroAndamentoPrd}
            debito={filtroDebitoPrd}
            onDebitoChange={setFiltroDebitoPrd}
            mencaoCar={filtroMencaoCarPrd}
            onMencaoCarChange={setFiltroMencaoCarPrd}
            temFiltrosAtivos={temFiltrosPrdAtivos}
            onLimparFiltros={limparFiltrosPrd}
          />

          <ResumoFiltrosAtivos
            exibindo={processosPrdFiltradosEOrdenados.length}
            total={PROCESSOS_PRD.length}
            chips={chipsFiltrosPrd}
            onLimparTudo={limparFiltrosPrd}
          />

          <PrdTable
            registros={processosPrdFiltradosEOrdenados}
            totalRegistros={PROCESSOS_PRD.length}
            campoOrdenacao={campoOrdenacaoPrd}
            direcaoOrdenacao={direcaoOrdenacaoPrd}
            onOrdenar={alternarOrdenacaoPrd}
            selecionadoId={selecionadoPrdId}
            onSelecionar={(registro) => setSelecionadoPrdId(registro.sourceRow)}
            onLimparFiltros={limparFiltrosPrd}
          />
        </div>
      )}

      <ConvenioDetailSheet
        convenio={
          paginaAtiva === "convenios"
            ? convenioSelecionado
            : paginaAtiva === "associacoes"
              ? associacaoSelecionada
              : null
        }
        listaAtual={
          paginaAtiva === "associacoes"
            ? associacoesFiltradasEOrdenadas
            : conveniosFiltradosEOrdenados
        }
        onClose={() => {
          setSelecionadoInstrumento(null);
          setSelecionadoAssocInstrumento(null);
        }}
        onSelect={(c) => {
          if (paginaAtiva === "associacoes") {
            setSelecionadoAssocInstrumento(c.instrumento);
          } else {
            setSelecionadoInstrumento(c.instrumento);
          }
        }}
      />

      <PrdDetailSheet
        processo={paginaAtiva === "prd" ? processoPrdSelecionado : null}
        onClose={() => setSelecionadoPrdId(null)}
      />
    </div>
  );
}

const LevantamentoView = React.memo(LevantamentoViewInner);
export default LevantamentoView;
