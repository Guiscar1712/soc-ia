/** Conteúdo da página de vendas da Caixa Preta SÓC.IA. As skills vêm de box-carousel (mesma lista das outras páginas). */

export const PROBLEMS: [string, string][] = [
  ["O padrão mora na sua cabeça", "Contrato, checklist, petição: cada um sai de um jeito, e só você sabe qual é o jeito certo."],
  ["A IA responde genérico", "Sem o padrão do escritório, ela devolve um texto que serviria para qualquer advogado."],
  ["O cliente chega por acaso", "Uma indicação aqui, um post ali. Ninguém anotou de onde veio cada contrato."],
];

export const GUIDES = [
  "Boas-vindas e Guia de início, para instalar a primeira ferramenta e conferir o resultado",
  "Mapa do caso, para ver a jornada e onde usar cada ferramenta",
  "Manual do Claude para o escritório, com orientações de uso e cuidados com dados",
  "30 prompts para copiar, colar e adaptar",
  "Como criar o seu primeiro projeto no Claude, passo a passo",
  "5 POPs de exemplo, com prompts para adaptar à sua rotina",
];

export const QUESTIONS = [
  "O que vende e pra quem?",
  "Por onde o cliente chega?",
  "Como ele fecha?",
  "Quanto isso custa e quanto devolve?",
];

/** O que muda na advocacia em relação ao método original. */
export const OAB = [
  "Sem oferecer serviço a quem não pediu",
  "Sem promessa de resultado",
  "Sem pagamento por indicação",
  "Anúncio só informativo",
];

export type Ebook = {
  id: string;
  group: string;
  name: string;
  promise: string;
  about: string;
  items: string[];
  pages: number;
};

export const EBOOKS: Ebook[] = [
  {
    id: "etapa-1",
    group: "Playbook de Captação · Etapa 1",
    name: "Oferta e posicionamento",
    promise: "Pare de ser comparado só pelo valor dos honorários.",
    about:
      "Como escolher para quem trabalhar, desenhar o serviço que você entrega e explicar isso de um jeito que o cliente compare entrega com entrega.",
    items: [
      "Os quatro sinais de um bom mercado e um exercício para dar nota a três recortes",
      "A equação de valor, sem prometer resultado",
      "Cinco ligações de 15 minutos para ouvir o cliente e mapear as dores por fase",
      "A folha do que está incluso nos honorários: ajuste o escopo, não o preço",
    ],
    pages: 28,
  },
  {
    id: "etapa-2",
    group: "Playbook de Captação · Etapa 2",
    name: "Canais e aquisição",
    promise: "Saiba de onde vem cada contrato do ano.",
    about:
      "Os quatro jeitos de uma empresa ser conhecida, adaptados ao que a OAB permite, e como medir cada canal pelo contrato que ele traz.",
    items: [
      "A planilha de origem: uma linha por contato e quanto custa cada contrato",
      "O cliente atual como o melhor canal e a rede de quem atende o seu cliente antes de você",
      "Conteúdo que puxa conversa, site e Google Meu Negócio",
      "Anúncio medido por contrato: o que pode e o que não pode",
    ],
    pages: 31,
  },
  {
    id: "etapa-3",
    group: "Playbook de Captação · Etapa 3",
    name: "Conversão",
    promise: "Quem responde primeiro leva a consulta.",
    about:
      "O caminho entre o primeiro contato e o contrato assinado, tratado como processo. É a etapa com efeito mais rápido, porque os contatos já estão chegando.",
    items: [
      "Prazo de resposta, três modelos de primeira mensagem e cinco perguntas antes da consulta",
      "A consulta inicial com roteiro, em seis passos",
      "Quatro retornos em 14 dias, e quando parar",
      "O que responder a \"está caro\", \"vou pensar\" e \"vou ver com outro\"",
    ],
    pages: 31,
  },
  {
    id: "etapa-4",
    group: "Playbook de Captação · Etapa 4",
    name: "Números e previsibilidade",
    promise: "Quantos contatos você precisa para bater a meta?",
    about: "Os números que toda empresa acompanha, traduzidos para o escritório. Esta etapa junta as outras três.",
    items: [
      "Quanto custa e quanto vale um cliente, com a conta do seu escritório",
      "A conta de trás para frente: da meta ao número de contatos, com fórmulas para planilha",
      "Faturar não é receber: o funil do dinheiro e a rotina de cobrança",
      "Painel com doze indicadores por área e 30 minutos toda segunda-feira",
    ],
    pages: 29,
  },
  {
    id: "prospectar",
    group: "E-book de apoio",
    name: "15 formas de prospectar, dentro da ética",
    promise: "O cliente certo te encontrando, por iniciativa dele.",
    about: "Cada forma vem com passo a passo, custo, prazo, potencial, como medir e o cuidado com a OAB.",
    items: [
      "Base quente: experiência que gera indicação, encerramento de caso com orientação, newsletter",
      "Rede de profissionais parceiros e de advogados de outras áreas",
      "Conteúdo e busca: Instagram com recorte, Google Meu Negócio, site, vídeos",
      "A matriz para escolher três formas e um plano de 90 dias",
    ],
    pages: 30,
  },
  {
    id: "indicadores",
    group: "E-book de apoio",
    name: "Indicadores para crescer como empresa",
    promise: "Decidir com número, não com sensação.",
    about: "25 indicadores. Cada um traz a pergunta que responde, a fórmula, um exemplo, como ler e onde agir.",
    items: [
      "Receita: contratado e recebido, ticket médio, receita por serviço",
      "Clientes: custo de aquisição, valor do cliente, motivos de perda",
      "Pessoas, rentabilidade e caixa: margem por serviço, inadimplência, reserva em meses",
      "Como montar o painel com 8 a 12 indicadores e o ritual de gestão",
    ],
    pages: 40,
  },
];

