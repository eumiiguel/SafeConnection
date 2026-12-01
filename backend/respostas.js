// =============================================================
// Cérebro do chat do SafeConnection (sem IA externa, sem custo)
//
// Como funciona:
//  1. Cada categoria tem palavras-chave (SEM acento - o texto da pessoa é normalizado).
//  2. A categoria com MAIOR pontuação vence (frases longas valem mais que palavras soltas).
//  3. O bot "espelha" o que a pessoa disse ("Você disse que está se sentindo mal...").
//  4. Duas vozes: 'bot' (assistente virtual) e 'voluntario' (pessoa que assumiu o chat).
//  5. Evita repetir respostas que acabou de dar.
//
// Para ampliar: adicione categorias em CATEGORIAS. Palavras-chave sempre minúsculas e sem acento.
// =============================================================

const NOME_VOLUNTARIO_SIMULADO = 'Franciele';

const PRIMEIRA_MENSAGEM =
  'Olá! Sou o assistente virtual do SafeConnection. Como você está se sentindo hoje, e o que você precisa agora?';

function mensagemConexao() {
  return `Oi, aqui é a ${NOME_VOLUNTARIO_SIMULADO}, vou continuar seu atendimento a partir de agora. Como você está se sentindo hoje?`;
}

// ---------- utilitários ----------

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function contarPalavras(texto) {
  return texto.trim().split(/\s+/).filter(Boolean).length;
}

function contemPalavra(textoNormalizado, palavra) {
  const escapada = palavra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // palavras curtas exigem palavra inteira ("oi" não casa com "coisas" nem "oitavo")
  const regex = palavra.length <= 4
    ? new RegExp('\\b' + escapada + '\\b')
    : new RegExp('\\b' + escapada);
  return regex.test(textoNormalizado);
}

// ---------- pedido explícito de voluntário ----------

const FRASES_QUER_VOLUNTARIO = [
  'falar com um voluntario', 'falar com voluntario', 'quero um voluntario', 'quero voluntario',
  'conectar com voluntario', 'conectar com um voluntario', 'quero um atendente', 'quero atendente',
  'falar com alguem', 'quero uma pessoa', 'quero falar com uma pessoa', 'quero um humano',
  'falar com humano', 'me conecta com alguem', 'conversar com voluntario', 'chamar um voluntario',
  'chama um voluntario', 'quero conversar com alguem', 'pode chamar um voluntario',
  'quero falar com um atendente', 'falar com uma pessoa de verdade', 'pessoa de verdade',
];

function querFalarComVoluntario(textoNormalizado) {
  return FRASES_QUER_VOLUNTARIO.some((f) => textoNormalizado.includes(f));
}

// ---------- categorias ----------
// respostas: servem para as duas vozes | so_bot / so_voluntario: extras de cada voz
// risco: true => tem prioridade máxima e esconde a caixa de opções
// max_palavras: só vale se a mensagem for curta (ex.: saudação, "sim")
// espelhar: false => não repete a frase da pessoa antes de responder

