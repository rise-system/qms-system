/*************************************************
 * LISTA DE PACs (VISÃO GERAL)
 *************************************************/
const pacs = [
  { id: 1, codigo: "PAC-01", nome: "Higienização", status: "Pendente" },
  { id: 2, codigo: "PAC-02", nome: "Limpeza Operacional", status: "Pendente" },
  { id: 3, codigo: "PAC-03", nome: "Controle de Pragas", status: "Pendente" },
  { id: 4, codigo: "PAC-04", nome: "Água Potável", status: "Pendente" },
  { id: 5, codigo: "PAC-05", nome: "Resíduos", status: "Pendente" },
  { id: 6, codigo: "PAC-06", nome: "Higiene Pessoal", status: "Pendente" },
  { id: 7, codigo: "PAC-07", nome: "Treinamento", status: "Pendente" },
  { id: 8, codigo: "PAC-08", nome: "Rastreabilidade", status: "Pendente" },
  { id: 9, codigo: "PAC-09", nome: "Manutenção", status: "Pendente" }
];

/*************************************************
 * DETALHE DOS PACs + SUB-PACs (ACs)
 *************************************************/
const pacDetails = {
  1: {
    id: 1,
    codigo: "PAC-01",
    nome: "Higienização",
    planilhas: [
      {
        id: "PAC01_AC01",
        titulo: "AC01 – Questionário de Autoavaliação Fornecedores",
        tipo: "questionario",
        formato: "fornecedor_autoavaliacao",
        documento: { codigo: "PAC 01 AC01", origem: "2/13/2008", edicao: "5/15/2025", revisao: "21" },

        cabecalho: [
          { label: "Data da avaliação", name: "data_avaliacao", type: "date" },
          { label: "Razão social", name: "razao_social", type: "text" },
          { label: "Endereço", name: "endereco", type: "text" },
          { label: "Cidade", name: "cidade", type: "text" },
          { label: "Estado", name: "estado", type: "text" },
          { label: "CEP", name: "cep", type: "text" },
          { label: "CNPJ", name: "cnpj", type: "text" },
          { label: "Inscrição Estadual", name: "inscricao_estadual", type: "text" },
          { label: "Contato", name: "contato", type: "text" },
          { label: "Email", name: "email", type: "email" },
          { label: "Telefone", name: "telefone", type: "text" }
        ],

        blocosIniciais: [
          { label: "1 - Área de atuação", name: "area_atuacao", type: "text" },
          { label: "2 - Registro no órgão", name: "registro_orgao", type: "text" },
          { label: "3 - Atividade", name: "atividade", type: "text" },
          { label: "4 - Programa de qualidade além dos mencionados?", name: "programa_qualidade", type: "text" },
          { label: "Outro (especificar)", name: "outro_especificar", type: "text" }
        ],

        instrucoes:
          "Preencher com 0 para NÃO e 1 para SIM. Se NA, preencher com 1 para que a soma de aprovação esteja correta.",

        perguntas: [
          { id: 1, texto: "O fornecedor preenche os requisitos do item 1 acima?" },
          { id: 2, texto: "Existe um programa de qualificação de fornecedores de matérias primas e embalagens?" },
          { id: 3, texto: "Os insumos/produtos acabados são inspecionados antes do uso?" },
          { id: 4, texto: "Todos os insumos/produtos acabados são identificados e embalados?" },
          { id: 5, texto: "Existe um sistema de identificação e correção de MP não conformes?" },
          { id: 6, texto: "Os rótulos das embalagens cumprem exigências legais?" },
          { id: 7, texto: "Equipamentos/instrumentos são calibrados/verificados periodicamente?" },
          { id: 8, texto: "Equipamentos em bom estado de conservação e funcionamento?" },
          { id: 9, texto: "Existe manutenção/calibração preventiva periódica?" },
          { id: 10, texto: "Há conscientização sobre higiene pessoal?" },
          { id: 11, texto: "Instalações protegidas de pó e pragas e fáceis de limpar?" },
          { id: 12, texto: "MP/embalagens/PA identificados e armazenados corretamente?" },
          { id: 13, texto: "Controle para FIFO?" },
          { id: 14, texto: "Controle de pragas estabelecido?" },
          { id: 15, texto: "Resíduos descartados adequadamente?" },
          { id: 16, texto: "Sistema de detecção/rastreio de NC?" },
          { id: 17, texto: "Procedimento para correção de NC?" },
          { id: 18, texto: "Lotes produzidos são analisados?" },
          { id: 19, texto: "Ações corretivas para evitar repetição?" },
          { id: 20, texto: "Local exclusivo para sanitizantes/tóxicos/ inflamáveis?" }
        ],

        cq: {
          titulo: "Campo de uso exclusivo do Controle de Qualidade",
          observacoesLabel: "Observações",
          responsavelLabel: "Responsável",
          funcaoLabel: "Função",
          funcaoDefault: "SUPERVISOR DE QUALIDADE"
        }
      },

      {
        id: "PAC01_AC02",
        titulo: "AC02 – Check List Recepção MP e Embalagens",
        tipo: "checklist",
        formato: "recepcao_mp_me",
        documento: { codigo: "PAC 01 AC02", origem: "2/13/2008", edicao: "5/15/2025", revisao: "21" },

        cabecalhoCampos: [
          { label: "Data", name: "data", type: "text", placeholder: "/  /" },
          { label: "Fabricação", name: "fabricacao", type: "text", placeholder: "/  /" },
          { label: "Validade", name: "validade", type: "text", placeholder: "/  /" },
          { label: "Tipo de Recepção", name: "tipo_recepcao", type: "text" },
          { label: "Número da NF", name: "nf", type: "text" },
          { label: "Produto", name: "produto", type: "text" },
          { label: "Transportador", name: "transportador", type: "text" },
          { label: "Fornecedor", name: "fornecedor", type: "text" },
          { label: "Tipo de Veículo", name: "tipo_veiculo", type: "text" },
          { label: "Carroceria", name: "carroceria", type: "text", placeholder: "Ex: Graneleiro" },
          { label: "Quantidade", name: "quantidade", type: "text" }
        ],

        apresentacaoOpcoes: ["Sacos", "Big Bag", "Granel"],

        loteConferencia: {
          label: "O número(s) do(s) lote(s) confere com a NF?",
          campoLoteNumero: "lote_numero"
        },

        itemComRegistro: {
          label: "O produto tem obrigatoriedade de registro?",
          name: "obrig_registro",
          opcoes: ["Sim", "Não (isento)"],
          campoNumero: "numero_registro"
        },

        rnc: { label: "Número RNC", name: "numero_rnc" },

        secoes: [
          {
            titulo: "INSPEÇÃO DO VEÍCULO TRANSPORTADOR",
            itens: [
              "O veículo está limpo externamente e em condições adequadas?",
              "A área interna do veículo encontra-se limpa e ausente de perigos?",
              "Não há sinais visíveis de danos no assoalho, teto e paredes?",
              "Não existem indícios de umidade, vazamentos ou mofo?"
            ]
          },
          {
            titulo: "INSPEÇÃO DE PROTEÇÃO DA CARGA",
            itens: [
              "Cantoneiras/cintas/travas/portas adequadas e suficientes?",
              "Lonas limpas, sem rasgos/furos, secas e sem odores?"
            ]
          },
          {
            titulo: "INSPEÇÃO DOS PRODUTOS",
            itens: [
              "Produtos dentro do prazo de validade (2/3 do shelf life)?",
              "Embalagens organizadas para evitar danos?",
              "Embalagens íntegras/lacradas/sem violação ou contaminação?",
              "Identificação legível: lote, fabricação, validade e registro?"
            ]
          },
          {
            titulo: "INSPEÇÃO DE DOCUMENTAÇÃO",
            itens: ["Produtos acompanhados por laudo de análise?", "Produtos acompanhados por rótulo?"]
          }
        ],

        assinaturaCQ: { label: "Ass. Responsável pelo Controle de Qualidade", name: "assinatura_cq" },
        elaboracao: { label: "Elaboração", name: "elaboracao" }
      }
    ]
  },

  2: {
    id: 2,
    codigo: "PAC-02",
    nome: "Limpeza Operacional",
    planilhas: [
      {
        id: "PAC02_AC01",
        titulo: "AC01 – Check List de Limpeza (B1)",
        tipo: "checklist",
        formato: "pac02_ac01_limpeza_b1",
        documento: {
          titulo: "PAC 02 AC 01 B01 - CHECK LIST DE LIMPEZA - BARRACÃO 01",
          codigo: "PAC 02 AC01 B1",
          elaboracao: "2/13/2008",
          edicao: "5/15/2025",
          revisao: "21"
        },
        perguntaAdequacao:
          "A limpeza e higienização dos utensílios/equipamentos são realizadas na frequência estabelecida? A limpeza e organização do setor está adequada?",
        blocos: [
          {
            id: "diario",
            titulo: "Monitoramento diário",
            itens: [
              { nome: "Balanças", material: "NA" },
              { nome: "Mesa", material: "Metal" },
              { nome: "Peneira Rotativa", material: "Metal" },
              { nome: "Chupim da Peneira", material: "Metal" },
              { nome: "Moinho", material: "Metal" },
              { nome: "Área de lavagem de utensílios", material: "NA" },
              { nome: "Concha", material: "Inox" },
              { nome: "Trincha", material: "NA" },
              { nome: "Bacia", material: "Plástico" },
              { nome: "Peneiras", material: "Metal" }
            ],
            colunasAss: ["2ª", "3ª", "4ª", "5ª", "6ª"]
          },
          {
            id: "semanal",
            titulo: "Monitoramento semanal",
            itens: [
              { nome: "Misturador 01 (externamente)", material: "Metal" },
              { nome: "Misturador 02 (externamente)", material: "Metal" },
              { nome: "Misturador 03 (externamente)", material: "Metal" },
              { nome: "Drageadeira (externamente)", material: "Metal" },
              { nome: "Caixa de Pesagem 01 (externamente)", material: "Metal" },
              { nome: "Caixa de Pesagem 02 (externamente)", material: "Metal" },
              { nome: "Tanque de Ensaque (externamente)", material: "Metal" },
              { nome: "Ensacadeira (externamente)", material: "Metal" },
              { nome: "Carrosséis", material: "Metal" },
              { nome: "Porta bag + esteira", material: "Metal + borracha" },
              { nome: "Piso", material: "Concreto" },
              { nome: "Portas e portões", material: "Metal" },
              { nome: "Cortinas", material: "Plástico" },
              { nome: "Prateleiras matérias primas", material: "Metal" }
            ],
            colunasAss: ["Sem 01", "Sem 02", "Sem 03", "Sem 04", "Sem 05"]
          },
          {
            id: "mensal",
            titulo: "Monitoramento mensal / semestral / anual",
            itens: [
              { nome: "Paletadeira", material: "NA", frequencia: "Mensal" },
              { nome: "Suporte de porta bag", material: "Metal", frequencia: "Mensal" },
              { nome: "Esteira", material: "Metal + borracha", frequencia: "Mensal" },
              { nome: "Paredes", material: "Concreto", frequencia: "Mensal" },
              { nome: "Ventilador", material: "NA", frequencia: "Semestral" },
              { nome: "Reservatórios de água (limpeza externa e fechamento)", material: "Polietileno", frequencia: "Trimestral" },
              { nome: "Telhado", material: "Metal", frequencia: "Anual" }
            ]
          }
        ]
      },

      {
        id: "PAC02_AC02",
        titulo: "AC02 – Limpeza de Caixa de Pesagem",
        tipo: "log",
        formato: "pac02_ac02_caixa_pesagem",
        documento: {
          titulo: "PAC 02 AC02a - LIMPEZA DE CAIXA DE PESAGEM",
          codigo: "PAC 02 AC02a",
          elaboracao: "2/13/2008",
          edicao: "5/15/2025",
          revisao: "21"
        },
        emissaoLabel: "EMISSÃO (MÊS/ANO)",
        equipamentoLabel: "CAIXA DE PESAGEM 01",
        colunas: ["Data", "Equip limpo", "Início", "Produto", "Lote", "Peso Total", "Executor"],
        rodape: ["Monitoramento", "Verificação", "Ass"]
      },

      {
        id: "PAC02_AC03",
        titulo: "AC03 – Limpeza de Misturador (B1)",
        tipo: "log",
        formato: "pac02_ac03_misturador",
        documento: {
          titulo: "PAC 02 AC03 B1 - LIMPEZA DE MISTURADOR",
          codigo: "PAC 02 AC03 B1",
          elaboracao: "2/13/2008",
          edicao: "5/15/2025",
          revisao: "21"
        },
        selecaoEquip: { label: "Selecione o misturador", opcoes: ["MIST. 01", "MIST. 02", "MIST. 03"] },
        extraCamposTopo: [{ label: "Tempo de mistura", name: "tempo_mistura" }],
        emissaoLabel: "EMISSÃO (MÊS/ANO)",
        colunas: ["Data", "Produto", "Lote", "Peso Total", "Hora de início", "Hora de final", "Equip. limpo", "Executor"],
        rodape: ["Monitoramento", "Verificação"]
      },

      {
        id: "PAC02_AC04",
        titulo: "AC04 – Limpeza de Tanque de Ensaque",
        tipo: "log",
        formato: "pac02_ac04_tanque_ensaque",
        documento: {
          titulo: "PAC 02 AC04a - LIMPEZA DE TANQUE DE ENSAQUE",
          codigo: "PAC 02 AC04a",
          elaboracao: "11/27/2024",
          edicao: "5/15/2025",
          revisao: "21"
        },
        emissaoLabel: "MÊS/ANO",
        equipamentoLabel: "TANQUE DE ENSAQUE 01",
        colunas: ["Data", "Equip limpo", "Produto", "Lote", "Quant. Sc", "Executor"],
        rodape: ["Monitoramento", "Verificação"]
      }
    ]
  }
};

