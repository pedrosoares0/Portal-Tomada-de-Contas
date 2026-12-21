export interface ProcessoPrd {
  sourceRow: number;
  processoTce: string;
  convenio: string;
  resultado: string;
  debitoDevolucao: StatusPrd;
  mencaoCar: StatusPrd;
  resolucao: string;
  registroOriginal: string;
}

export type StatusPrd = 'Sim' | 'Não identificado';

// Linhas 2-39 da fonte (a linha 1 é o cabeçalho) estão destacadas em verde.
export const LINHAS_PRD_EM_ANDAMENTO = new Set(
  Array.from({ length: 38 }, (_, index) => index + 2),
);

export const PROCESSOS_PRD: ProcessoPrd[] = [
  {
    "sourceRow": 2,
    "processoTce": "1166/2021",
    "convenio": "119/13",
    "resultado": "APROVADO COM RECOMENDAÇÕES – SEM MULTA A DIRETORIA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "47/23",
    "registroOriginal": "PROCESSO Nº1166/2021 – CONV.119/13 – APROVADO COM RECOMENDAÇÕES – SEM MULTA A DIRETORIA – RES.47/23"
  },
  {
    "sourceRow": 3,
    "processoTce": "1280/2019",
    "convenio": "478/12",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "179/21",
    "registroOriginal": "PROCESSO Nº1280/2019 – CONV.478/12 – DESAPROVADO SEM MULTA A DR.WILSON – RES.179/21"
  },
  {
    "sourceRow": 4,
    "processoTce": "1285/19",
    "convenio": "108/08",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "80/21",
    "registroOriginal": "Processo nº1285/19 – CONV.108/08 – DESAPROVADO SEM MULTA – RES.80/21;"
  },
  {
    "sourceRow": 5,
    "processoTce": "1293/19",
    "convenio": "414/12",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "117/21",
    "registroOriginal": "PROCESSO Nº1293/19 – CONV.414/12 – DESAPROVADO SEM MULTA – RES.117/21;"
  },
  {
    "sourceRow": 6,
    "processoTce": "2111/19",
    "convenio": "669/11",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "100/21",
    "registroOriginal": "Processo nº2111/19 – CONV.669/11 – DESAPROVADO SEM MULTA – RES.100/21;"
  },
  {
    "sourceRow": 7,
    "processoTce": "2969/21",
    "convenio": "78/14",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "156/24",
    "registroOriginal": "PROCESSO Nº2969/21 – CONV.78/14 – APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.156/24"
  },
  {
    "sourceRow": 8,
    "processoTce": "4982/19",
    "convenio": "33/16",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "181/21",
    "registroOriginal": "PROCESSO Nº4982/19 – CONV.33/16 - DESAPROVADO SEM MULTA A DR.WILSON – RES.181/21"
  },
  {
    "sourceRow": 9,
    "processoTce": "4987/19",
    "convenio": "420/16",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "174/21",
    "registroOriginal": "PROCESSO Nº4987/19 – CONV.420/16 – DESAPROVADO SEM MULTA A DR.WILSON – RES.174/21"
  },
  {
    "sourceRow": 10,
    "processoTce": "4990/19",
    "convenio": "126/09",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "94/21",
    "registroOriginal": "Processo nº4990/19 – CONV.126/09 – DESAPROVADO SEM MULTA – RES.94/21;"
  },
  {
    "sourceRow": 11,
    "processoTce": "508/19",
    "convenio": "177/09",
    "resultado": "RESOLUÇÃO TCE Nº61/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº508/19 – CONV.177/09 – RESOLUÇÃO TCE Nº61/20;"
  },
  {
    "sourceRow": 12,
    "processoTce": "512/2019",
    "convenio": "50/10",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "63/20",
    "registroOriginal": "Processo TCE nº 512/2019 – CONV.50/10 – RESOLUÇÃO 63/20;"
  },
  {
    "sourceRow": 13,
    "processoTce": "517/19",
    "convenio": "177/08",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "70/21",
    "registroOriginal": "Processo nº517/19 – CONV.177/08 – DESAPROVADO SEM MULTA – RES.70/21;"
  },
  {
    "sourceRow": 14,
    "processoTce": "519/19",
    "convenio": "140/09",
    "resultado": "DESAPROVADO SEM MULTA A DR. WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "203/21",
    "registroOriginal": "PROCESSO Nº519/19 – CONV.140/09 – DESAPROVADO SEM MULTA A DR. WILSON – RES.203/21"
  },
  {
    "sourceRow": 15,
    "processoTce": "525/19",
    "convenio": "441/11",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "113/20",
    "registroOriginal": "Processo TCE nº 525/19 – CONV.441/11 – RESOLUÇÃO 113/20;"
  },
  {
    "sourceRow": 16,
    "processoTce": "5359/2019",
    "convenio": "185/17",
    "resultado": "RESOLUÇÃO TCE Nº85/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº5359/2019 - CONV.185/17 - RESOLUÇÃO TCE Nº85/20;"
  },
  {
    "sourceRow": 17,
    "processoTce": "5389/19",
    "convenio": "21/16",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "175/22",
    "registroOriginal": "PROCESSO Nº5389/19 - CONV.21/16 - DESAPROVADO SEM MULTA A DR.WILSON - RES.175/22"
  },
  {
    "sourceRow": 18,
    "processoTce": "6400/20",
    "convenio": "27/2015",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "83/22",
    "registroOriginal": "PROCESSO nº6400/20 - CONV.27/2015 - DESAPROVADO SEM MULTA A DR.WILSON - RES.83/22"
  },
  {
    "sourceRow": 19,
    "processoTce": "6437/21",
    "convenio": "525/12",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "06/25",
    "registroOriginal": "PROCESSO Nº6437/21 – CONV.525/12 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA A CAR – RES.06/25"
  },
  {
    "sourceRow": 20,
    "processoTce": "6780/16",
    "convenio": "118/13",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "33/22",
    "registroOriginal": "PROCESSO Nº6780/16 – CONV.118/13 – DESAPROVADO SEM MULTA A DR.WILSON – RES.33/22"
  },
  {
    "sourceRow": 21,
    "processoTce": "7852/18",
    "convenio": "351/11",
    "resultado": "RESOLUÇÃO TCE Nº68/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº7852/18 - CONV.351/11 - RESOLUÇÃO TCE Nº68/20;"
  },
  {
    "sourceRow": 22,
    "processoTce": "7905/18",
    "convenio": "617/16",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "54/21",
    "registroOriginal": "Processo TCE nº7905/18 – CONV.617/16 – DESAPROVADO SEM MULTA – RES.54/21;"
  },
  {
    "sourceRow": 23,
    "processoTce": "8515/21",
    "convenio": "123/18",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO E SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "93/24",
    "registroOriginal": "PROCESSO Nº8515/21 – CONV.123/18 - APROVADO COM IMPUTAÇÃO DE DÉBITO E SEM MULTA PARA A CAR – RES.93/24"
  },
  {
    "sourceRow": 24,
    "processoTce": "9265/2018",
    "convenio": "132/15",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "122/20",
    "registroOriginal": "Processo TCE nº 9265/2018 – CONV.132/15 – RESOLUÇÃO 122/20;"
  },
  {
    "sourceRow": 25,
    "processoTce": "9269/18",
    "convenio": "424/11",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "71/21",
    "registroOriginal": "Processo nº9269/18 – CONV.424/11 – DESAPROVADO SEM MULTA – RES.71/21;"
  },
  {
    "sourceRow": 26,
    "processoTce": "9273/18",
    "convenio": "358/12",
    "resultado": "RESOLUÇÃO TCE Nº93/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº 9273/18 – CONV. 358/12 – RESOLUÇÃO TCE Nº93/20;"
  },
  {
    "sourceRow": 27,
    "processoTce": "9282/18",
    "convenio": "153/10",
    "resultado": "DESAPROVADO SEM MULTA A DR. WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "56/22",
    "registroOriginal": "PROCESSO Nº9282/18 – CONV.153/10 – DESAPROVADO SEM MULTA A DR. WILSON – RES.56/22"
  },
  {
    "sourceRow": 28,
    "processoTce": "9298/18",
    "convenio": "203/12",
    "resultado": "RESOLUÇÃO TCE Nº83/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº9298/18 - CONV.203/12 - RESOLUÇÃO TCE Nº83/20;"
  },
  {
    "sourceRow": 29,
    "processoTce": "9312/2018",
    "convenio": "154/10",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "62/21",
    "registroOriginal": "Processo TCE nº9312/2018 – CONV.154/10 – DESAPROVADO SEM MULTA A DR.WILSON – RES. 62/21;"
  },
  {
    "sourceRow": 30,
    "processoTce": "9314/18",
    "convenio": "174/09",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "161/21",
    "registroOriginal": "PROCESSO Nº9314/18 – CONV.174/09 – DESAPROVADO SEM MULTA A DR.WILSON – RES.161/21"
  },
  {
    "sourceRow": 31,
    "processoTce": "9315/2018",
    "convenio": "774/12",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "15/20",
    "registroOriginal": "Processo TCE nº 9315/2018 – CONV. 774/12 – RESOLUÇÃO TCE/BA Nº15/20;"
  },
  {
    "sourceRow": 32,
    "processoTce": "9319/18",
    "convenio": "290/09",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "180/21",
    "registroOriginal": "PROCESSO Nº9319/18 – CONV.290/09 – DESAPROVADO SEM MULTA A DR.WILSON RES.180/21"
  },
  {
    "sourceRow": 33,
    "processoTce": "9754/21",
    "convenio": "552/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "157/24",
    "registroOriginal": "PROCESSO Nº9754/21 – CONV.552/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.157/24"
  },
  {
    "sourceRow": 34,
    "processoTce": "",
    "convenio": "31/2013",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "116/20",
    "registroOriginal": "Processo TCE 523/2019 – CONV.31/2013 – RESOLUÇÃO 116/20;"
  },
  {
    "sourceRow": 35,
    "processoTce": "",
    "convenio": "692/10",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "18/21",
    "registroOriginal": "Processo TCE 9283/2018 – CONV.692/10 – RESOLUÇÃO 18/21;"
  },
  {
    "sourceRow": 36,
    "processoTce": "",
    "convenio": "500/12",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "34/21",
    "registroOriginal": "Processo TCE 9264/2018 - CONV.500/12- RESOLUÇÃO 34/21;"
  },
  {
    "sourceRow": 37,
    "processoTce": "",
    "convenio": "104/08",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "37/21",
    "registroOriginal": "Processo TCE 9300/18 - CONV.104/08 - RESOLUÇÃO 37/21;"
  },
  {
    "sourceRow": 38,
    "processoTce": "",
    "convenio": "119/15",
    "resultado": "DESAPROVADO SEM MULTA A DR. WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "254/22",
    "registroOriginal": "PROCESSO 7998/20 – CONV 119/15 – DESAPROVADO SEM MULTA A DR. WILSON – RES. 254/22"
  },
  {
    "sourceRow": 39,
    "processoTce": "",
    "convenio": "611/12",
    "resultado": "DESAPROVADO COM MULTA DE R$1320,00 A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "126/23",
    "registroOriginal": "PROCESSO 1286/19 – CONV.611/12 – DESAPROVADO COM MULTA DE R$1320,00 A DR.WILSON – RES.126/23"
  },
  {
    "sourceRow": 40,
    "processoTce": "00021/25",
    "convenio": "211/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "75/26",
    "registroOriginal": "PROCESSO Nº00021/25 – CONV.211/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES. 75/26"
  },
  {
    "sourceRow": 41,
    "processoTce": "000356/25",
    "convenio": "399/18",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "141/25",
    "registroOriginal": "PROCESSO Nº000356/25 – CONV.399/18 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.141/25"
  },
  {
    "sourceRow": 42,
    "processoTce": "00095/25",
    "convenio": "345/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E A JEANDRO E WILSON",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "49/26",
    "registroOriginal": "PROCESSO Nº00095/25 – CONV 345/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E A JEANDRO E WILSON – RES.49/26"
  },
  {
    "sourceRow": 43,
    "processoTce": "0174/22",
    "convenio": "187/15",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DEBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "41/25",
    "registroOriginal": "PROCESSO Nº0174/22 – CONV.187/15 – APROVADO COM RESSALVAS E IMPUTAÇÃO DE DEBITO À ENTIDADE – RES.41/25"
  },
  {
    "sourceRow": 44,
    "processoTce": "0511/2018",
    "convenio": "175/08",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "38/22",
    "registroOriginal": "PROCESSO nº0511/2018 – CONV.175/08 – DESAPROVADO SEM MULTA A DR.WILSON – RES.38/22"
  },
  {
    "sourceRow": 45,
    "processoTce": "10628/22",
    "convenio": "66/08",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "148/24",
    "registroOriginal": "PROCESSO Nº10628/22 – CONV.66/08 - DESAPROVADO SEM MULTAS – RES.148/24"
  },
  {
    "sourceRow": 46,
    "processoTce": "1166/23",
    "convenio": "83/20",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "16/25",
    "registroOriginal": "PROCESSO Nº1166/23 – CONV.83/20 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA A CAR – RES.16/25"
  },
  {
    "sourceRow": 47,
    "processoTce": "1169/23",
    "convenio": "743/18",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "77/24",
    "registroOriginal": "PROCESSO Nº1169/23 – CONV.743/18 - DESAPROVADO SEM MULTAS – RES.77/24"
  },
  {
    "sourceRow": 48,
    "processoTce": "1171/23",
    "convenio": "55/16",
    "resultado": "DESAPROVADO RECONHECIDA A PRESCRIÇÃO",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "197/24",
    "registroOriginal": "PROCESSO Nº1171/23 – CONV.55/16 – DESAPROVADO RECONHECIDA A PRESCRIÇÃO – RES.197/24"
  },
  {
    "sourceRow": 49,
    "processoTce": "1173/23",
    "convenio": "164/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "166/2",
    "registroOriginal": "PROCESSO Nº1173/23 – CONV.164/17 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.166/2"
  },
  {
    "sourceRow": 50,
    "processoTce": "11788/23",
    "convenio": "173/13",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO PARA ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "218/24",
    "registroOriginal": "PROCESSO Nº11788/23 – CONV.173/13 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO PARA ENTIDADE – RES.218/24"
  },
  {
    "sourceRow": 51,
    "processoTce": "11941/25",
    "convenio": "",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "74/26",
    "registroOriginal": "PROCESSO Nº11941/25 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES. 74/26"
  },
  {
    "sourceRow": 52,
    "processoTce": "12000/23",
    "convenio": "489/16",
    "resultado": "APROVAÇÃO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "53/25",
    "registroOriginal": "PROCESSO Nº 12000/23 – CONV.489/16 – APROVAÇÃO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.53/25"
  },
  {
    "sourceRow": 53,
    "processoTce": "12447/24",
    "convenio": "46/18",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "000015/26",
    "registroOriginal": "PROCESSO Nº12447/24 – CONV.46/18 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.000015/26"
  },
  {
    "sourceRow": 54,
    "processoTce": "12574/23",
    "convenio": "112/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "17/25",
    "registroOriginal": "PROCESSO Nº12574/23 – CONV.112/17 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA A CAR – RES.17/25"
  },
  {
    "sourceRow": 55,
    "processoTce": "1279/19",
    "convenio": "694/12",
    "resultado": "DESAPROVADO COM MULTA A DR.WILSON DE R$1.320,00",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "99/23",
    "registroOriginal": "PROCESSO Nº1279/19 – CONV.694/12 – DESAPROVADO COM MULTA A DR.WILSON DE R$1.320,00 – RES.99/23"
  },
  {
    "sourceRow": 56,
    "processoTce": "1288/2019",
    "convenio": "346/2009",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "76/22",
    "registroOriginal": "PROCESSO nº1288/2019 – CONV.346/2009 – DESAPROVADO SEM MULTA A DR.WILSON – RES.76/22"
  },
  {
    "sourceRow": 57,
    "processoTce": "1289/19",
    "convenio": "694/10",
    "resultado": "DESAPROVADO SEM MULTA A DR. WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "32/22",
    "registroOriginal": "PROCESSO Nº1289/19 - CONV.694/10 – DESAPROVADO SEM MULTA A DR. WILSON – RES. 32/22"
  },
  {
    "sourceRow": 58,
    "processoTce": "1292/19",
    "convenio": "602/10",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "14/21",
    "registroOriginal": ". PROCESSO Nº1292/19 – CONV.602/10 – DESAPROVADO SEM MULTA A DR.WILSON – RES.14/21"
  },
  {
    "sourceRow": 59,
    "processoTce": "12990/24",
    "convenio": "167/19",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "84/26",
    "registroOriginal": "PROCESSO Nº12990/24 – CONV 167/19 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES. 84/26"
  },
  {
    "sourceRow": 60,
    "processoTce": "14028/24",
    "convenio": "",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "64/26",
    "registroOriginal": "PROCESSO Nº14028/24 – APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.64/26."
  },
  {
    "sourceRow": 61,
    "processoTce": "14030/24",
    "convenio": "457/22",
    "resultado": "CONV.17/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E MULTA A DR.WILSON",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "133/25",
    "registroOriginal": "PROC 14030/24 – CONV 457/22 - CONV.17/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E MULTA A DR.WILSON – RES.133/25"
  },
  {
    "sourceRow": 62,
    "processoTce": "14032/24",
    "convenio": "17/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "135/25",
    "registroOriginal": "PROC 14032/24 – CONV.17/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.135/25"
  },
  {
    "sourceRow": 63,
    "processoTce": "1408/18",
    "convenio": "52/14",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE/GESTORES",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "239/23",
    "registroOriginal": "PROCESSO Nº1408/18 - CONV 52/14 - APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE/GESTORES - RES.239/23"
  },
  {
    "sourceRow": 64,
    "processoTce": "1683/22",
    "convenio": "192/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "68/25",
    "registroOriginal": "PROCESSO Nº 1683/22 – CONV.192/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.68/25"
  },
  {
    "sourceRow": 65,
    "processoTce": "169/22",
    "convenio": "264/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E RECOMENDAÇÕES À CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "153/24",
    "registroOriginal": "PROCESSO Nº169/22 – CONV.264/16 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E RECOMENDAÇÕES À CAR – RES.153/24"
  },
  {
    "sourceRow": 66,
    "processoTce": "1696/22",
    "convenio": "224/12",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "244/23",
    "registroOriginal": "PROCESSO Nº1696/22 – CONV 224/12 – DESAPROVADO SEM MULTA PARA A CAR – RES.244/23"
  },
  {
    "sourceRow": 67,
    "processoTce": "1699/22",
    "convenio": "339/08",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "69/25",
    "registroOriginal": "PROCESSO Nº 1699/22– CONV.339/08 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.69/25"
  },
  {
    "sourceRow": 68,
    "processoTce": "1701/22",
    "convenio": "115/09",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "194/23",
    "registroOriginal": "PROCESSO Nº1701/22 – CONV.115/09 – DESAPROVADO SEM MULTA PARA A CAR – RES.194/23"
  },
  {
    "sourceRow": 69,
    "processoTce": "1703/22",
    "convenio": "189/23",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "158/24",
    "registroOriginal": "PROCESSO Nº1703/22 – CONV.189/23 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.158/24"
  },
  {
    "sourceRow": 70,
    "processoTce": "186/18",
    "convenio": "58/15",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "48/21",
    "registroOriginal": "PROCESSO Nº186/18 – CONV.58/15 – DESAPROVADO SEM MULTA A DR.WILSON – RES.48/21"
  },
  {
    "sourceRow": 71,
    "processoTce": "20/21",
    "convenio": "57/15",
    "resultado": "APROVAÇÃO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "47/25",
    "registroOriginal": "PROCESSO Nº 20/21 – CONV 57/15 – APROVAÇÃO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.47/25"
  },
  {
    "sourceRow": 72,
    "processoTce": "2109/2019",
    "convenio": "628/10",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "225/21",
    "registroOriginal": "PROCESSO Nº2109/2019 - CONV.628/10 - DESAPROVADO SEM MULTA A DR.WILSON - RES.225/21"
  },
  {
    "sourceRow": 73,
    "processoTce": "2112/19",
    "convenio": "500/04",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "44/24",
    "registroOriginal": "PROCESSO Nº2112/19 – CONV 500/04 – DESAPROVADO SEM MULTA PARA A CAR – RES.44/24"
  },
  {
    "sourceRow": 74,
    "processoTce": "2264/24",
    "convenio": "140/18",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "90/25",
    "registroOriginal": "PROCESSO Nº 2264/24 – CONV.140/18 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.90/25"
  },
  {
    "sourceRow": 75,
    "processoTce": "2528/24",
    "convenio": "011/22",
    "resultado": "DESAPROVADO COM IMPOSIÇÃO DE MULTA AO PREFEITO",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "116/25",
    "registroOriginal": "PROC 2528/24 – CONV.011/22 – DESAPROVADO COM IMPOSIÇÃO DE MULTA AO PREFEITO – RES.116/25"
  },
  {
    "sourceRow": 76,
    "processoTce": "2531/23",
    "convenio": "380/12",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "136/24",
    "registroOriginal": "PROCESSO Nº2531/23 – CONV.380/12 – DESAPROVADO SEM MULTAS – RES.136/24"
  },
  {
    "sourceRow": 77,
    "processoTce": "2534/23",
    "convenio": "45/20",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "30/25",
    "registroOriginal": "PROCESSO Nº2534/23 – CONV.45/20 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.30/25"
  },
  {
    "sourceRow": 78,
    "processoTce": "2865/21",
    "convenio": "52/16",
    "resultado": "DESAPROVADO SEM MULTA AO DIRETOR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "68/23",
    "registroOriginal": "PROCESSO Nº2865/21 – CONV.52/16 – DESAPROVADO SEM MULTA AO DIRETOR – RES.68/23"
  },
  {
    "sourceRow": 79,
    "processoTce": "2976/22",
    "convenio": "03/14",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "161/24",
    "registroOriginal": "PROCESSO Nº2976/22 – CONV.03/14 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.161/24 DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.161/24"
  },
  {
    "sourceRow": 80,
    "processoTce": "3427/22",
    "convenio": "34/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "140/25",
    "registroOriginal": "PROCESSO Nº3427/22 – CONV.34/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.140/25"
  },
  {
    "sourceRow": 81,
    "processoTce": "3432/22",
    "convenio": "008/08",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "143/24",
    "registroOriginal": "PROCESSO Nº3432/22 – CONV.008/08 – DESAPROVADO SEM MULTAS – RES.143/24"
  },
  {
    "sourceRow": 82,
    "processoTce": "4596/22",
    "convenio": "56/13",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "24/25",
    "registroOriginal": "PROCESSO Nº4596/22 – CONV.56/13 – APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR – RES.24/25"
  },
  {
    "sourceRow": 83,
    "processoTce": "4891/19",
    "convenio": "515/16",
    "resultado": "DESAPROVADO SEM MULTA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "54/24",
    "registroOriginal": "PROCESSO Nº4891/19 – CONV 515/16 – DESAPROVADO SEM MULTA A CAR – RES.54/24"
  },
  {
    "sourceRow": 84,
    "processoTce": "4989/19",
    "convenio": "323/11",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE MULTA A ENTIDADE E RECOMENDAÇÃO A CAR PARA ELABORAR PLANO DE AÇÃO EM 120 DIAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "55/25",
    "registroOriginal": "PROCESSO Nº4989/19 – CONV.323/11 – DESAPROVADO COM IMPUTAÇÃO DE MULTA A ENTIDADE E RECOMENDAÇÃO A CAR PARA ELABORAR PLANO DE AÇÃO EM 120 DIAS – RES.55/25"
  },
  {
    "sourceRow": 85,
    "processoTce": "4991/19",
    "convenio": "125/09",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "160/23",
    "registroOriginal": "PROCESSO Nº4991/19 – CONV.125/09 – DESAPROVADO SEM MULTA PARA A CAR – RES.160/23"
  },
  {
    "sourceRow": 86,
    "processoTce": "4992/19",
    "convenio": "151/10",
    "resultado": "DESAPROVADO COM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "27/24",
    "registroOriginal": "PROCESSO Nº4992/19 – CONV.151/10 – DESAPROVADO COM MULTA A DR.WILSON – RES.27/24"
  },
  {
    "sourceRow": 87,
    "processoTce": "4995/2019",
    "convenio": "289/17",
    "resultado": "JULGADO DESAPROVADO – COM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "79/23",
    "registroOriginal": "PROCESSO nº4995/2019 – CONV.289/17; JULGADO DESAPROVADO – COM MULTA A DR.WILSON – RES.79/23"
  },
  {
    "sourceRow": 88,
    "processoTce": "4996/19",
    "convenio": "152/10",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "144/22",
    "registroOriginal": "PROCESSO Nº4996/19 - CONV.152/10 - DESAPROVADO SEM MULTA A DR.WILSON - RES.144/22"
  },
  {
    "sourceRow": 89,
    "processoTce": "4999/19",
    "convenio": "152/09",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "102/21",
    "registroOriginal": "PROCESSO Nº4999/19 – CONV.152/09 – DESAPROVADO SEM MULTA – RES.102/21;"
  },
  {
    "sourceRow": 90,
    "processoTce": "503/19",
    "convenio": "214/12",
    "resultado": "DESAPROVADO SEM MULTA PARA DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "108/23",
    "registroOriginal": "PROCESSO Nº503/19 – CONV.214/12 – DESAPROVADO SEM MULTA PARA DR.WILSON – RES.108/23"
  },
  {
    "sourceRow": 91,
    "processoTce": "504/2019",
    "convenio": "306/11",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "107/21",
    "registroOriginal": "Processo TCE nº 504/2019 – CONV.306/11 – RESOLUÇÃO 107/21;"
  },
  {
    "sourceRow": 92,
    "processoTce": "509/19",
    "convenio": "36/14",
    "resultado": "APROVADO SEM MULTA COM DEVOLUÇÃO DE TAXA PELA ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "61/22",
    "registroOriginal": "PROCESSO Nº509/19 – CONV.36/14 – APROVADO SEM MULTA COM DEVOLUÇÃO DE TAXA PELA ENTIDADE – RES.61/22"
  },
  {
    "sourceRow": 93,
    "processoTce": "5151/2019",
    "convenio": "112/08",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "109/20",
    "registroOriginal": "Processo TCE nº 5151/2019 – CONV.112/08 – RESOLUÇÃO 109/20;"
  },
  {
    "sourceRow": 94,
    "processoTce": "516/19",
    "convenio": "88/13",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "119/20",
    "registroOriginal": "Processo TCE nº 516/19 – CONV.88/13 – RESOLUÇÃO 119/20;"
  },
  {
    "sourceRow": 95,
    "processoTce": "520/19",
    "convenio": "57/08",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "35/22",
    "registroOriginal": "PROCESSO Nº520/19 - CONV.57/08 – DESAPROVADO SEM MULTAS – RES.35/22"
  },
  {
    "sourceRow": 96,
    "processoTce": "524/19",
    "convenio": "563/11",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "82/22",
    "registroOriginal": "PROCESSO Nº524/19 - CONV.563/11 - DESAPROVADO SEM MULTA A DR.WILSON - RES.82/22"
  },
  {
    "sourceRow": 97,
    "processoTce": "527/2019",
    "convenio": "305/11",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "114/20",
    "registroOriginal": "Processo TCE nº 527/2019 – CONV.305/11 – RESOLUÇÃO 114/20;"
  },
  {
    "sourceRow": 98,
    "processoTce": "5378/19",
    "convenio": "32/16",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "219/24",
    "registroOriginal": "PROCESSO Nº5378/19 – CONV. 32/16 – APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.219/24"
  },
  {
    "sourceRow": 99,
    "processoTce": "5379/19",
    "convenio": "207/16",
    "resultado": "APROVADO COM RESSALVAS SEM MULTA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "208/23",
    "registroOriginal": "PROCESSO Nº5379/19 – CONV.207/16 – APROVADO COM RESSALVAS SEM MULTA A CAR – RES.208/23"
  },
  {
    "sourceRow": 100,
    "processoTce": "5382/19",
    "convenio": "188/15",
    "resultado": "DESAPROVADO SEM MULTA A DR. WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "46/22",
    "registroOriginal": "PROCESSO Nº5382/19 – CONV.188/15 – DESAPROVADO SEM MULTA A DR. WILSON – RES.46/22"
  },
  {
    "sourceRow": 101,
    "processoTce": "5390/19",
    "convenio": "118/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "148/24",
    "registroOriginal": "PROCESSO Nº5390/19 – CONV.118/16 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR – RES.148/24"
  },
  {
    "sourceRow": 102,
    "processoTce": "5451/19",
    "convenio": "97/15",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "178/24",
    "registroOriginal": "PROCESSO Nº5451/19 – CONV.97/15 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.178/24"
  },
  {
    "sourceRow": 103,
    "processoTce": "5492/19",
    "convenio": "007/14",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTAS PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "102/24",
    "registroOriginal": "PROCESSO Nº5492/19 – CONV.007/14 - APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTAS PARA A CAR – RES.102/24"
  },
  {
    "sourceRow": 104,
    "processoTce": "5704/19",
    "convenio": "481/16",
    "resultado": "DESAPROVADO COM MULTA DE R$1302,00 A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "87/23",
    "registroOriginal": "PROCESSO Nº5704/19 – CONV 481/16 – DESAPROVADO COM MULTA DE R$1302,00 A DR.WILSON – RES.87/23"
  },
  {
    "sourceRow": 105,
    "processoTce": "5856/22",
    "convenio": "523/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "75/24",
    "registroOriginal": "PROCESSO Nº5856/22 – CONV.523/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE SEM MULTA PARA A CAR – RES.75/24"
  },
  {
    "sourceRow": 106,
    "processoTce": "597/21",
    "convenio": "100/13",
    "resultado": "APROVADO SEM MULTA AO DIRETOR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "34/23",
    "registroOriginal": "PROCESSO Nº597/21 – CONV 100/13 - APROVADO SEM MULTA AO DIRETOR – RES.34/23"
  },
  {
    "sourceRow": 107,
    "processoTce": "6166/23",
    "convenio": "428/16",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "31/25",
    "registroOriginal": "PROCESSO Nº6166/23 – CONV.428/16 – APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR – RES.31/25"
  },
  {
    "sourceRow": 108,
    "processoTce": "6166/23",
    "convenio": "428/16",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "31/25",
    "registroOriginal": "PROCESSO Nº6166/23 – CONV.428/16 – APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR – RES.31/25"
  },
  {
    "sourceRow": 109,
    "processoTce": "6314/25",
    "convenio": "",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "59/26",
    "registroOriginal": "PROCESSO Nº6314/25 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES. 59/26"
  },
  {
    "sourceRow": 110,
    "processoTce": "6364/20",
    "convenio": "185/15",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "41/22",
    "registroOriginal": ". PROCESSO Nº6364/20 – CONV.185/15 – DESAPROVADO SEM MULTA A DR.WILSON – RES.41/22"
  },
  {
    "sourceRow": 111,
    "processoTce": "6370/20",
    "convenio": "202/15",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "05/24",
    "registroOriginal": "PROCESSO Nº6370/20 – CONV.202/15 – DESAPROVADO SEM MULTAS – RES.05/24"
  },
  {
    "sourceRow": 112,
    "processoTce": "6384/20",
    "convenio": "157/15",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "46/25",
    "registroOriginal": "PROCESSO Nº6384/20 – CONV 157/15 – APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.46/25"
  },
  {
    "sourceRow": 113,
    "processoTce": "6438/21",
    "convenio": "92/15",
    "resultado": "APROVADO COM RESSALVAS E MULTA A PRESIDENTE DA ENTIDADE",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "243/23",
    "registroOriginal": "PROCESSO Nº6438/21 – CONV 92/15 – APROVADO COM RESSALVAS E MULTA A PRESIDENTE DA ENTIDADE – RES.243/23"
  },
  {
    "sourceRow": 114,
    "processoTce": "6450/21",
    "convenio": "215/12",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "183/24",
    "registroOriginal": "PROCESSO Nº6450/21 – CONV. 215/12 – APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.183/24"
  },
  {
    "sourceRow": 115,
    "processoTce": "6510/16",
    "convenio": "34/13",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "106/23",
    "registroOriginal": "PROCESSO Nº6510/16 – CONV34/13 – DESAPROVADO SEM MULTA A DR.WILSON – RES.106/23 REVENDO A RES.149/19 QUE HAVIA APROVADO"
  },
  {
    "sourceRow": 116,
    "processoTce": "6698/22",
    "convenio": "532/17",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "214/23",
    "registroOriginal": "PROCESSO Nº6698/22 – CONV 532/17 – DESAPROVADO SEM MULTA PARA A CAR – RES.214/23"
  },
  {
    "sourceRow": 117,
    "processoTce": "6830/22",
    "convenio": "321/17",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "98/25",
    "registroOriginal": "PROCESSO Nº 6830/22 – CONV.321/17 - APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.98/25"
  },
  {
    "sourceRow": 118,
    "processoTce": "7079/23",
    "convenio": "132/17",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "26/25",
    "registroOriginal": "PROCESSO Nº7079/23 – CONV.132/17 - APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – SEM MULTA PARA A CAR – RES.26/25"
  },
  {
    "sourceRow": 119,
    "processoTce": "7095/23",
    "convenio": "527/04",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "166/24",
    "registroOriginal": "PROCESSO Nº7095/23 – CONV.527/04 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO SEM MULTA – RES.166/24"
  },
  {
    "sourceRow": 120,
    "processoTce": "7550/21",
    "convenio": "202/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "69/25",
    "registroOriginal": "PROCESSO Nº 7550/21 – CONV.202/17 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.69/25"
  },
  {
    "sourceRow": 121,
    "processoTce": "7684/20",
    "convenio": "29/13",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA A ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "132/24",
    "registroOriginal": "PROCESSO N º7684/20 – CONV.29/13 – APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA A ENTIDADE – RES.132/24"
  },
  {
    "sourceRow": 122,
    "processoTce": "7713/22",
    "convenio": "43/13",
    "resultado": "DESAPROVADO COM DÉBITO PARA ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "228/24",
    "registroOriginal": "PROCESSO Nº7713/22 – CONV.43/13 - DESAPROVADO COM DÉBITO PARA ENTIDADE – RES.228/24"
  },
  {
    "sourceRow": 123,
    "processoTce": "7715/22",
    "convenio": "",
    "resultado": "CON.1015/04 – DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "54/24",
    "registroOriginal": "PROCESSO Nº7715/22 – CON.1015/04 – DESAPROVADO SEM MULTA PARA A CAR – RES.54/24"
  },
  {
    "sourceRow": 124,
    "processoTce": "7717/22",
    "convenio": "318/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "220/24",
    "registroOriginal": "PROCESSO Nº7717/22 – CONV.318/17 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.220/24"
  },
  {
    "sourceRow": 125,
    "processoTce": "7719/22",
    "convenio": "44/14",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "156/24",
    "registroOriginal": "PROCESSO Nº7719/22 – CONV.44/14 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR– RES.156/24"
  },
  {
    "sourceRow": 126,
    "processoTce": "7719/22",
    "convenio": "44/14",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "156/24",
    "registroOriginal": "PROCESSO Nº7719/22 – CONV.44/14 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR– RES.156/24"
  },
  {
    "sourceRow": 127,
    "processoTce": "7818/25",
    "convenio": "326/18",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "000015/26",
    "registroOriginal": "PROCESSO Nº7818/25 – CONV.326/18 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.000015/26"
  },
  {
    "sourceRow": 128,
    "processoTce": "7832/18",
    "convenio": "175/13",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO E SEM MULTAS",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "122/24",
    "registroOriginal": "PROCESSO Nº7832/18 – CONV.175/13 – APROVADO COM IMPUTAÇÃO DE DÉBITO E SEM MULTAS – RES.122/24"
  },
  {
    "sourceRow": 129,
    "processoTce": "7930/2018",
    "convenio": "398/16",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "207/23",
    "registroOriginal": "PROCESSO nº7930/2018 – CONV.398/16; - DESAPROVADO SEM MULTA PARA A CAR – RES.207/23"
  },
  {
    "sourceRow": 130,
    "processoTce": "7955/18",
    "convenio": "151/15",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "31/24",
    "registroOriginal": "PROCESSO Nº7955/18 – CONV.151/15 – DESAPROVADO SEM MULTA PARA A CAR – RES.31/24"
  },
  {
    "sourceRow": 131,
    "processoTce": "7956/18",
    "convenio": "599/16",
    "resultado": "DESAPROVAÇÃO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE E MULTA A DR.WILSON",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "67/25",
    "registroOriginal": "PROCESSO Nº 7956/18 – CONV 599/16 - DESAPROVAÇÃO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE E MULTA A DR.WILSON – RES.67/25"
  },
  {
    "sourceRow": 132,
    "processoTce": "8005/21",
    "convenio": "307/16",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "144/23",
    "registroOriginal": "PROCESSO Nº8005/21 – CONV.307/16 – DESAPROVADO SEM MULTA PARA A CAR – RES.144/23"
  },
  {
    "sourceRow": 133,
    "processoTce": "8008/21",
    "convenio": "584/16",
    "resultado": "DESAPROVADO COM MULTA DE R$2000,00 A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "135/23",
    "registroOriginal": "PROCESSO Nº8008/21 – CONV.584/16 - DESAPROVADO COM MULTA DE R$2000,00 A DR.WILSON – RES.135/23"
  },
  {
    "sourceRow": 134,
    "processoTce": "8011/20",
    "convenio": "624/16",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "92/22",
    "registroOriginal": "PROCESSO Nº8011/20 – CONV.624/16 – DESAPROVADO SEM MULTA A DR.WILSON – RES.92/22"
  },
  {
    "sourceRow": 135,
    "processoTce": "8121/20",
    "convenio": "101/11",
    "resultado": "DESAPROVADO COM MULTA DE R$2 MIL A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "113/23",
    "registroOriginal": "PROCESSO Nº8121/20 – CONV 101/11 – DESAPROVADO COM MULTA DE R$2 MIL A DR.WILSON – RES.113/23 – EM APELAÇÃO DA MULTA"
  },
  {
    "sourceRow": 136,
    "processoTce": "8149/2018",
    "convenio": "68/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "54/25",
    "registroOriginal": "PROCESSO Nº8149/2018 – CONV.68/16 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.54/25"
  },
  {
    "sourceRow": 137,
    "processoTce": "8265/20",
    "convenio": "54/15",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "76/25",
    "registroOriginal": "PROCESSO Nº 8265/20 – CONV.54/15 - APROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.76/25"
  },
  {
    "sourceRow": 138,
    "processoTce": "8280/20",
    "convenio": "319/17",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DEBITO À ENTIDADE – SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "133/24",
    "registroOriginal": "PROCESSO Nº8280/20 – CONV.319/17 – APROVADO COM RESSALVAS E IMPUTAÇÃO DE DEBITO À ENTIDADE – SEM MULTA PARA A CAR – RES.133/24"
  },
  {
    "sourceRow": 139,
    "processoTce": "8282/20",
    "convenio": "83/15",
    "resultado": "APROVADO COM DEVOLUÇÃO DE VALORES",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "008/22",
    "registroOriginal": "PROCESSO Nº8282/20 - CONV.83/15 - APROVADO COM DEVOLUÇÃO DE VALORES - RES.008/22"
  },
  {
    "sourceRow": 140,
    "processoTce": "8321/20",
    "convenio": "576/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "34/25",
    "registroOriginal": "PROCESSO Nº8321/20 – CONV.576/16 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.34/25"
  },
  {
    "sourceRow": 141,
    "processoTce": "8339/24",
    "convenio": "189/19",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E MULTA DE R$1.000,00 A DR.WILSON",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "009/26",
    "registroOriginal": "PROCESSO Nº8339/24 – CONV.189/19 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E MULTA DE R$1.000,00 A DR.WILSON– RES.009/26"
  },
  {
    "sourceRow": 142,
    "processoTce": "8340/24",
    "convenio": "271/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "46/25",
    "registroOriginal": "PROCESSO Nº8340/24 – CONV 271/17 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.46/25"
  },
  {
    "sourceRow": 143,
    "processoTce": "8384/2019",
    "convenio": "369/16",
    "resultado": "RESOLUÇÃO TCE Nº102/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº8384/2019 – CONV.369/16 – RESOLUÇÃO TCE Nº102/20;"
  },
  {
    "sourceRow": 144,
    "processoTce": "8511/21",
    "convenio": "81/15",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "192/23",
    "registroOriginal": "PROCESSO Nº8511/21 – CONV.81/15 – DESAPROVADO SEM MULTA PARA A CAR – RES. 192/23"
  },
  {
    "sourceRow": 145,
    "processoTce": "8521/21",
    "convenio": "273/17",
    "resultado": "DESAPROVADO COM MULTA DE R$2 MIL A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "78/23",
    "registroOriginal": "PROCESSO Nº8521/21 – CONV.273/17 – DESAPROVADO COM MULTA DE R$2 MIL A DR.WILSON – RES.78/23"
  },
  {
    "sourceRow": 146,
    "processoTce": "8559/21",
    "convenio": "801/18",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "138/24",
    "registroOriginal": "PROCESSO Nº8559/21 – CONV.801/18 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR– RES.138/24"
  },
  {
    "sourceRow": 147,
    "processoTce": "8562/21",
    "convenio": "614/04",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "29/24",
    "registroOriginal": "PROCESSO Nº8562/21 – CONV.614/04 – DESAPROVADO SEM MULTA PARA A CAR – RES.29/24"
  },
  {
    "sourceRow": 148,
    "processoTce": "8563/21",
    "convenio": "639/18",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "98/23",
    "registroOriginal": "PROCESSO Nº8563/21 – CONV 639/18 – DESAPROVADO SEM MULTA A DR.WILSON – RES.98/23"
  },
  {
    "sourceRow": 149,
    "processoTce": "8563/21",
    "convenio": "639/2018",
    "resultado": "DESAPROVADO SEM MULTA PARA DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "98/23",
    "registroOriginal": "PROCESSO Nº8563/21 – CONV.639/2018 - DESAPROVADO SEM MULTA PARA DR.WILSON – RES.98/23"
  },
  {
    "sourceRow": 150,
    "processoTce": "8564/21",
    "convenio": "536/16",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "159/23",
    "registroOriginal": "PROCESSO Nº8564/21 – CONV 536/16 – DESAPROVADO SEM MULTA PARA A CAR – RES.159/23 87."
  },
  {
    "sourceRow": 151,
    "processoTce": "8568/21",
    "convenio": "100/15",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "59/25",
    "registroOriginal": "PROCESSO Nº 8568/21 – CONV.100/15 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.59/25"
  },
  {
    "sourceRow": 152,
    "processoTce": "8568/21",
    "convenio": "100/15",
    "resultado": "DESAPROVAÇÃO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "59/25",
    "registroOriginal": "PROCESSO Nº8568/21 – CONV.100/15 – DESAPROVAÇÃO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.59/25"
  },
  {
    "sourceRow": 153,
    "processoTce": "8570/21",
    "convenio": "55/15",
    "resultado": "APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE E MULTA",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "143/25",
    "registroOriginal": "PROCESSO Nº 8570/21 – CONV.55/15 – APROVADO COM RESSALVAS E IMPUTAÇÃO DE DÉBITO À ENTIDADE E MULTA – RES.143/25"
  },
  {
    "sourceRow": 154,
    "processoTce": "8621/21",
    "convenio": "313/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "92/24",
    "registroOriginal": "PROCESSO Nº8621/21 – CONV.313/17 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E SEM MULTA PARA A CAR – RES.92/24"
  },
  {
    "sourceRow": 155,
    "processoTce": "8700/21",
    "convenio": "135/13",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "143/23",
    "registroOriginal": "PROCESSO Nº8700/21 – CONV 135/13 – DESAPROVADO SEM MULTA PARA A CAR – RES.143/23"
  },
  {
    "sourceRow": 156,
    "processoTce": "8708/21",
    "convenio": "790/12",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "94/24",
    "registroOriginal": "PROCESSO Nº8708/21 – CONV.790/12 – DESAPROVADO SEM MULTAS – RES.94/24"
  },
  {
    "sourceRow": 157,
    "processoTce": "8710/21",
    "convenio": "585/16",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E DE MULTA DE 2 MIL A DR WILSON",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "105/24",
    "registroOriginal": "PROCESSO Nº8710/21 – CONV.585/16 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE E DE MULTA DE 2 MIL A DR WILSON – RES.105/24"
  },
  {
    "sourceRow": 158,
    "processoTce": "8712/21",
    "convenio": "338/09",
    "resultado": "DESAPROVAÇÃO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "60/25",
    "registroOriginal": "PROCESSO Nº8712/21 – CONV.338/09 – DESAPROVAÇÃO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE – RES.60/25"
  },
  {
    "sourceRow": 159,
    "processoTce": "8730/21",
    "convenio": "107/11",
    "resultado": "APROVADO COM RESSALVAS SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "193/23",
    "registroOriginal": "PROCESSO Nº8730/21 - CONV.107/11 – APROVADO COM RESSALVAS SEM MULTA PARA A CAR – RES.193/23"
  },
  {
    "sourceRow": 160,
    "processoTce": "8931/24",
    "convenio": "225/22",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "194/25",
    "registroOriginal": "PROCESSO Nº8931/24 - CONV.225/22 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.194/25"
  },
  {
    "sourceRow": 161,
    "processoTce": "897/22",
    "convenio": "192/11",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "222/23",
    "registroOriginal": "PROCESSO Nº897/22 – CONV 192/11 – DESAPROVADO SEM MULTA PARA A CAR – RES.222/23"
  },
  {
    "sourceRow": 162,
    "processoTce": "8985/21",
    "convenio": "019/15",
    "resultado": "APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "47/25",
    "registroOriginal": "PROCESSO Nº8985/21 - CONV 019/15 - APROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE - RES.47/25"
  },
  {
    "sourceRow": 163,
    "processoTce": "8987/21",
    "convenio": "691/12",
    "resultado": "APROVAÇÃO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "245/23",
    "registroOriginal": "PROCESSO Nº8987/21 – CONV.691/12 – APROVAÇÃO SEM MULTA PARA A CAR – RES.245/23"
  },
  {
    "sourceRow": 164,
    "processoTce": "902/22",
    "convenio": "22/14",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "119/24",
    "registroOriginal": "PROCESSO Nº902/22 – CONV.22/14 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO À ENTIDADE SEM MULTA PARA A CAR– RES.119/24"
  },
  {
    "sourceRow": 165,
    "processoTce": "9035/20",
    "convenio": "87/15",
    "resultado": "DESAPROVADO SEM MULTA A DR WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "126/22",
    "registroOriginal": "PROCESSO Nº9035/20 – CONV.87/15 – DESAPROVADO SEM MULTA A DR WILSON – RES.126/22"
  },
  {
    "sourceRow": 166,
    "processoTce": "905/22",
    "convenio": "26/17",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "220/23",
    "registroOriginal": "PROCESSO Nº905/22 – CONV.26/17 – DESAPROVADO SEM MULTA PARA A CAR – RES.220/23"
  },
  {
    "sourceRow": 167,
    "processoTce": "9266/18",
    "convenio": "52/17",
    "resultado": "DESAPROVADO SEM MULTA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "203/22",
    "registroOriginal": ". PROCESSO Nº9266/18 – CONV 52/17 – DESAPROVADO SEM MULTA A CAR – RES.203/22"
  },
  {
    "sourceRow": 168,
    "processoTce": "9272/2018",
    "convenio": "143/09",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "161/23",
    "registroOriginal": "PROCESSO Nº9272/2018 – CONV.143/09 – DESAPROVADO SEM MULTA PARA A CAR – RES.161/23"
  },
  {
    "sourceRow": 169,
    "processoTce": "9274/18",
    "convenio": "89/2008",
    "resultado": "RESOLUÇÃO TCE Nº73/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº9274/18 - CONV.89/2008 - RESOLUÇÃO TCE Nº73/20;"
  },
  {
    "sourceRow": 170,
    "processoTce": "9296/18",
    "convenio": "704/10",
    "resultado": "RESOLUÇÃO TCE Nº41/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº9296/18 - CONV.704/10 - RESOLUÇÃO TCE Nº41/20;"
  },
  {
    "sourceRow": 171,
    "processoTce": "9297/18",
    "convenio": "727/12",
    "resultado": "DESAPROVADO SEM MULTA",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "114/22",
    "registroOriginal": "PROCESSO Nº9297/18 - CONV.727/12 - DESAPROVADO SEM MULTA - RES.114/22"
  },
  {
    "sourceRow": 172,
    "processoTce": "9303/2018",
    "convenio": "269/12",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "13/21",
    "registroOriginal": "Processo TCE nº 9303/2018 – CONV.269/12 – RESOLUÇÃO 13/21;"
  },
  {
    "sourceRow": 173,
    "processoTce": "9304/18",
    "convenio": "95/15",
    "resultado": "APROVADO COM RESSALVAS E MULTA DE R$1.000,00 A DR WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "212/23",
    "registroOriginal": "PROCESSO Nº9304/18 – CONV.95/15 – APROVADO COM RESSALVAS E MULTA DE R$1.000,00 A DR WILSON – RES.212/23"
  },
  {
    "sourceRow": 174,
    "processoTce": "9306/2018",
    "convenio": "347/09",
    "resultado": "RESOLUÇÃO TCE Nº99/20",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "",
    "registroOriginal": "Processo TCE nº9306/2018 – CONV.347/09 – RESOLUÇÃO TCE Nº99/20;"
  },
  {
    "sourceRow": 175,
    "processoTce": "9752/21",
    "convenio": "307/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "188/24",
    "registroOriginal": "PROCESSO Nº9752/21 - CONV.307/17 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.188/24"
  },
  {
    "sourceRow": 176,
    "processoTce": "9753/21",
    "convenio": "285/18",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "201/23",
    "registroOriginal": "PROCESSO Nº9753/21 – CONV.285/18 – DESAPROVADO SEM MULTA PARA A CAR – RES.201/23"
  },
  {
    "sourceRow": 177,
    "processoTce": "9768/21",
    "convenio": "286/18",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "219/23",
    "registroOriginal": "PROCESSO Nº9768/21 – CONV.286/18 – DESAPROVADO SEM MULTA PARA A CAR – RES.219/23"
  },
  {
    "sourceRow": 178,
    "processoTce": "9768/21",
    "convenio": "294/18",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "160/24",
    "registroOriginal": "PROCESSO Nº9768/21 – CONV 294/18 - DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.160/24"
  },
  {
    "sourceRow": 179,
    "processoTce": "9769/21",
    "convenio": "286/18",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "219/23",
    "registroOriginal": "PROCESSO Nº9769/21 – CONV.286/18 – DESAPROVADO SEM MULTA PARA A CAR – RES.219/23"
  },
  {
    "sourceRow": 180,
    "processoTce": "9852/24",
    "convenio": "505/17",
    "resultado": "DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "11/26",
    "registroOriginal": "PROCESSO Nº9852/24 – CONV.505/17 – DESAPROVADO COM IMPUTAÇÃO DE DÉBITO E MULTA À ENTIDADE – RES.11/26"
  },
  {
    "sourceRow": 181,
    "processoTce": "",
    "convenio": "156/10",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "12/21",
    "registroOriginal": "Processo TCE 9277/2018 - CONV.156/10 - RESOLUÇÃO 12/21;"
  },
  {
    "sourceRow": 182,
    "processoTce": "",
    "convenio": "165/08",
    "resultado": "",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "21/21",
    "registroOriginal": "Processo TCE 518/2019 - CONV.165/08 - RESOLUÇÃO 21/21;"
  },
  {
    "sourceRow": 183,
    "processoTce": "",
    "convenio": "249/10",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "201/22",
    "registroOriginal": "PROCESSO 513/2019 – CONV 249/10 – DESAPROVADO SEM MULTA A DR.WILSON – RES. 201/22"
  },
  {
    "sourceRow": 184,
    "processoTce": "",
    "convenio": "230/12",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "249/22",
    "registroOriginal": "PROCESSO 2871/21 – CONV 230/12 - DESAPROVADO SEM MULTA A DR.WILSON – RES.249/22"
  },
  {
    "sourceRow": 185,
    "processoTce": "",
    "convenio": "525/16",
    "resultado": "DESAPROVADO SEM MULTA A DR. WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "24/23",
    "registroOriginal": "PROCESSO 8007/21 - CONV 525/16 - DESAPROVADO SEM MULTA A DR. WILSON – RES. 24/23"
  },
  {
    "sourceRow": 186,
    "processoTce": "",
    "convenio": "67/16",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "48/23",
    "registroOriginal": "PROCESSO 8279/20 - CONV.67/16 – DESAPROVADO SEM MULTA A DR.WILSON – RES.48/23"
  },
  {
    "sourceRow": 187,
    "processoTce": "",
    "convenio": "171/13",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "70/23",
    "registroOriginal": "PROCESSO 9270/18 - CONV 171/13 - DESAPROVADO SEM MULTA A DR.WILSON - RES.70/23"
  },
  {
    "sourceRow": 188,
    "processoTce": "",
    "convenio": "516/16",
    "resultado": "DESAPROVADO SEM MULTA A DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "90/23",
    "registroOriginal": "PROCESSO 8711/21 – CONV.516/16 – DESAPROVADO SEM MULTA A DR.WILSON – RES.90/23"
  },
  {
    "sourceRow": 189,
    "processoTce": "",
    "convenio": "24/15",
    "resultado": "DESAPROVADO SEM MULTA PARA DR.WILSON",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "105/23",
    "registroOriginal": "PROCESSO 591/21 – CONV.24/15 - DESAPROVADO SEM MULTA PARA DR.WILSON – RES.105/23"
  },
  {
    "sourceRow": 190,
    "processoTce": "",
    "convenio": "197/16",
    "resultado": "APROVADO SEM MULTA E COM IMPOSIÇÃO DE DÉBITO",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Não identificado",
    "resolucao": "126/23",
    "registroOriginal": "PROCESSO 7392/20 – CONV.197/16 – APROVADO SEM MULTA E COM IMPOSIÇÃO DE DÉBITO – RES.126/23"
  },
  {
    "sourceRow": 191,
    "processoTce": "",
    "convenio": "457/16",
    "resultado": "DESAPROVADO COM MULTA E DÉBITO À ENTIDADE E RECOMENDAÇÕES À CAR",
    "debitoDevolucao": "Sim",
    "mencaoCar": "Sim",
    "resolucao": "09/24",
    "registroOriginal": "PROCESSO 8011/21 – CONV. Nº457/16 – DESAPROVADO COM MULTA E DÉBITO À ENTIDADE E RECOMENDAÇÕES À CAR – RES.09/24"
  },
  {
    "sourceRow": 192,
    "processoTce": "",
    "convenio": "336/09",
    "resultado": "DESAPROVADO SEM MULTAS",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Não identificado",
    "resolucao": "06/24",
    "registroOriginal": "PROCESSO 2973/21 – CONV.336/09 – DESAPROVADO SEM MULTAS – RES.06/24"
  },
  {
    "sourceRow": 193,
    "processoTce": "",
    "convenio": "660/18",
    "resultado": "DESAPROVADO SEM MULTA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "61/24",
    "registroOriginal": "PROCESSO 8561/21 – CONV 660/18 – DESAPROVADO SEM MULTA A CAR – RES.61/24"
  },
  {
    "sourceRow": 194,
    "processoTce": "",
    "convenio": "109/17",
    "resultado": "DESAPROVADO SEM MULTA PARA A CAR",
    "debitoDevolucao": "Não identificado",
    "mencaoCar": "Sim",
    "resolucao": "47/24",
    "registroOriginal": "PROCESSO 9770/21 – CONV 109/17 – DESAPROVADO SEM MULTA PARA A CAR – RES.47/24"
  }
];