const CATEGORIAS = [
  {
    nome: 'risco',
    risco: true,
    espelhar: false,
    peso: 1000,
    palavras: [
      'suicid', 'me matar', 'acabar com tudo', 'nao quero mais viver', 'nao aguento mais viver',
      'tirar minha vida', 'nao vale a pena viver', 'quero morrer', 'queria morrer', 'desistir de tudo',
      'me machucar', 'me cortar', 'automutil', 'acabar com minha vida', 'pensando em morrer',
      'nao tenho motivo pra viver', 'quero sumir', 'sumir do mundo', 'melhor sem mim',
      'ninguem sentiria minha falta', 'nao quero acordar', 'queria sumir', 'vontade de sumir', 'queria desaparecer', 'quero desaparecer', 'nao queria existir', 'queria nao existir', 'dormir e nao acordar', 'nunca ter nascido', 'nao vejo saida', 'nao aguento mais tudo', 'pensar em morrer',
    ],
    respostas: [
      'O que você está sentindo é muito sério e importa muito. Você não precisa passar por isso sozinho(a). Você está em um lugar seguro agora? Se puder, fale com o CVV pelo 188 (gratuito, 24 horas) ou acesse cvv.org.br. Se estiver em perigo, ligue 192 (SAMU) ou 190.',
      'Obrigado por confiar isso a mim. Sua vida importa. Por favor, procure agora o CVV pelo 188 (gratuito e sigiloso, 24 horas) ou o cartão de ajuda urgente do menu. Se houver risco imediato, ligue 192 ou 190. Eu continuo aqui com você.',
    ],
  },
  {
    nome: 'violencia',
    risco: true,
    espelhar: false,
    peso: 800,
    palavras: [
      'me bate', 'me batem', 'apanho', 'apanhando', 'violencia', 'agressao', 'me agride', 'abuso',
      'abusad', 'assedio', 'assediad', 'me ameaca', 'ameacad', 'medo de ir pra casa', 'me forca',
    ],
    respostas: [
      'Sinto muito que você esteja passando por isso. Você não merece ser tratado(a) assim, e a culpa não é sua. Sua segurança vem primeiro: se estiver em perigo agora, ligue 190. Mulheres podem ligar para o 180, e o 100 atende denúncias de violações de direitos humanos. Você está em um lugar seguro agora?',
    ],
  },
  {
    nome: 'ataque_panico',
    peso: 100,
    espelhar: false,
    palavras: ['ataque de panico', 'falta de ar', 'coracao acelerado', 'coracao disparado', 'crise de panico', 'crise de ansiedade', 'nao consigo respirar', 'mao tremendo'],
    respostas: [
      'Você não está sozinho(a), estou aqui. Vamos respirar juntos: inspire pelo nariz contando até 4, segure por 4 segundos e solte devagar pela boca contando até 6. Repita algumas vezes, sem pressa. Isso costuma passar. Me conta como você está agora?',
    ],
  },
  {
    nome: 'es_robo',
    peso: 60,
    espelhar: false,
    palavras: ['voce e um robo', 'voce e real', 'voce e humano', 'voce e humana', 'e um bot', 'inteligencia artificial', 'voce e uma ia', 'falando com robo', 'isso e automatico', 'voce e uma pessoa', 'voce e de verdade', 'e robo'],
    so_bot: [
      'No momento você está conversando com o assistente virtual do SafeConnection, enquanto conectamos alguém para te atender. Quer me contar como você está se sentindo?',
      'Boa pergunta! Sou o assistente virtual daqui, acompanhando você até a conversa continuar com um voluntário. Como você está hoje?',
    ],
    so_voluntario: [
      'Sou a voluntária que está aqui com você agora, e meu foco é te ouvir. Mas o mais importante é você: como está se sentindo?',
      'Estou aqui pra te ouvir com toda a atenção. E você, como tem estado?',
    ],
  },
  {
    nome: 'sobre_voluntario',
    peso: 50,
    espelhar: false,
    palavras: ['voce e psicologa', 'voce e psicologo', 'voce estudou', 'quantos anos voce tem', 'onde voce mora', 'voce e casada', 'voce tem filhos', 'voce tambem ja sentiu', 'voce ja passou por isso'],
    so_bot: [
      'Sou um assistente virtual e não tenho experiências pessoais, mas estou aqui para te ouvir. Quer me contar mais sobre o que você está passando?',
    ],
    so_voluntario: [
      'Sou voluntária do SafeConnection: estou aqui pra te ouvir e acolher, não para diagnosticar ou tratar. Se sentir que precisa, posso te ajudar a marcar com um psicólogo. Mas agora quero ouvir você: como está sendo isso pra você?',
      'Prefiro deixar o foco em você agora. Sou voluntária e estou aqui pra te ouvir sem julgamento. O que mais está te pesando?',
    ],
  },
  {
    nome: 'demora',
    peso: 40,
    espelhar: false,
    palavras: [
      'demora muito', 'demorando', 'vai demorar', 'ainda vai demorar', 'quanto tempo', 'ta demorando',
      'cade a atendente', 'cade o atendente', 'cade o voluntario', 'cade a voluntaria', 'cade voce', 'cade ela', 'cade alguem',
      'nao responde', 'ninguem responde', 'esta ai', 'ta ai', 'alguem ai', 'tem alguem', 'voce sumiu', 'ninguem atende',
    ],
    so_bot: [
      'Já estamos te conectando com um voluntário e não deve demorar. Enquanto isso, pode ir me contando como você está, tá?',
      'Estou aqui com você! Um voluntário está sendo chamado agora. Se quiser, pode me contar um pouco do que está acontecendo enquanto isso.',
    ],
    so_voluntario: [
      'Desculpa a demora! Estou aqui com você agora. Pode falar com calma, sem pressa.',
      'Estou aqui, sim, com toda a atenção em você. Pode continuar do jeito que preferir.',
      'Oi, estou aqui! Obrigada por esperar. Me conta: o que está pesando mais pra você agora?',
    ],
  },
  {
    nome: 'mal_estar',
    emocao: true,
    peso: 30,
    palavras: [
      'me sentindo mal', 'me sinto mal', 'estou mal', 'to mal', 'tô mal', 'nao estou bem', 'nao to bem',
      'nao me sinto bem', 'nao estou nada bem', 'nada bem', 'nao muito bem', 'mais ou menos', 'pessim',
      'horrivel', 'terrivel', 'uma droga', 'pra baixo', 'nao ando bem', 'nao estou legal', 'nao to legal',
      'nao estou muito bem', 'muito mal', 'passando mal emocional',
    ],
    respostas: [
      'Sinto muito que você não esteja bem. Estou aqui para te ouvir. O que aconteceu para você se sentir assim?',
      'Obrigado por me contar como está. Isso importa. Você sabe o que tem te deixado assim, ou é algo mais difícil de explicar?',
      'Poxa, sinto muito. Quer começar me contando desde quando você está se sentindo assim?',
    ],
    so_voluntario: [
      'Eu fico com você nisso. Às vezes só colocar pra fora já alivia um pouco. O que está pesando mais hoje?',
      'Imagino que não esteja sendo fácil. Pode me contar o que aconteceu, no seu ritmo?',
    ],
  },
  {
    nome: 'tristeza',
    emocao: true,
    peso: 20,
    palavras: ['triste', 'tristeza', 'chorando', 'choro', 'deprimid', 'depressao', 'desanimad', 'sem vontade', 'vazio', 'vazia', 'sem esperanca', 'sem animo', 'sem graca', 'nada faz sentido', 'melancol'],
    respostas: [
      'Sinto muito que você esteja se sentindo assim. Pode me contar um pouco mais sobre o que está acontecendo?',
      'Percebo que você está passando por um momento difícil. Estou aqui para te ouvir, no seu tempo.',
      'Sentir tristeza assim pode ser bem pesado. Quer falar sobre o que está te deixando assim?',
      'Às vezes a tristeza vem sem um motivo claro, e tudo bem sentir isso. Há quanto tempo você está assim?',
      'Chorar também é uma forma de aliviar. Se quiser, pode me contar o que está por trás disso.',
    ],
    so_voluntario: [
      'Eu estou aqui com você. Não precisa se explicar direito, pode falar como vier.',
      'Imagino o peso que isso deve ter. Quer me contar o que mais tem doído?',
    ],
  },
  {
    nome: 'ansiedade',
    emocao: true,
    peso: 20,
    palavras: ['ansiedade', 'ansios', 'nervos', 'panico', 'aflit', 'sufocad', 'taquicardia', 'agonia', 'inquiet', 'preocupad', 'preocupacao', 'cabeca nao para', 'pensamentos acelerados'],
    respostas: [
      'Entendo, a ansiedade pode ser bem pesada de carregar. Você quer me contar o que está deixando você assim?',
      'Respire com calma, estou aqui com você. O que está te deixando ansioso(a) agora?',
      'A ansiedade costuma vir com pensamentos acelerados. Quer tentar me contar, com calma, o que está acontecendo?',
      'Isso parece bem desconfortável de sentir. Há quanto tempo você tem se sentido assim?',
      'Uma coisa de cada vez. Qual é o pensamento que mais está te incomodando agora?',
    ],
    so_voluntario: [
      'Estou aqui, podemos ir devagar. Que situação está deixando você mais ansioso(a)?',
    ],
  },
  {
    nome: 'solidao',
    emocao: true,
    peso: 20,
    palavras: ['sozinho', 'sozinha', 'ninguem', 'isolad', 'abandonad', 'sem amigos', 'nao tenho ninguem', 'ninguem me entende', 'ninguem liga', 'ninguem se importa', 'me entendesse', 'ninguem entende', 'ninguem me ouve', 'incompreendid', 'ninguem me escuta'],
    respostas: [
      'Você não está sozinho(a) agora - estou aqui com você. Quer conversar sobre isso?',
      'Sei que a sensação de solidão pode doer bastante. Pode contar mais sobre o que está acontecendo?',
      'Sentir-se sozinho(a) é mais comum do que parece, e você não precisa carregar isso calado(a). Estou aqui pra te ouvir.',
      'Quando a gente se sente sem ninguém, tudo pesa mais. Há quanto tempo você se sente assim?',
    ],
  },
  {
    nome: 'medo',
    emocao: true,
    peso: 20,
    palavras: ['medo', 'assustad', 'com medo', 'apavorad', 'com receio', 'aterrorizad', 'insegur'],
    respostas: [
      'Sinto que isso está te assustando bastante. Estou aqui para te ouvir, pode continuar no seu ritmo.',
      'O medo pode paralisar bastante. Quer me contar o que está te deixando assim?',
      'É natural sentir medo. Do que exatamente você tem medo?',
    ],
  },
  {
    nome: 'raiva',
    emocao: true,
    peso: 20,
    palavras: ['raiva', 'irritad', 'bravo', 'brava', 'p da vida', 'com odio', 'furios', 'estressad com', 'odeio', 'revoltad'],
    respostas: [
      'Percebo que você está sentindo bastante raiva. Isso é válido. Quer me contar o que aconteceu?',
      'Sentir raiva faz parte, e não precisa reprimir isso aqui. O que te deixou assim?',
      'Parece que algo te tirou do sério. Pode desabafar, estou ouvindo.',
    ],
  },
  {
    nome: 'exaustao',
    emocao: true,
    peso: 20,
    palavras: ['cansad', 'exaust', 'nao aguento', 'sem forcas', 'esgotad', 'sem energia', 'cansaco', 'burnout', 'nao tenho mais forcas'],
    respostas: [
      'Parece que você está exausto(a) de carregar isso. Você não precisa dar conta de tudo sozinho(a).',
      'Cansaço assim, emocional, pesa tanto quanto o físico. Quer me contar o que tem te esgotado?',
      'Faz sentido estar cansado(a) depois de tanto peso. O que mais tem consumido sua energia?',
    ],
  },
  {
    nome: 'familia',
    peso: 22,
    palavras: ['minha familia', 'meus pais', 'minha mae', 'meu pai', 'meus irmaos', 'meu irmao', 'minha irma', 'briga em casa', 'brigo com', 'minha avo', 'meu avo', 'meus avos', 'em casa', 'padrasto', 'madrasta', 'pressao dos meus pais'],
    respostas: [
      'Situações de família podem ser bem complicadas de lidar. Quer me contar mais sobre o que está acontecendo?',
      'Entendo. Relações de família mexem bastante com a gente. Como isso tem te afetado?',
      'Quando o conflito é dentro de casa, parece que não tem para onde fugir. Como você tem lidado?',
      'Deve ser difícil lidar com isso justamente com quem a gente convive. O que mais te machuca nessa situação?',
    ],
  },
  {
    nome: 'relacionamento',
    peso: 22,
    palavras: ['meu namorado', 'minha namorada', 'meu ex', 'minha ex', 'terminei', 'terminou comigo', 'termino', 'traicao', 'me traiu', 'ciume', 'meu marido', 'minha esposa', 'minha mulher', 'meu casamento', 'relacionamento', 'me largou', 'me deixou'],
    respostas: [
      'Sinto muito que você esteja passando por isso num relacionamento. Quer me contar mais?',
      'Questões de relacionamento costumam doer bastante. Estou aqui para te ouvir sobre isso.',
      'Términos e conflitos assim mexem com a gente por inteiro. Como você está lidando com isso?',
      'Amar e se machucar ao mesmo tempo é muito difícil. O que mais tem doído?',
    ],
  },
  {
    nome: 'amizade',
    peso: 22,
    palavras: ['meus amigos', 'minha amiga', 'meu amigo', 'melhor amig', 'briguei com amig', 'amizade', 'me excluiram', 'me deixaram de lado', 'fofoca'],
    respostas: [
      'Conflitos com amigos machucam muito, porque são pessoas importantes pra gente. Quer me contar o que aconteceu?',
      'Entendo. Quando uma amizade balança, isso mexe com a gente. Como você está se sentindo?',
    ],
  },
  {
    nome: 'escola_trabalho',
    peso: 22,
    palavras: ['minha escola', 'meu trabalho', 'meu chefe', 'meus estudos', 'provas', 'prova', 'faculdade', 'fui demitid', 'bullying', 'colegas', 'professor', 'tcc', 'vestibular', 'enem', 'estagio', 'no trabalho', 'na escola', 'na faculdade', 'reprovei', 'reprovad'],
    respostas: [
      'Situações de escola ou trabalho podem gerar bastante peso emocional. Quer me contar mais sobre o que está acontecendo?',
      'Entendo, isso pode ser bem desgastante no dia a dia. Como você tem lidado com isso?',
      'A cobrança nessa fase da vida pesa muito. O que tem sido mais difícil pra você?',
    ],
  },
  {
    nome: 'autoestima',
    emocao: true,
    peso: 24,
    palavras: ['nao me sinto bem comigo', 'nao gosto de mim', 'inutil', 'fracass', 'nao sirvo pra nada', 'nao sou capaz', 'nao sou bom o suficiente', 'nao sou boa o suficiente', 'me odeio', 'sou um lixo', 'nao valho nada', 'sou burro', 'sou burra', 'sou horrivel', 'nao presto', 'sou uma decepcao', 'sou um fracasso', 'uma decepcao'],
    respostas: [
      'Sinto muito que você esteja se sentindo assim sobre si mesmo(a). Isso que você sente é válido, mas não define quem você é.',
      'Esses pensamentos costumam doer muito. Quer me contar de onde eles vêm, ou desde quando você pensa assim de você?',
      'Você é muito mais do que esses pensamentos dizem. O que aconteceu para você se ver dessa forma?',
    ],
  },
  {
    nome: 'bullying',
    peso: 28,
    palavras: ['zoa de mim', 'zoam de mim', 'zoando', 'me zoam', 'tiram sarro', 'me humilham', 'me humilha', 'me xingam', 'apelido', 'me excluem', 'riem de mim', 'me perseguem', 'cyberbullying'],
    respostas: [
      'Sinto muito que você esteja passando por isso. Ninguém merece ser tratado(a) assim, e a culpa não é sua. Quer me contar como isso tem acontecido?',
      'Ser humilhado(a) machuca de verdade, principalmente todos os dias. Você tem conseguido contar para alguém de confiança sobre isso?',
    ],
  },
  {
    nome: 'imagem_corporal',
    peso: 22,
    palavras: ['meu corpo', 'estou gord', 'estou magr', 'me acho feio', 'me acho feia', 'nao gosto do meu corpo', 'minha aparencia', 'meu peso'],
    respostas: [
      'Sentir desconforto com a própria imagem é mais comum do que parece, e pode doer bastante. Quer me contar como isso tem sido pra você?',
    ],
  },
  {
    nome: 'alimentacao',
    peso: 26,
    palavras: ['nao consigo comer', 'nao como', 'compulsao', 'vomito', 'comendo demais', 'transtorno alimentar', 'culpa depois de comer'],
    respostas: [
      'Obrigado por confiar isso a mim. Uma relação difícil com a comida merece cuidado e apoio profissional. Você não precisa lidar com isso sozinho(a). Quer me contar como isso tem sido pra você? Se preferir, dá para marcar com um profissional na aba "Agendar".',
    ],
  },
  {
    nome: 'sono',
    peso: 24,
    palavras: ['nao consigo dormir', 'insonia', 'durmo mal', 'pesadelo', 'acordo cansad', 'durmo demais', 'sem dormir'],
    respostas: [
      'Problemas de sono costumam estar bem ligados ao que a gente sente emocionalmente. Quer me contar o que tem passado pela sua cabeça à noite?',
      'Noites assim desgastam muito. O que costuma vir à sua mente quando você deita?',
    ],
  },
  {
    nome: 'luto',
    peso: 24,
    palavras: ['perdi meu avo', 'perdi minha avo', 'perdi meu pai', 'perdi minha mae', 'perdi meu irmao', 'perdi minha irma', 'perdi meu filho', 'perdi minha filha', 'perdi meu amigo', 'perdi minha amiga', 'perdi meu marido', 'perdi minha esposa', 'perdi alguem', 'perdi uma pessoa', 'perdi meu cachorro', 'perdi meu gato', 'morreu', 'morreram', 'falecim', 'luto', 'saudade dele', 'saudade dela', 'faleceu', 'velorio', 'enterro', 'saudade'],
    respostas: [
      'Sinto muito pela sua perda. O luto é um processo difícil, e você não precisa passar por ele sozinho(a).',
      'Perdas doem profundamente. Quer me contar mais sobre quem você perdeu, e o que está sentindo?',
      'A saudade pode ser enorme. Se quiser, me conte um pouco sobre essa pessoa (ou situação).',
    ],
  },
  {
    nome: 'estresse',
    emocao: true,
    peso: 20,
    palavras: ['estressad', 'sobrecarregad', 'muita coisa pra fazer', 'nao dou conta', 'sobrecarga', 'muita pressao', 'pressao demais', 'sem tempo pra nada'],
    respostas: [
      'Parece que você está com muita coisa na cabeça. Quer me contar o que tem te deixado tão sobrecarregado(a)?',
      'Quando tudo acumula, é normal sentir que não dá conta. O que é mais urgente pra você agora?',
    ],
  },
  {
    nome: 'financeiro',
    peso: 24,
    palavras: ['dividas', 'divida', 'sem dinheiro', 'desempregad', 'contas atrasadas', 'situacao financeira', 'nao tenho dinheiro', 'falta de dinheiro', 'nao consigo pagar', 'perdi meu emprego', 'perdi o emprego', 'perder meu emprego', 'perder o emprego'],
    respostas: [
      'Situações financeiras difíceis costumam pesar bastante na cabeça e no emocional. Quer me contar mais sobre o que está acontecendo?',
      'Preocupação com dinheiro tira o sono de muita gente. O que mais tem te preocupado nessa situação?',
    ],
  },
  {
    nome: 'saude',
    peso: 24,
    palavras: ['estou doente', 'diagnostic', 'meu exame', 'minha saude', 'com dor', 'no hospital', 'cirurgia', 'doenca', 'tratamento'],
    respostas: [
      'Sinto muito que você esteja lidando com isso. Questões de saúde mexem bastante com a gente. Quer contar mais?',
      'Cuidar da saúde e do emocional ao mesmo tempo cansa. Como você tem se sentido em relação a isso?',
    ],
  },
  {
    nome: 'futuro',
    peso: 26,
    palavras: ['nao sei o que fazer da vida', 'medo do futuro', 'incerteza', 'nao sei meu caminho', 'perdido na vida', 'perdida na vida', 'sem rumo', 'sem futuro', 'futuro'],
    respostas: [
      'Sentir incerteza sobre o futuro é mais comum do que parece, e pode pesar bastante. Quer me contar o que está passando pela sua cabeça?',
      'Não saber o caminho assusta, mas não precisa resolver tudo agora. O que mais te preocupa quando pensa no futuro?',
    ],
  },
  {
    nome: 'perfeccionismo',
    peso: 22,
    palavras: ['tenho que ser perfeito', 'tenho que ser perfeita', 'nao posso errar', 'cobranca demais', 'sou muito exigente comigo', 'me cobro', 'perfeccion'],
    respostas: [
      'Essa cobrança constante pode ser bem cansativa de carregar. Quer me contar mais sobre isso?',
      'Errar faz parte de ser humano, mas quando a cobrança é grande, parece imperdoável. De onde vem essa pressão?',
    ],
  },
  {
    nome: 'social',
    peso: 22,
    palavras: ['ansiedade social', 'medo de julgamento', 'vergonha de falar', 'nao consigo fazer amigos', 'timidez', 'timid', 'vergonha', 'medo de falar em publico'],
    respostas: [
      'Situações sociais podem ser bem desafiadoras para muita gente. Quer me contar o que costuma acontecer nesses momentos?',
    ],
  },
  {
    nome: 'culpa',
    emocao: true,
    peso: 24,
    palavras: ['minha culpa', 'me sinto culpad', 'culpa de tudo', 'sou um peso', 'sou um fardo', 'decepcionei', 'culpado', 'culpada', 'arrependid'],
    respostas: [
      'Carregar culpa assim pesa muito. Nem tudo o que acontece depende só de você. Quer me contar o que está te fazendo sentir isso?',
      'Sinto que isso está pesando bastante em você. Estou aqui para te ouvir, sem julgamentos.',
    ],
  },
  {
    nome: 'decepcao',
    peso: 22,
    palavras: ['decepcion', 'me trairam', 'confiei', 'fui enganad', 'me magoou', 'magoad', 'traido', 'traida', 'quebrou minha confianca'],
    respostas: [
      'Sinto muito que você tenha passado por isso. Ser magoado(a) por alguém em quem confiamos machuca de verdade. Quer me contar o que aconteceu?',
    ],
  },
  {
    nome: 'vicios',
    peso: 26,
    palavras: ['bebendo demais', 'uso drogas', 'estou usando', 'vicio', 'nao consigo parar de beber', 'cigarro demais', 'dependencia', 'apostas', 'jogo demais'],
    respostas: [
      'Obrigado por confiar isso a mim. Lidar com isso não é fácil, e buscar apoio já é um passo importante. Quer me contar como isso tem afetado sua vida?',
    ],
  },
  {
    nome: 'identidade',
    peso: 26,
    palavras: ['sou gay', 'sou lesbica', 'sou bissexual', 'sou trans', 'nao me aceito', 'preconceito', 'homofob', 'transfob', 'me assumir', 'sair do armario'],
    respostas: [
      'Você merece respeito e acolhimento exatamente como é. Aqui é um espaço seguro para você falar. Quer me contar como isso tem sido pra você?',
      'Obrigado por confiar isso a mim. Enfrentar preconceito ou insegurança sobre quem somos é muito pesado, e você não está sozinho(a). Quer desabafar sobre isso?',
    ],
  },
  {
    nome: 'fe',
    peso: 22,
    palavras: ['deus', 'oracao', 'rezar', 'igreja', 'minha fe', 'perdi a fe', 'espiritual'],
    respostas: [
      'A fé pode ser um apoio importante para muita gente. Como ela tem te ajudado, ou como você tem se sentido em relação a ela?',
    ],
  },
  {
    nome: 'relato_vago',
    peso: 22,
    espelhar: false,
    palavras: ['aconteceram coisas', 'aconteceram algumas coisas', 'aconteceu algo', 'aconteceu uma coisa', 'muita coisa aconteceu', 'coisas aconteceram', 'passei por umas coisas', 'aconteceu umas coisas'],
    respostas: [
      'Quer me contar o que aconteceu? Pode ser aos poucos, do jeito que for mais fácil pra você.',
      'Parece que teve muita coisa acontecendo. Por onde você gostaria de começar?',
    ],
  },
  {
    nome: 'pedido_ajuda',
    peso: 22,
    espelhar: false,
    palavras: ['preciso de ajuda', 'me ajuda', 'me ajude', 'preciso conversar', 'preciso desabafar', 'quero desabafar', 'preciso de alguem', 'preciso de apoio', 'quero ajuda'],
    respostas: [
      'Estou aqui pra te ajudar, e você fez bem em procurar. Pode começar do jeito que preferir: o que está acontecendo?',
      'Que bom que você buscou apoio. Pode desabafar à vontade, sem pressa e sem julgamentos.',
    ],
  },
  {
    nome: 'o_que_fazer',
    peso: 26,
    espelhar: false,
    palavras: ['o que eu faco', 'o que fazer', 'como eu faco', 'me da um conselho', 'me de um conselho', 'o que voce acha', 'qual sua opiniao', 'me ajuda a decidir', 'nao sei o que fazer', 'qual o melhor caminho'],
    respostas: [
      'Não existe uma resposta pronta, mas podemos pensar juntos. O que você sente que é mais importante para você nessa situação?',
      'Talvez o primeiro passo seja entender o que você quer de verdade. Se pudesse escolher, como gostaria que isso terminasse?',
      'Decidir é difícil quando estamos sobrecarregados. Vamos por partes: o que está mais pesando agora?',
    ],
  },
  {
    nome: 'porque',
    peso: 24,
    palavras: ['por que eu', 'porque eu', 'por que comigo', 'por que isso acontece', 'por que tudo da errado', 'sera que vai passar', 'sera que eu'],
    respostas: [
      'Essa é uma pergunta difícil, e nem sempre existe uma resposta clara. O que você acha que pode estar por trás disso?',
      'É natural buscar um porquê quando algo dói. Quer pensar comigo sobre isso?',
    ],
  },
  {
    nome: 'nao_sei_explicar',
    peso: 26,
    espelhar: false,
    palavras: ['nao sei explicar', 'nao sei como falar', 'dificil falar', 'nao sei por onde comecar', 'nao consigo explicar', 'nao sei dizer', 'nao tenho palavras'],
    respostas: [
      'Tudo bem, não precisa ter as palavras certas. Pode começar por qualquer ponto, do jeito que vier.',
      'Sem pressa. Se ajudar, me conta só uma coisa que você está sentindo agora, mesmo que pareça pequena.',
    ],
  },
  {
    nome: 'nao_quer_falar',
    peso: 26,
    espelhar: false,
    palavras: ['nao quero falar', 'nao quero conversar', 'deixa pra la', 'esquece', 'nao importa', 'deixa quieto', 'melhor nao falar'],
    respostas: [
      'Tudo bem, sem pressão. Estou aqui quando você quiser, no seu tempo. Podemos também só conversar sobre outra coisa.',
    ],
  },
  {
    nome: 'esta_bem',
    peso: 12,
    palavras: ['estou bem', 'to bem', 'tudo bem comigo', 'estou otimo', 'estou otima', 'estou feliz', 'to feliz', 'estou tranquil', 'to tranquil', 'estou ok'],
    respostas: [
      'Que bom ouvir isso! Fico feliz que você esteja bem. Tem algo em que eu possa te ajudar hoje?',
      'Que ótimo! Se quiser, podemos conversar sobre o que trouxe você aqui mesmo assim.',
    ],
  },
  {
    nome: 'conquista',
    peso: 22,
    palavras: ['consegui', 'passei na prova', 'fui aprovad', 'conquistei', 'deu certo', 'fui promovid', 'arrumei emprego', 'consegui o emprego'],
    respostas: [
      'Que notícia boa! Parabéns pela conquista. Como você está se sentindo com isso?',
    ],
  },
  {
    nome: 'esperanca',
    peso: 22,
    palavras: ['melhorando', 'me sinto melhor', 'estou mais calm', 'to melhor', 'ajudou muito', 'melhorei', 'estou melhor'],
    respostas: [
      'Que bom saber disso! Cada pequeno passo conta. Quer continuar conversando ou tem mais alguma coisa que queira compartilhar?',
    ],
  },
  {
    nome: 'como_funciona',
    peso: 26,
    espelhar: false,
    palavras: ['como funciona', 'o que e esse site', 'o que e o safeconnection', 'pra que serve isso', 'quem sao voces', 'o que voces fazem'],
    respostas: [
      'O SafeConnection é um espaço de apoio emocional gratuito e anônimo, inspirado no CVV. Você pode conversar por aqui, ligar, ou agendar com um psicólogo ou psiquiatra. Como posso te ajudar agora?',
    ],
  },
  {
    nome: 'confidencialidade',
    peso: 26,
    espelhar: false,
    palavras: ['isso e sigiloso', 'e confidencial', 'alguem vai saber', 'meus pais vao ver', 'vao contar pra alguem', 'e anonimo mesmo', 'e seguro falar', 'guardam segredo'],
    respostas: [
      'Sim, essa conversa é sigilosa. Não compartilhamos o que você fala aqui com mais ninguém, a não ser em situações de risco grave, onde priorizamos sua segurança. Pode ficar tranquilo(a) para falar.',
    ],
  },
  {
    nome: 'custo',
    peso: 26,
    espelhar: false,
    palavras: ['e pago', 'quanto custa', 'tem custo', 'e gratuito', 'preciso pagar', 'e de graca', 'precisa pagar'],
    respostas: [
      'O chat e a ligação de apoio emocional do SafeConnection são gratuitos. Já as consultas com psicólogos e psiquiatras seguem a agenda de cada profissional.',
    ],
  },
  {
    nome: 'funcionamento',
    peso: 26,
    espelhar: false,
    palavras: ['funciona 24', 'vinte e quatro horas', 'que horas funciona', 'tem alguem agora', 'esta aberto', 'horario de atendimento', 'atende de madrugada'],
    respostas: [
      'Nosso apoio funciona 24 horas por dia, todos os dias. Você não precisa esperar um horário específico para conversar.',
    ],
  },
  {
    nome: 'consulta_profissional',
    peso: 26,
    espelhar: false,
    palavras: ['marcar consulta', 'agendar consulta', 'quero um psicologo', 'quero um psiquiatra', 'preciso de um psicologo', 'terapia', 'quero fazer terapia', 'consulta com', 'marcar uma consulta', 'agendar uma consulta', 'marcar com um psicologo', 'marcar com psicologo', 'marcar com um psiquiatra', 'fazer uma consulta', 'como agendo'],
    respostas: [
      'Você pode agendar uma consulta com nossos psicólogos e psiquiatras pela aba "Agendar", no menu de cima. Se quiser, também continuo conversando com você por enquanto.',
    ],
  },
  {
    nome: 'medicacao',
    peso: 26,
    espelhar: false,
    palavras: ['remedio', 'medicacao', 'receita', 'antidepressivo', 'ansiolitico', 'tomar remedio', 'parei de tomar'],
    respostas: [
      'Questões sobre medicação precisam ser avaliadas por um médico psiquiatra, e nunca é seguro parar ou mudar por conta própria. Você pode agendar uma consulta pela aba "Agendar". Enquanto isso, me conte como você está se sentindo.',
    ],
  },
  {
    nome: 'nome_bot',
    peso: 26,
    espelhar: false,
    palavras: ['qual seu nome', 'qual o seu nome', 'como voce se chama', 'quem e voce', 'seu nome'],
    so_bot: [
      'Eu sou o assistente virtual do SafeConnection. Em instantes um voluntário pode continuar essa conversa com você. Como você está se sentindo?',
    ],
    so_voluntario: [
      `Eu sou a ${NOME_VOLUNTARIO_SIMULADO}, voluntária do SafeConnection. Estou aqui pra te ouvir. Como você está?`,
    ],
  },
  {
    nome: 'como_esta_voce',
    peso: 18,
    espelhar: false,
    palavras: ['e voce', 'como voce esta', 'tudo bem com voce', 'como vai voce', 'e ai como voce'],
    respostas: [
      'Obrigado por perguntar! Estou bem e aqui por você. Mas me conta: como você está se sentindo hoje?',
    ],
  },
  {
    nome: 'elogio',
    peso: 22,
    espelhar: false,
    palavras: ['voce e legal', 'gostei de falar', 'voce me entende', 'voce e gentil', 'me sinto ouvid', 'obrigado por me ouvir', 'obrigada por me ouvir'],
    respostas: [
      'Fico muito feliz de você se sentir ouvido(a). Você merece ser escutado(a). Quer continuar?',
    ],
  },
  {
    nome: 'xingamento',
    peso: 24,
    espelhar: false,
    palavras: ['idiota', 'burro', 'inutil voce', 'odeio voce', 'voce nao ajuda', 'voce nao serve', 'voce nao entende nada', 'que droga de'],
    respostas: [
      'Percebo que você está frustrado(a), e tudo bem. Se eu não estou ajudando do jeito que você precisa, me diga o que seria mais útil agora.',
    ],
  },
  {
    nome: 'risada',
    peso: 10,
    max_palavras: 4,
    espelhar: false,
    palavras: ['kkk', 'kkkk', 'kkkkk', 'kkkkkk', 'haha', 'hahaha', 'rsrs', 'rsrsrs', 'hehe', 'kk'],
    respostas: [
      'Que bom ver um pouco de leveza por aqui! Quer me contar o que está passando pela sua cabeça?',
      'Um sorriso faz bem! Se quiser conversar sobre como você está de verdade, estou aqui.',
    ],
  },
  {
    nome: 'confirmacao',
    peso: 5,
    max_palavras: 4,
    espelhar: false,
    palavras: ['sim', 'claro', 'com certeza', 'isso mesmo', 'exatamente', 'aham', 'uhum', 'pode ser', 'quero'],
    respostas: [
      'Entendi. Pode continuar contando, estou acompanhando.',
      'Certo. Quer me contar mais sobre isso?',
      'Ok. E o que você sente sobre isso?',
    ],
  },
  {
    nome: 'negacao',
    peso: 5,
    max_palavras: 5,
    espelhar: false,
    palavras: ['nao sei', 'nao tenho certeza', 'talvez', 'nao faco ideia', 'nao', 'nada', 'nao quero'],
    respostas: [
      'Tudo bem não ter certeza agora. Podemos ir conversando aos poucos.',
      'Sem problema. Se quiser, me conta só o que está sentindo neste momento.',
    ],
  },
  {
    nome: 'saudacao',
    peso: 5,
    max_palavras: 3,
    espelhar: false,
    palavras: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'eae', 'e ai', 'opa', 'alo', 'oii', 'oie'],
    respostas: [
      'Olá! Que bom que você está aqui. Como você está se sentindo hoje, e o que você precisa agora?',
      'Oi! Estou aqui pra te ouvir. Como você está?',
    ],
  },
  {
    nome: 'agradecimento',
    peso: 8,
    max_palavras: 6,
    espelhar: false,
    palavras: ['obrigad', 'valeu', 'gratid', 'agradec', 'brigadao'],
    respostas: [
      'Fico feliz em poder ajudar. Estou aqui com você.',
      'Por nada. Estou aqui sempre que precisar.',
    ],
  },
  {
    nome: 'despedida',
    peso: 8,
    max_palavras: 6,
    espelhar: false,
    palavras: ['tchau', 'ate logo', 'ate mais', 'preciso ir', 'vou desligar', 'tenho que ir', 'fui'],
    respostas: [
      'Tudo bem. Cuide-se, e lembre-se de que estamos aqui 24 horas sempre que precisar.',
    ],
  },
];