/*************************************************
 * PLANILHAS (MOCK): Execuções já realizadas (com preenchimento)
 *************************************************/
const planilhasExecutadas = [
  {
    id: 1001,
    pacId: 1,
    pacCodigo: "PAC-01",
    pacNome: "Higienização",
    acId: "PAC01_AC01",
    acTitulo: "AC01 – Autoavaliação Fornecedores",
    competencia: "01/2026",
    dataExecucao: "2026-01-03",
    responsavel: "João Silva",
    status: "Concluída",
    nc: 0,
    resumo: { tipo: "nota", valor: "85%", detalhe: "Aprovado (mock)" },

    // snapshot (mock)
    preenchimento: {
      fields: {
        data_avaliacao: "2026-01-03",
        razao_social: "Fornecedor Exemplo LTDA",
        cnpj: "12.345.678/0001-99",
        contato: "Fulano",
        email: "fornecedor@exemplo.com",
        telefone: "(11) 99999-9999"
      },
      answers: {
        // autoavaliacao: select "q-<id>" com values 1/0
        "q-1": "1",
        "q-2": "1",
        "q-3": "1",
        "q-4": "1",
        "q-5": "0",
        "q-6": "1"
      }
    }
  },

  {
    id: 1002,
    pacId: 1,
    pacCodigo: "PAC-01",
    pacNome: "Higienização",
    acId: "PAC01_AC02",
    acTitulo: "AC02 – Recepção MP e Embalagens",
    competencia: "01/2026",
    dataExecucao: "2026-01-04",
    responsavel: "Maria Souza",
    status: "Concluída",
    nc: 2,
    resumo: { tipo: "nc", valor: "2 NC", detalhe: "RNC 00012 / RNC 00013 (mock)" },

    preenchimento: {
      fields: {
        data: "04/01/2026",
        fabricacao: "01/01/2026",
        validade: "01/01/2027",
        tipo_recepcao: "Matéria-Prima",
        nf: "12345",
        produto: "Milho Moído",
        transportador: "Transp. Exemplo",
        fornecedor: "Fornecedor X",
        tipo_veiculo: "Truck",
        carroceria: "Graneleiro",
        quantidade: "25.000 kg",
        lote_numero: "L-001",
        numero_registro: "REG-7788",
        numero_rnc: "00012",
        assinatura_cq: "Maria Souza",
        elaboracao: "CQ"
      },
      answers: {
        // radios de checklist
        "mpme_s0_i0": "C",
        "mpme_s0_i1": "C",
        "mpme_s0_i2": "NC",
        "mpme_s0_i3": "C",
        "mpme_s1_i0": "C",
        "mpme_s1_i1": "C",
        "mpme_s2_i0": "C",
        "mpme_s2_i1": "NC",
        "mpme_s2_i2": "C",
        "mpme_s2_i3": "C",
        "mpme_s3_i0": "C",
        "mpme_s3_i1": "C"
      }
    }
  },

  {
    id: 2001,
    pacId: 2,
    pacCodigo: "PAC-02",
    pacNome: "Limpeza Operacional",
    acId: "PAC02_AC02",
    acTitulo: "AC02 – Caixa de Pesagem",
    competencia: "01/2026",
    dataExecucao: "2026-01-02",
    responsavel: "Carlos Lima",
    status: "Em andamento",
    nc: 0,
    resumo: { tipo: "log", valor: "8 linhas", detalhe: "Registros parciais (mock)" },

    preenchimento: {
      fields: {
        emissao: "01/2026",
        equipamento: "CAIXA DE PESAGEM 01",
        monitoramento: "Supervisor A",
        verificacao: "CQ B"
      }
    }
  }
];

/*************************************************
 * FUNÇÃO AUXILIAR
 *************************************************/
function getPacById(pacId) {
  return pacDetails[pacId];
}
