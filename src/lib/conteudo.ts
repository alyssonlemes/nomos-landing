/** Capítulos da narrativa, na ordem da página. `id` = `data-capitulo` da cena 3D. */
export const RECURSOS = [
  {
    id: "cadastro",
    nome: "Cadastro",
    resumo: "Processo preenchido pelo número CNJ",
    titulo: "Informe o número. O processo se preenche.",
    textoCurto: "Digite o número CNJ. Tribunal, partes, assuntos e andamentos chegam do DataJud, prontos para conferir.",
    texto:
      "Digite o número CNJ e consulte o DataJud. Tribunal, órgão julgador, valor da causa, assuntos, partes e andamentos chegam prontos para conferência.",
  },
  {
    id: "prazos",
    nome: "Prazos",
    resumo: "Publicações e vencimentos contados",
    titulo: "Cada publicação vira um prazo contado.",
    textoCurto: "Publicações entram na ficha e o vencimento é contado em dias úteis (art. 224 do CPC). Sem prazo no texto, o Nomos pede conferência.",
    texto:
      "Com o acompanhamento ligado, novas publicações e andamentos entram na ficha do processo. Quando o texto traz o prazo, o vencimento é contado em dias úteis, na forma do art. 224 do CPC. Quando não traz, o Nomos pede conferência.",
  },
  {
    id: "atividades",
    nome: "Atividades",
    resumo: "O trabalho da equipe em quadro",
    titulo: "O trabalho do escritório em um quadro.",
    textoCurto: "Tarefas em colunas, com prioridade, responsável, comentários e anexos.",
    texto:
      "Tarefas e compromissos organizados em colunas, com prioridade, responsável, participantes, comentários, anexos e histórico de cada movimentação.",
  },
  {
    id: "jurimetria",
    nome: "Jurimetria",
    resumo: "Tempo estimado de tramitação",
    titulo: "Quanto tempo o processo ainda deve levar.",
    textoCurto: "Pelo número e tribunal, a estimativa da duração total, do tempo decorrido e do que ainda falta.",
    texto:
      "Informe o número do processo e o tribunal. A jurimetria estima a duração total, o tempo já decorrido e o que ainda falta, com base em processos já encerrados.",
  },
  {
    id: "inteligencia",
    nome: "Inteligência",
    resumo: "Modelo treinado e assistente",
    titulo: "Um modelo que aprendeu com processos encerrados.",
    textoCurto: "Um modelo de aprendizado de máquina treinado com processos encerrados e um assistente que entende perguntas em texto livre.",
    texto:
      "A estimativa vem de um modelo de aprendizado de máquina treinado com processos já finalizados. O assistente de jurimetria entende perguntas em texto livre: envie o número CNJ para uma previsão ou pergunte o tempo médio de uma área em um tribunal.",
  },
  {
    id: "dashboard",
    nome: "Dashboard",
    resumo: "Indicadores e exportação para Excel",
    titulo: "A carteira inteira, em uma leitura.",
    textoCurto: "Processos ativos, clientes e status numa leitura, com exportação para Excel.",
    texto:
      "Processos ativos, clientes, ações novas e a distribuição por status. Exporte o relatório para Excel quando precisar levar os números adiante.",
  },
] as const;

/** Destinos do menu, do índice lateral e do menu mobile, na ordem da página. */
export const SECOES = [
  ...RECURSOS.map((r, i) => ({ id: r.id, rotulo: r.nome, numero: String(i + 1).padStart(2, "0"), resumo: r.resumo, grupo: "funcionalidades" as const })),
  { id: "equipe", rotulo: "Equipe", numero: undefined, resumo: "Perfis de acesso e convites", grupo: "escritorio" as const },
  { id: "faq", rotulo: "Perguntas", numero: undefined, resumo: "Dúvidas frequentes", grupo: "escritorio" as const },
  { id: "contato", rotulo: "Contato", numero: undefined, resumo: "Fale com o comercial", grupo: "escritorio" as const },
];

export const PERGUNTAS = [
  {
    pergunta: "O que é o Nomos?",
    resposta:
      "Um sistema de gestão para escritórios de advocacia: clientes, processos, prazos, atividades da equipe, dashboard e jurimetria sobre o tempo de tramitação.",
  },
  {
    pergunta: "De onde vêm os dados do processo?",
    resposta:
      "Do DataJud, a base pública do CNJ. Ao informar o número do processo, o Nomos traz os dados disponíveis para você conferir antes de salvar.",
  },
  {
    pergunta: "O prazo calculado substitui a conferência do advogado?",
    resposta:
      "Não. O vencimento é estimado em dias úteis, descontando fins de semana e feriados nacionais. Recesso forense e feriados locais devem ser conferidos no texto da publicação.",
  },
  {
    pergunta: "Os dados de um escritório se misturam com os de outro?",
    resposta: "Não. Cada escritório enxerga apenas os próprios clientes, processos, atividades e usuários.",
  },
  {
    pergunta: "Como começo a usar?",
    resposta:
      "Escreva para o nosso comercial pelo e-mail. Apresentamos o sistema e preparamos o acesso do seu escritório.",
  },
] as const;