// ---------- respostas quando nenhuma categoria combina ----------

const GENERICAS_COMUNS = [
  'Entendo. Você não está sozinho(a) nisso.',
  'Estou te ouvindo. Se quiser, pode compartilhar mais sobre o que está acontecendo.',
  'Pode continuar, estou acompanhando o que você está me contando.',
  'Obrigado por compartilhar isso comigo. Quer me contar mais?',
  'Percebo que isso pesa bastante pra você. Estou aqui para te ouvir com calma.',
  'Continue à vontade, no seu tempo. Estou aqui.',
  'Entendo o que você está dizendo. Como isso tem te afetado no dia a dia?',
  'Faz sentido você se sentir assim. Quer me contar um pouco mais?',
  'Isso deve estar sendo bem difícil. Há quanto tempo você vem se sentindo assim?',
];

const GENERICAS_BOT = [
  'Isso parece difícil de carregar sozinho(a). Se for uma emergência, o botão de ajuda urgente do menu está sempre disponível.',
];

const GENERICAS_VOLUNTARIO = [
  'Estou aqui com você, prestando atenção em cada palavra. Pode continuar.',
  'Obrigada por confiar em mim pra falar sobre isso. O que mais você gostaria de dividir?',
  'Eu te escuto. O que você mais gostaria de conseguir resolver agora?',
];

