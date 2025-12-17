import { DevotionalContent, Feeling } from '../types';

// Mock Database of Devotionals
const DEVOTIONALS: DevotionalContent[] = [
  {
    id: 'd1',
    feeling: Feeling.ANXIOUS,
    verse: {
      text: "Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus.",
      reference: "Filipenses 4:6"
    },
    reflection: "A ansiedade muitas vezes tenta ocupar o lugar da nossa fé. Ela nos faz viver no futuro, onde não temos controle. Deus nos convida a trazer o peso do amanhã para Ele hoje. Não é sobre negar o problema, é sobre quem está segurando o problema com você.",
    prayer: "Senhor, meu coração está agitado e meus pensamentos não param. Entrego a Ti o que não posso controlar. Troco minha ansiedade pela Tua paz que excede todo entendimento. Guarda minha mente em Cristo Jesus.",
    practice: "Escreva em um papel 3 coisas que estão te deixando ansioso hoje. Depois, rasgue o papel e jogue fora como um ato de entrega a Deus."
  },
  {
    id: 'd2',
    feeling: Feeling.SAD,
    verse: {
      text: "Perto está o Senhor dos que têm o coração quebrantado e salva os de espírito oprimido.",
      reference: "Salmos 34:18"
    },
    reflection: "A tristeza não afasta Deus; ela O atrai. Ele não pede que você finja estar bem. Ele é o Deus que se aproxima justamente quando nos sentimos despedaçados. O Seu silêncio não é ausência, é um abraço que não precisa de palavras.",
    prayer: "Pai, hoje meu coração dói. Obrigado por não exigir que eu esteja forte o tempo todo. Sinto Tua presença no meio da minha dor. Cura minhas feridas e me dá o consolo que só o Teu Espírito pode dar.",
    practice: "Tire 5 minutos de silêncio absoluto. Não peça nada, apenas imagine Jesus sentado ao seu lado, em silêncio, te fazendo companhia."
  },
  {
    id: 'd3',
    feeling: Feeling.GRATEFUL,
    verse: {
      text: "Deem graças ao Senhor, porque ele é bom. O seu amor dura para sempre!",
      reference: "Salmos 136:1"
    },
    reflection: "A gratidão é a chave que abre a porta para a alegria. Mesmo em dias difíceis, a bondade de Deus permanece. Quando focamos no que temos, e não no que falta, nossa perspectiva muda e o coração se enche de esperança.",
    prayer: "Senhor, obrigado por Tua fidelidade. Vejo Tua mão nos detalhes do meu dia. Obrigado pelo fôlego de vida e pelo Teu amor que nunca falha. Que meus lábios sejam cheios de louvor hoje.",
    practice: "Envie uma mensagem para alguém que você ama agradecendo por essa pessoa fazer parte da sua vida."
  },
  {
    id: 'd4',
    feeling: Feeling.OVERWHELMED,
    verse: {
      text: "Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.",
      reference: "Mateus 11:28"
    },
    reflection: "O peso do mundo não foi feito para você carregar. Muitas vezes nos sentimos esmagados pelas responsabilidades, mas Jesus oferece uma troca: o fardo dEle é leve. Descansar nEle não é parar de trabalhar, é trabalhar a partir do descanso.",
    prayer: "Jesus, estou cansado. Sinto que não vou dar conta. Aceito o Teu convite de descanso. Ensina-me a andar no Teu ritmo, e não na correria do mundo. Renova minhas forças.",
    practice: "Identifique uma tarefa que você pode delegar ou deixar de fazer hoje para ter mais tempo de descanso mental."
  },
  {
    id: 'd5',
    feeling: Feeling.FAITHFUL,
    verse: {
      text: "Ora, a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos.",
      reference: "Hebreus 11:1"
    },
    reflection: "Fé não é um sentimento, é uma postura. É decidir confiar no caráter de Deus mesmo quando as circunstâncias dizem o contrário. Hoje, sua fé está sendo fortalecida para que você possa mover montanhas amanhã.",
    prayer: "Deus, eu creio, mas ajuda-me na minha incredulidade. Quero ver o mundo com os Teus olhos. Que minha fé não seja apenas palavras, mas poder e vida.",
    practice: "Declare em voz alta uma promessa de Deus para a sua vida hoje, mesmo que ainda não a veja concretizada."
  },
  {
    id: 'd6',
    feeling: Feeling.PEACEFUL,
    verse: {
      text: "Tu conservarás em perfeita paz aquele cujo propósito é firme, porque ele confia em ti.",
      reference: "Isaías 26:3"
    },
    reflection: "A paz perfeita não é a ausência de guerra, é a presença de Deus. Quando mantemos nosso foco nEle, as tempestades ao redor perdem a força de nos abalar. Aproveite este momento de calmaria para se aprofundar nas raízes.",
    prayer: "Senhor, obrigado por esta paz que inunda meu ser. Que eu possa ser um instrumento de paz onde houver conflito hoje. Guarda meu coração no Teu abrigo.",
    practice: "Respire fundo três vezes e sorria, agradecendo a Deus pelo privilégio de ter paz interior."
  }
];