export const EBOOK_PAGES = EBOOKS.reduce((sum, e) => sum + e.pages, 0);

export const IN_EACH = [
  "Exercícios",
  "Modelos para copiar",
  "Tabelas",
  "Fórmulas para planilha",
  "Prompts prontos para IA",
  "Lista final de checagem",
  "O cuidado com a OAB em cada etapa",
];

export const STEPS: [string, string][] = [
  ["Instale", "Cada ferramenta vem com o arquivo de instalação e um guia. Comece por uma."],
  ["Ensine o seu padrão", "Informe o contexto do escritório e como o trabalho é feito aí."],
  ["Confira e ajuste", "A ferramenta prepara. Você revisa antes de enviar, assinar ou protocolar."],
  ["Leia uma parte por semana", "Comece pela Etapa 1 do Playbook e faça os exercícios com os seus números."],
];

export const FOR_WHOM = [
  "Advogadas e advogados que trabalham sozinhos",
  "Escritórios com equipe que querem padronizar a rotina",
  "Quem prefere instalar e aplicar no próprio ritmo",
];

export const NOT_INCLUDED = [
  "Aulas ou acompanhamento individual",
  "Configuração individual no seu Claude ou ChatGPT",
  "Integrações com sistemas externos",
  "Assinatura do Claude ou do ChatGPT",
];

export const FAQ: [string, string][] = [
  ["Preciso saber usar IA?", "Você recebe guias de instalação e uso. Comece com uma ferramenta e siga as orientações de configuração e revisão."],
  ["Preciso do Claude ou do ChatGPT?", "Sim, de um dos dois. As skills exigem execução de código e criação de arquivos habilitadas, e a de legislação também exige pesquisa na web. Os custos da plataforma não estão incluídos."],
  ["Serve para escritório pequeno?", "Sim. Os exercícios funcionam com um advogado só. Os números dos exemplos são ilustrativos: você usa os seus."],
  ["Está dentro das regras da OAB?", "Os materiais seguem o Código de Ética e o Provimento 205/2021. Em cada forma de captação há um bloco com o cuidado específico."],
  ["Preciso anunciar?", "Não. O anúncio é só um dos canais, e várias formas não custam dinheiro, só rotina."],
  ["É um curso ou consultoria?", "É um conjunto de ferramentas e materiais para aplicar por conta própria. Não inclui aulas nem acompanhamento individual."],
  ["Posso usar os documentos sem revisar?", "Não. Revise antes de enviar, assinar ou protocolar. A IA pode cometer erros."],
  ["Posso usar dados de clientes?", "Os guias orientam a reduzir a exposição de dados. Use apenas as informações necessárias, observando o sigilo profissional e as regras aplicáveis."],
];