const PERGUNTAS_SEGUIMENTO = [
  'Como isso tem sido pra você?',
  'O que mais pesou pra você nisso?',
  'Quer me contar mais sobre o que aconteceu?',
  'E como você se sentiu com isso?',
  'O que você gostaria que fosse diferente?',
  'E como você tem lidado com isso?',
];

// ---------- espelhamento: repete o que a pessoa disse ----------

const MAPA_PALAVRAS = {
  eu: 'você', estou: 'está', to: 'está', 'tô': 'está', sou: 'é', tenho: 'tem', sinto: 'sente',
  consigo: 'consegue', posso: 'pode', vou: 'vai', quero: 'quer', preciso: 'precisa', acho: 'acha',
  perdi: 'perdeu', briguei: 'brigou', fui: 'foi', fiz: 'fez', tive: 'teve', ando: 'anda',
  meu: 'seu', minha: 'sua', meus: 'seus', minhas: 'suas', comigo: 'com você', mim: 'você',
  sofro: 'sofre', vivo: 'vive', penso: 'pensa', choro: 'chora', sei: 'sabe', brigo: 'briga', durmo: 'dorme', 'faço': 'faz', gosto: 'gosta', amo: 'ama', odeio: 'odeia', sofri: 'sofreu', cansei: 'cansou', chorei: 'chorou', passei: 'passou', descobri: 'descobriu', percebi: 'percebeu', senti: 'sentiu', tentei: 'tentou', comecei: 'começou', acordei: 'acordou', dormi: 'dormiu', 'não': 'não', 'nao': 'não', 'nunca': 'nunca',
  'ja': 'já', 'ate': 'até', 'mae': 'mãe', 'voce': 'você',
};

