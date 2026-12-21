export type TipoConvenente =
  | "Prefeitura"
  | "Consórcio"
  | "Associação"
  | "Cooperativa"
  | "Outras";

/**
 * Regra objetiva de criticidade por dias de atraso (Prazo):
 * - 'verde'    (< 30 dias):  Recente
 * - 'amarelo'  (30–59 dias): Atenção
 * - 'laranja'  (60–89 dias): Alerta
 * - 'vermelho' (>= 90 dias): Crítico / Prazo TC vencido
 */
export type FaixaPrazo = "verde" | "amarelo" | "laranja" | "vermelho";

export interface Convenio {
  instrumento: string;
  municipio: string;
  entidade: string;
  tipo: TipoConvenente;
  programa: string;
  vigencia: string;
  vigenciaISO: string;
  prazo: number;
  faixaPrazo: FaixaPrazo;
  situacaoFisica: string;
  situacaoFinanceira: string;
  gestorPrograma: string;
  meta: string;
  estagio: string;
}

export interface MetadadosRelatorio {
  titulo: string;
  subtituloOrgao: string;
  referencia: string;
  totalRegistros: number;
  totalPrefeituras: number;
  totalConsorcios: number;
  contagemPorFaixaPrazo: Record<FaixaPrazo, number>;
}
