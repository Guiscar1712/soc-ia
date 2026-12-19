export type Material = {
  id: string;
  /** Nome curto, usado na lista. */
  name: string;
  /** Frente do escritório que o material atende; vira o filtro da biblioteca. */
  kind: "Marketing" | "Organização" | "Comercial" | "Atendimento" | "Peças" | "Pesquisa";
  /** Título do material; o trecho em `hook` fecha a frase. */
  title: string;
  hook: string;
  /** O problema que o material ataca, o que a pessoa leva e o que muda depois. */
  problem: string;
  lead: string;
  gain: string;
  steps: [string, string][];
  requires: string;
  /** Link do download: checkout gratuito da Eduzz, que entrega a skill e o guia "Leia primeiro". */
  href?: string;
  /** Texto do botão de download; sem ele, "Baixar grátis". */
  cta?: string;
  /** Imagem opcional do material, mostrada no item aberto. */
  image?: { src: string; alt: string; width: number; height: number };
};

const EDUZZ = "https://chk.eduzz.com/";
const INSTALAR: [string, string] = [
  "Baixe e instale",
  "No Claude do computador: Personalização, Habilidades, Adicionar. Envie o arquivo fechado, sem descompactar.",
];
/** As skills mais novas são enviadas pelo menu Plugins, como mostra o guia "Leia primeiro" delas. */
const INSTALAR_PLUGIN: [string, string] = [
  "Baixe e instale",
  "No Claude do computador: Plugins, Adicionar, Fazer upload de plugin. Envie o arquivo fechado, sem descompactar.",
];
const CLAUDE = "Requer Claude no computador, com a criação de arquivos ligada. A assinatura do Claude não está incluída.";

/** Cada material gratuito entra aqui; a biblioteca lista na ordem e cria os filtros por frente.
    Textos tirados do guia "Leia primeiro" de cada skill (pasta "Material gratuito" no Drive). */