const INICIOS_PRIMEIRA_PESSOA = new Set([
  'eu', 'estou', 'to', 'tô', 'sou', 'tenho', 'sinto', 'consigo', 'posso', 'vou', 'quero', 'preciso',
  'acho', 'perdi', 'briguei', 'fui', 'fiz', 'tive', 'ando', 'sofro', 'me', 'nao', 'não', 'meu',
  'minha', 'meus', 'minhas', 'queria', 'estava', 'sei', 'brigo', 'durmo', 'faço', 'gosto', 'amo', 'odeio',
  'sofri', 'cansei', 'chorei', 'passei', 'descobri', 'percebi', 'senti', 'tentei', 'comecei', 'acordei', 'dormi',
]);

const PALAVRAS_DE_LIGACAO = new Set([
  'eu', 'nao', 'não', 'me', 'ja', 'já', 'nunca', 'tambem', 'também', 'ainda', 'so', 'só', 'muito', 'sempre', 'acabei', 'to', 'tô',
]);

// formas que são iguais na 1ª e na 3ª pessoa (eu queria / ele queria)
const FORMAS_IGUAIS = new Set([
  'queria', 'estava', 'tinha', 'podia', 'achava', 'sentia', 'pensava', 'precisava', 'gostaria', 'deveria', 'poderia',
]);