export const BONUS_DEVOTIONAL: DevotionalContent = {
  id: 'bonus-1',
  feeling: Feeling.RANDOM,
  isBonus: true,
  verse: {
    text: "Pois eu bem sei os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.",
    reference: "Jeremias 29:11"
  },
  reflection: "Você completou uma semana de busca sincera. O conteúdo bônus de hoje é um lembrete: Deus não apenas te ouve, Ele te planejou. Sua constância é um reflexo do amor dEle atraindo você.",
  prayer: "Pai, obrigado por me sustentar nesta jornada. Que eu continue caminhando Contigo, não por obrigação, mas por amor. Meu futuro está seguro em Tuas mãos.",
  practice: "Tire o dia de hoje para não pedir nada, apenas contemplar a criação de Deus e agradecer por Sua fidelidade nesta semana."
};

const ENCOURAGEMENT_MESSAGES = [
  "Deus honra a constância silenciosa.",
  "Mesmo em dias comuns, você escolheu estar aqui.",
  "Não foi perfeição, foi presença.",
  "Pequenos encontros diários constroem grandes raízes.",
  "Sua alma respira melhor quando você silencia com Deus.",
  "O caminho se faz caminhando, um dia de cada vez.",
  "Sua constância é uma forma de adoração.",
  "A semente plantada hoje dará frutos no tempo certo."
];

export const getEncouragement = () => {
  return ENCOURAGEMENT_MESSAGES[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.length)];
};

export const getSpiritualTitle = (streak: number): string => {
  if (streak >= 30) return "Raízes Profundas";
  if (streak >= 11) return "Constante no Caminho";
  if (streak >= 4) return "Em Caminhada";
  return "Buscando a Presença";
};

export const getGreeting = (name: string): string => {
  const hour = new Date().getHours();
  if (hour < 12) return `Bom dia, ${name}`;
  if (hour < 18) return `Boa tarde, ${name}`;
  return `Boa noite, ${name}`;
};

export const getDailyMessage = (name?: string): string => {
  const DAILY_MESSAGES_BANK = [
    "{name}, se o café não resolveu, talvez o silêncio resolva.",
    "Hoje não é sobre ser forte, {name}. É sobre estar presente.",
    "Deus também fala quando tudo fica quieto, {name}. Escute.",
    "{name}, você não é a sua lista de tarefas. Respire.",
    "A pressa é inimiga da conexão, {name}. Desacelere o passo.",
    "{name}, o mundo não vai acabar se você parar por 5 minutos."
  ];

  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const index = dayOfYear % DAILY_MESSAGES_BANK.length;
  const rawMessage = DAILY_MESSAGES_BANK[index];
  
  if (name) return rawMessage.replace("{name}", name);
  return rawMessage.replace("{name}, ", "").replace(", {name}", "").replace("{name}", "").trim();
};

export const getDevotional = (feeling: Feeling, seenIds: string[]): DevotionalContent | null => {
  let candidates = DEVOTIONALS.filter(d => 
    !seenIds.includes(d.id) && (feeling === Feeling.RANDOM || d.feeling === feeling)
  );
  if (candidates.length === 0) candidates = DEVOTIONALS.filter(d => !seenIds.includes(d.id));
  if (candidates.length === 0) return DEVOTIONALS[Math.floor(Math.random() * DEVOTIONALS.length)];
  return candidates[Math.floor(Math.random() * candidates.length)];
};