export const MATERIAIS: Material[] = [
  {
    id: "simples-nacional",
    name: "Simples Nacional",
    kind: "Pesquisa",
    title: "CBS e IBS do Simples, nota por nota,",
    hook: "com as regras da Receita.",
    problem:
      "Cada nota do Simples pede uma conta própria de CBS e IBS: o anexo muda com a atividade e o fator r, e o ISS retido ou isento troca a alíquota.",
    lead: "Uma skill que calcula CBS e IBS de NFS-e, NF-e e outros documentos com as regras da calculadora oficial que a Receita publicou no GitHub. Ela diz qual anexo vale para a atividade, inclusive pelo fator r, mostra quando o ISS muda a alíquota (retido, isento pela cidade ou fora do Simples) e explica os erros VSN da calculadora, com o campo a corrigir.",
    gain: "Cada cálculo vem com a alíquota aplicada, o anexo e a regra usada, para você conferir antes de decidir.",
    steps: [
      INSTALAR_PLUGIN,
      ["Pergunte sobre a nota", "Informe o documento, a atividade, o valor e as alíquotas efetivas do mês. Ou pergunte por um anexo, pelo fator r ou por um erro VSN."],
      ["Confira antes de usar", "É simulação. Para a nota fiscal, o cálculo oficial é o da API da Receita."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}E9OGPKXGWB`,
    cta: "Quero a skill",
  },
  {
    id: "danfse",
    name: "DANFSe em PDF",
    kind: "Pesquisa",
    title: "O XML da NFS-e vira o DANFSe em PDF,",
    hook: "no modelo oficial.",
    problem: "O cliente pede a nota em PDF e você tem o XML. Com várias notas no mês, o trabalho se repete a cada arquivo.",
    lead: "Uma skill que recebe o XML da NFS-e e devolve o DANFSe em PDF, com o gerador oficial que a Receita publicou no GitHub. O PDF sai no modelo oficial, com QR Code e chave de acesso. Ela faz várias notas de uma vez, um PDF por XML, e marca a nota como cancelada ou substituída.",
    gain: "Antes de entregar o PDF, ela mostra número, tomador, valor e ambiente da nota para você conferir.",
    steps: [
      INSTALAR_PLUGIN,
      ["Anexe o XML", "Abra uma conversa nova, anexe o XML da NFS-e e escreva: \"gera o DANFSe\"."],
      ["Confira antes de enviar", "Veja número, tomador e valores no PDF. O documento que vale é o XML da nota autorizada: correção se faz no emissor, não no PDF."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}69K12KO3WO`,
    cta: "Quero a skill",
  },
  {
    id: "prompts-muse",
    name: "Prompts para o Muse",
    kind: "Marketing",
    title: "Muse no marketing jurídico,",
    hook: "com os prompts prontos.",
    problem: "Você abre o Muse para cuidar do marketing do escritório e não sabe o que pedir. O conteúdo sai sem falar com o seu cliente.",
    lead: "Um passo a passo com os prompts prontos para descobrir o seu cliente, entender o que ele procura e escrever para ele.",
    gain: "Você não começa do zero: copia o prompt, cola no Muse e segue a ordem.",
    steps: [
      ["Baixe o passo a passo", "Ele traz os prompts na ordem de uso."],
      ["Copie e cole no Muse", "Comece pelo primeiro: descobrir o seu cliente."],
      ["Siga a sequência", "Depois, entenda o que ele procura e escreva para ele."],
    ],
    requires: "Requer acesso ao Muse, que não está incluído.",
    href: `${EDUZZ}40QRYG3J9B`,
    image: { src: "/material/muse.webp", alt: "Muse, o mascote, de terno azul e gravata, acenando com papéis na mão", width: 770, height: 550 },
  },
  {
    id: "obsidian",
    name: "Obsidian: cérebro para IA",
    kind: "Organização",
    title: "Seu Obsidian,",
    hook: "um cérebro que qualquer IA entende.",
    problem:
      "O que o escritório sabe está espalhado, e a IA responde genérico porque não acha nada nem sabe em que confiar.",
    lead: "Uma skill que monta o seu Obsidian do zero, ou arruma o que você já tem: pastas por camada, regras que toda IA lê antes de mexer, modelos de nota e um selo de confiança em cada nota.",
    gain: "Você monta uma vez. Depois é só pedir: \"cadastra esse cliente no vault\" ou \"o que temos sobre esse adverso?\".",
    steps: [
      INSTALAR,
      ["Escreva a frase", "Abra uma conversa nova e escreva: \"quero organizar meu Obsidian\". Ela ensina a instalar o Obsidian, se você ainda não tem."],
      ["Aprove e ela monta", "Ela faz algumas perguntas sobre o escritório, mostra a proposta e só cria as pastas e regras com o seu OK."],
    ],
    requires: `${CLAUDE} O Obsidian é gratuito.`,
    href: `${EDUZZ}KW8Z4DQD01`,
  },
  {
    id: "proposta-de-honorarios",
    name: "Proposta de honorários",
    kind: "Comercial",
    title: "Uma proposta de honorários",
    hook: "que o cliente entende.",
    problem: "Proposta mandada em texto solto no WhatsApp, sem escopo claro, que vira discussão depois.",
    lead: "Uma skill que monta a proposta em PDF, com escopo, passo a passo e tabela de honorários, na identidade do seu escritório. Vem junto uma mensagem curta para enviar com o arquivo.",
    gain: "O cliente vê o que está incluso, o que não está e quanto custa. O valor é o que você informar: a skill nunca sugere número.",
    steps: [
      INSTALAR,
      ["Escreva a frase", "Abra uma conversa nova e escreva: \"proposta de honorários\"."],
      ["Aprove cada etapa", "Quem envia e para quem, escopo, passo a passo e honorários. Uma etapa de cada vez."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}39ZR3PB7WE`,
  },
  {
    id: "checklist-de-documentos",
    name: "Checklist de documentos",
    kind: "Atendimento",
    title: "A lista certa de documentos",
    hook: "para cada ação.",
    problem: "Cada caso começa com a mesma pergunta: quais documentos eu peço? E depois vem a cobrança do que o cliente não mandou.",
    lead: "Uma skill que entrevista o caso, monta o checklist por área com prioridade e onde conseguir cada documento, escreve a mensagem para o cliente e as cobranças de D+2, D+5 e D+10.",
    gain: "A lista sai pronta para enviar, e cada cobrança cita só o que ainda falta.",
    steps: [
      INSTALAR,
      ["Escreva a frase", "Abra uma conversa nova e escreva: \"checklist de documentos\"."],
      ["Conte o caso", "Área, ação, fase e o que o cliente já entregou. Ela não pede de novo o que você já tem."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}E9OGN4BQWB`,
  },
  {
    id: "visual-law",
    name: "Visual law",
    kind: "Peças",
    title: "Visual law do jeito certo,",
    hook: "sem enfeite.",
    problem: "Peça com quadro e ícone que não ajuda quem lê, ou visual law feito à mão que toma a tarde inteira.",
    lead: "Uma skill que entrevista a demanda, escolhe os componentes certos (linha do tempo, quadro de provas, tabela de valores) e entrega a peça em Word e PDF, com as cores e a identidade de quem assina.",
    gain: "O visual reforça o texto em vez de substituir. Todo número tem o documento de origem e a skill confere página por página.",
    steps: [
      INSTALAR,
      ["Escreva a frase", "Abra uma conversa nova e escreva: \"visual law\"."],
      ["Aprove o plano e a amostra", "Ela mostra quais componentes entram e por quê, e monta um trecho para você corrigir antes do documento inteiro."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}E0DKY4K691`,
  },
  {
    id: "contrato-e-procuracao",
    name: "Contrato e procuração",
    kind: "Peças",
    title: "Contrato e procuração",
    hook: "em visual law.",
    problem: "Contrato de honorários e procuração saem de um modelo antigo, que o cliente assina sem entender o que contratou.",
    lead: "Uma skill que monta o contrato e a procuração em visual law, com a identidade do seu escritório.",
    gain: "O cliente lê e entende o que está assinando, e os dois documentos saem no mesmo padrão.",
    steps: [
      INSTALAR,
      ["Peça o documento", "Abra uma conversa nova e peça o contrato ou a procuração em visual law."],
      ["Revise antes de enviar", "Confira partes, poderes e valores antes de mandar para assinatura."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}G96RR2OPW1`,
  },
  {
    id: "papel-timbrado",
    name: "Papel timbrado",
    kind: "Peças",
    title: "Seu papel timbrado,",
    hook: "sem o texto bater na arte.",
    problem: "O texto invade o cabeçalho, a segunda página sai torta e cada pessoa do escritório usa um modelo diferente.",
    lead: "Uma skill que descobre o tipo do seu timbrado, mede as margens pela sua arte e entrega o modelo em Word (.docx e .dotx), testado em mais de uma página, com um PDF de conferência.",
    gain: "Você faz uma vez. Em qualquer documento novo, abre uma cópia do modelo e o texto já fica no lugar certo.",
    steps: [
      INSTALAR,
      ["Escreva a frase", "Abra uma conversa nova e escreva: \"configurar timbrado\"."],
      ["Mande o material", "Logo, arte e os dados que vão no papel: nome, OAB, endereço e contatos. Depois, aprove as medidas."],
    ],
    requires: CLAUDE,
    href: `${EDUZZ}8017XKVK07`,
  },
  {
    id: "leis-do-brasil",
    name: "Leis do Brasil",
    kind: "Pesquisa",
    title: "O Claude para de responder lei",
    hook: "de cabeça.",
    problem: "A IA cita artigo que não existe ou texto de lei desatualizado, e você só descobre na hora de conferir.",
    lead: "Uma skill que busca e lê o texto oficial de leis brasileiras num acervo aberto (Constituição, leis federais, estaduais e municipais, súmulas e temas repetitivos) e responde citando o artigo e a fonte.",
    gain: "Antes de afirmar o que a norma diz, o Claude localiza o texto e mostra de onde tirou.",
    steps: [
      INSTALAR,
      ["Pergunte", "O que diz uma lei, um artigo, uma súmula ou um tema. Ou peça para conferir uma citação."],
      ["Confira a fonte", "A resposta vem com o artigo e o link. Leia o texto antes de usar numa peça."],
    ],
    requires: "Requer Claude no computador. A assinatura do Claude não está incluída.",
    href: `${EDUZZ}797ZN6V80E`,
  },
  {
    id: "reforma-tributaria",
    name: "Reforma Tributária",
    kind: "Pesquisa",
    title: "CBS e IBS com a base da Receita,",
    hook: "não de memória.",
    problem: "Cliente pergunta como a operação dele fica na reforma e a resposta depende de tabela que muda a cada publicação.",
    lead: "Uma skill que consulta a base oficial da Calculadora da Reforma Tributária, publicada pela Receita Federal (CST, cClassTrib, reduções, fundamentação na LC 214/2025, NCM e NBS), e faz simulação didática de CBS e IBS.",
    gain: "O Claude responde consultando as mesmas tabelas da calculadora oficial e aponta o artigo que fundamenta.",
    steps: [
      INSTALAR,
      ["Pergunte", "Como um produto ou serviço é tratado no IBS e na CBS, qual cClassTrib usar ou quanto daria o imposto de um valor."],
      ["Confira antes de usar", "A simulação é didática. Confira na calculadora oficial antes de orientar o cliente."],
    ],
    requires: "Requer Claude no computador. A assinatura do Claude não está incluída.",
    href: `${EDUZZ}Z0B1Y4BR9A`,
  },
];