const VERBOS_SUJEITO_IMPLICITO = new Set([
  'estou', 'to', 'tô', 'sou', 'tenho', 'sinto', 'consigo', 'posso', 'vou', 'quero', 'preciso', 'acho',
  'perdi', 'briguei', 'fui', 'fiz', 'tive', 'ando', 'sofro', 'queria', 'estava', 'me', 'nao', 'não',
  'sei', 'brigo', 'durmo', 'faço', 'gosto', 'amo', 'odeio', 'sofri', 'cansei', 'chorei', 'passei', 'descobri',
  'percebi', 'senti', 'tentei', 'comecei', 'acordei', 'dormi', 'tinha', 'podia', 'achava', 'sentia', 'pensava',
  'precisava', 'gostaria', 'deveria', 'poderia',
]);

function espelhar(mensagemOriginal) {
  const texto = mensagemOriginal.toLowerCase().trim();
  if (texto.includes('?')) return null;

  // pega a primeira oração (até pontuação)
  const oracoes = texto.split(/[.!;,]+/).map((o) => o.trim()).filter(Boolean);
  for (const oracao of oracoes) {
    const palavras = oracao.split(/\s+/);
    const inicio = palavras.findIndex((p) => INICIOS_PRIMEIRA_PESSOA.has(p));
    if (inicio === -1) continue;

    let trecho = palavras.slice(inicio, inicio + 12);
    if (trecho.length < 3) continue;

    // só espelha se o primeiro verbo/pronome importante for conhecido (evita "você não presto")
    const primeiroSignificativo = trecho.find((p) => !PALAVRAS_DE_LIGACAO.has(p));
    if (!primeiroSignificativo || !(primeiroSignificativo in MAPA_PALAVRAS || FORMAS_IGUAIS.has(primeiroSignificativo))) continue;

    // "me" reflexivo (me sinto / me sentindo) vira "se"; qualquer outro "me" cancela o espelhamento
    const resultado = [];
    let ok = true;
    for (let i = 0; i < trecho.length; i += 1) {
      const p = trecho[i];
      const proxima = trecho[i + 1] || '';
      if (p === 'me') {
        if (/^(sinto|sentindo|sentir|sentia|acho|chamo|cansei|canso)/.test(proxima)) {
          resultado.push('se');
        } else {
          ok = false;
          break;
        }
      } else if (p === 'nao' || p === 'não') {
        resultado.push('não');
      } else {
        resultado.push(MAPA_PALAVRAS[p] || p);
      }
    }
    if (!ok) continue;

    let frase = resultado.join(' ');
    // 'me sinto mal' -> 'se sente mal' precisa do sujeito
    const primeira = trecho[0];
    if (VERBOS_SUJEITO_IMPLICITO.has(primeira)) {
      frase = `você ${frase}`;
    }
    return frase;
  }
  return null;
}

// f = frase completa ("você está mal" / "seu namorado terminou com você")
// v = mesma frase sem o "você" inicial ("está mal"), quando existir
const ABERTURAS_ESPELHO = [
  (f, v) => `Você disse que ${v || f}.`,
  (f) => `Entendo que ${f}.`,
  (f, v) => `Você me contou que ${v || f}.`,
  (f) => `Pelo que entendi, ${f}.`,
];

function abrirComEspelho(indice, frase) {
  const semVoce = frase.startsWith('você ') ? frase.slice(5) : null;
  return ABERTURAS_ESPELHO[Math.floor(indice / 2) % ABERTURAS_ESPELHO.length](frase, semVoce);
}

// ---------- escolha da resposta ----------

function pontuar(categoria, textoNormalizado, totalPalavras) {
  if (categoria.max_palavras && totalPalavras > categoria.max_palavras) return 0;
  let pontos = 0;
  for (const palavra of categoria.palavras) {
    if (contemPalavra(textoNormalizado, palavra)) pontos += palavra.length;
  }
  if (pontos === 0) return 0;
  return pontos + (categoria.peso || 0) + (categoria.emocao ? 10 : 0);
}

function candidatasDa(categoria, voz) {
  const base = categoria.respostas || [];
  const extra = voz === 'voluntario' ? (categoria.so_voluntario || []) : (categoria.so_bot || []);
  return [...base, ...extra];
}

function escolherSemRepetir(lista, indice, recentes) {
  const inedidas = lista.filter((c) => !recentes.some((r) => r.includes(c)));
  const base = inedidas.length > 0 ? inedidas : lista;
  return base[indice % base.length];
}

/**
 * @param {string} mensagem  texto da pessoa (original)
 * @param {object} opcoes    { voz: 'bot'|'voluntario', indice: número, recentes: [textos] }
 * @returns {{ texto: string, risco: boolean, categoria: string }}
 */
function escolherResposta(mensagem, opcoes = {}) {
  const voz = opcoes.voz === 'voluntario' ? 'voluntario' : 'bot';
  const indice = opcoes.indice || 0;
  const recentes = opcoes.recentes || [];

  const normal = normalizar(mensagem);
  const totalPalavras = contarPalavras(normal);

  let melhor = null;
  let melhorPontos = 0;
  for (const categoria of CATEGORIAS) {
    const pontos = pontuar(categoria, normal, totalPalavras);
    if (pontos > melhorPontos) {
      melhor = categoria;
      melhorPontos = pontos;
    }
  }

  const espelho = espelhar(mensagem);

  if (melhor) {
    const lista = candidatasDa(melhor, voz);
    const resposta = escolherSemRepetir(lista, indice, recentes);
    const usarEspelho = espelho && melhor.espelhar !== false && !melhor.risco && indice % 2 === 1;
    const abertura = usarEspelho ? `${abrirComEspelho(indice, espelho)} ` : '';
    return { texto: `${abertura}${resposta}`, risco: Boolean(melhor.risco), categoria: melhor.nome };
  }

  // Nenhuma categoria: espelha o que a pessoa disse e faz uma pergunta de seguimento
  if (espelho) {
    const abertura = abrirComEspelho(indice, espelho);
    const pergunta = escolherSemRepetir(PERGUNTAS_SEGUIMENTO, indice, recentes);
    return { texto: `${abertura} ${pergunta}`, risco: false, categoria: 'espelho' };
  }

  const lista = [...GENERICAS_COMUNS, ...(voz === 'voluntario' ? GENERICAS_VOLUNTARIO : GENERICAS_BOT)];
  return { texto: escolherSemRepetir(lista, indice, recentes), risco: false, categoria: 'generica' };
}

// ---------- biblioteca ampliada (arquivos respostas_extra_*.js) ----------
// Cada arquivo traz categorias novas ("novas") e acréscimos às categorias que já existem ("ampliar").
// Para criar mais arquivos, basta copiar o formato e acrescentar o nome na lista abaixo.
const ARQUIVOS_EXTRA = ['./respostas_extra_a', './respostas_extra_b'];

(function carregarBibliotecaAmpliada() {
  const extras = ARQUIVOS_EXTRA.map((caminho) => ({ caminho, dados: require(caminho) }));

  // 1ª passada: categorias novas (para o "ampliar" poder mexer nelas também)
  for (const { caminho, dados } of extras) {
    for (const nova of dados.novas || []) {
      if (CATEGORIAS.some((c) => c.nome === nova.nome)) {
        console.warn(`[respostas] categoria repetida ignorada: "${nova.nome}" (${caminho})`);
        continue;
      }
      CATEGORIAS.push(nova);
    }
  }

  // 2ª passada: acréscimos às categorias existentes
  for (const { caminho, dados } of extras) {
    for (const [nome, extra] of Object.entries(dados.ampliar || {})) {
      const categoria = CATEGORIAS.find((c) => c.nome === nome);
      if (!categoria) {
        console.warn(`[respostas] categoria "${nome}" não existe, acréscimo ignorado (${caminho})`);
        continue;
      }
      if (typeof extra.peso === 'number') categoria.peso = extra.peso;
      if (extra.remover_palavras) {
        categoria.palavras = categoria.palavras.filter((p) => !extra.remover_palavras.includes(p));
      }
      categoria.palavras = Array.from(new Set([...categoria.palavras, ...(extra.palavras || [])]));
      for (const campo of ['respostas', 'so_bot', 'so_voluntario']) {
        if (extra[campo]) categoria[campo] = Array.from(new Set([...(categoria[campo] || []), ...extra[campo]]));
      }
    }

    GENERICAS_COMUNS.push(...(dados.genericasComuns || []));
    GENERICAS_VOLUNTARIO.push(...(dados.genericasVoluntario || []));
    GENERICAS_BOT.push(...(dados.genericasBot || []));
    PERGUNTAS_SEGUIMENTO.push(...(dados.perguntasSeguimento || []));
  }
})();

module.exports = {
  NOME_VOLUNTARIO_SIMULADO,
  PRIMEIRA_MENSAGEM,
  mensagemConexao,
  normalizar,
  querFalarComVoluntario,
  escolherResposta,
  CATEGORIAS,
};
