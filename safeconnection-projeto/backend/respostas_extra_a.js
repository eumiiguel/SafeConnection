// =============================================================
// Biblioteca ampliada A: emergências, riscos, técnicas de manejo
// e saúde mental específica (ansiedade, pânico, depressão, trauma...).
//
// REGRAS PARA EDITAR:
//  - palavras-chave: minúsculas e SEM acento (o texto da pessoa é normalizado)
//  - respostas: COM acento, sem apóstrofo (use aspas duplas se precisar citar)
//  - respostas / so_bot / so_voluntario: ver respostas.js
//  - este arquivo é carregado automaticamente pelo respostas.js
// =============================================================

const novas = [
  // ------------------------------------------------------------
  // EMERGÊNCIAS E RISCO
  // ------------------------------------------------------------
  {
    nome: 'emergencia_medica',
    risco: true,
    espelhar: false,
    peso: 1200,
    palavras: [
      'tomei remedios demais', 'tomei remedio demais', 'tomei todos os remedios', 'tomei todos os comprimidos',
      'tomei muitos comprimidos', 'tomei muito remedio', 'tomei um monte de remedio', 'tomei uma cartela',
      'engoli comprimidos', 'engoli remedios', 'overdose', 'tomei veneno', 'bebi veneno',
      'estou sangrando muito', 'cortei fundo', 'cortei muito fundo', 'estou passando muito mal agora',
    ],
    respostas: [
      'Isso é uma emergência e sua segurança vem antes de qualquer conversa. Ligue agora para o 192 (SAMU) ou peça para alguém próximo te levar ao pronto-socorro mais perto. Não fique sozinho(a): avise alguém que esteja por perto neste momento. Eu continuo aqui, mas o atendimento médico não pode esperar.',
      'Pelo que você contou, é importante buscar atendimento médico agora. Ligue 192 (SAMU) ou vá ao pronto-socorro mais próximo e chame alguém de confiança para ficar com você. Se puder, leve a embalagem do que tomou. Depois que você estiver em segurança, estou aqui para conversar.',
      'Por favor, não espere passar: ligue 192 (SAMU) agora ou procure o pronto-socorro mais perto e avise alguém que esteja na sua casa ou por perto. Cuidar do seu corpo agora é o mais importante. Eu fico aqui com você enquanto isso.',
    ],
  },
  {
    nome: 'risco_terceiro',
    risco: true,
    espelhar: false,
    peso: 1100,
    palavras: [
      'meu amigo quer se matar', 'minha amiga quer se matar', 'meu irmao quer se matar', 'minha irma quer se matar',
      'meu filho quer se matar', 'minha filha quer se matar', 'meu namorado quer se matar', 'minha namorada quer se matar',
      'ele quer se matar', 'ela quer se matar', 'alguem quer se matar', 'amigo falou em suicidio', 'amiga falou em suicidio',
      'amigo falou em se matar', 'amiga falou em se matar', 'falou em se matar', 'falou em suicidio', 'ameacou se matar',
      'ameacou se suicidar', 'meu amigo esta pensando em suicidio', 'minha amiga esta pensando em suicidio',
      'conheco alguem que quer morrer', 'alguem querendo morrer', 'meu amigo quer morrer', 'minha amiga quer morrer',
      'como ajudar alguem que quer se matar', 'como ajudar quem pensa em suicidio',
    ],
    respostas: [
      'Obrigado(a) por se importar com essa pessoa e por me contar. Algumas coisas ajudam muito: fique por perto, escute sem julgar, pergunte com calma e diretamente se ela pensa em se machucar (perguntar não coloca a ideia na cabeça de ninguém) e incentive que procure apoio. O CVV atende pelo 188, 24 horas, e também orienta quem está ajudando alguém. Se houver risco imediato, ligue 192 (SAMU) ou 190. Você não precisa carregar isso sozinho(a). Como você está agora?',
      'Sinto muito que você esteja passando por essa situação, deve ser assustador. Você não é responsável pela decisão da outra pessoa, mas pode ajudar: não deixe a pessoa sozinha se houver perigo agora, ouça sem minimizar e ajude a buscar atendimento profissional. Em risco imediato, ligue 192 ou 190. O CVV (188) também conversa com quem quer ajudar alguém. E você, como está se sentindo com tudo isso?',
    ],
  },
  {
    nome: 'automutilacao',
    risco: true,
    espelhar: false,
    peso: 900,
    palavras: [
      'me corto', 'me cortei', 'me cortando', 'me ferir', 'me firo', 'me queimo', 'me queimei',
      'machucar a mim mesm', 'machuco a mim mesm', 'me machuco', 'me puno', 'vontade de me ferir', 'vontade de me cortar',
      'me arranho ate', 'me belisco ate', 'comecei a me machucar', 'voltei a me machucar', 'recai e me machuquei',
      'me machucar', 'me cortar', 'automutil', 'quero me machucar', 'vou me machucar', 'quero me cortar', 'vou me cortar',
    ],
    respostas: [
      'Obrigado(a) por confiar isso a mim. Não vou te julgar. Quando a dor emocional fica grande demais, algumas pessoas se machucam para aguentar, e isso merece cuidado e apoio de verdade. Você está seguro(a) agora? Se a vontade de se machucar estiver forte neste momento, afaste-se do que poderia te ferir e fique perto de alguém. O CVV atende pelo 188, 24 horas. Se quiser, me conta o que está por trás disso.',
      'Sinto muito que você esteja carregando tanta dor. Machucar o próprio corpo é um sinal de que o sofrimento está grande, e você merece acolhimento e ajuda profissional, sem julgamento. Pode me contar o que tem acontecido? E se a vontade estiver forte agora, ligue 188 (CVV) ou procure alguém de confiança para ficar com você.',
      'Você fez algo difícil ao me contar isso. Não é fraqueza nem drama: é dor pedindo alívio. Existem profissionais que ajudam a encontrar outras formas de lidar com ela, e dá para agendar pela aba Agendar. Neste momento, como você está? Você está em segurança? Se a vontade de se machucar ficar forte, o CVV atende pelo 188, 24 horas.',
    ],
    so_voluntario: [
      'Fico muito feliz que você tenha me contado, de verdade. Eu não te julgo. Antes de tudo: você está em segurança agora? Se a vontade de se machucar vier forte, procure ficar perto de alguém e ligue 188 (CVV). Estou aqui, e quero entender o que tem pesado tanto.',
    ],
  },
  {
    nome: 'violencia_sexual',
    risco: true,
    espelhar: false,
    peso: 900,
    palavras: [
      'estupr', 'abuso sexual', 'abusaram de mim', 'abusou de mim', 'fui abusad', 'violentada sexualmente',
      'violentado sexualmente', 'me forcou a transar', 'me forcou a ter relacao', 'tocou em mim sem',
      'toques sem meu consentimento', 'assedio sexual', 'me apalpou', 'fui violentad', 'fui violentada',
    ],
    respostas: [
      'Sinto muito que isso tenha acontecido com você. Quero que saiba: a culpa nunca é de quem sofreu a violência, e eu acredito em você. Se foi há pouco tempo, procure um serviço de saúde o quanto antes, porque existem cuidados importantes que funcionam melhor nas primeiras horas, e em geral o atendimento de saúde não depende de denúncia. Você pode ligar 180 (Central de Atendimento à Mulher), 100 (Direitos Humanos) ou 190 em caso de perigo. Você está em um lugar seguro agora?',
      'Obrigado(a) por confiar isso a mim, sei que não é fácil falar. O que aconteceu não foi culpa sua, e você não precisa passar por isso sozinho(a). Procure um serviço de saúde assim que puder e, se quiser, o 180 e o 100 orientam sobre os próximos passos, com sigilo. Se estiver em perigo agora, ligue 190. No seu ritmo, me conta como você está.',
    ],
  },
  {
    nome: 'emergencia_geral',
    risco: true,
    espelhar: false,
    peso: 600,
    palavras: [
      'estou em perigo', 'chame a policia', 'chama a policia', 'chamar a policia', 'chamar ambulancia',
      'chama uma ambulancia', 'chame o samu', 'chama o samu', 'socorro', 'alguem me ajuda agora',
      'preciso de ajuda urgente', 'ajuda urgente', 'e uma emergencia', 'estou correndo risco',
    ],
    respostas: [
      'Se você está em perigo agora, sua segurança vem primeiro: ligue 190 (polícia) ou 192 (SAMU) e, se possível, vá para um lugar seguro, perto de outras pessoas. Eu continuo aqui com você. Você consegue me dizer se está em um lugar seguro neste momento?',
      'Entendi que é urgente. Ligue 190 (polícia) ou 192 (SAMU) agora, e se for sofrimento emocional muito intenso, o CVV atende pelo 188, 24 horas. Não fique sozinho(a) se puder evitar. Estou aqui, me conta o que está acontecendo.',
    ],
  },

  // ------------------------------------------------------------
  // TÉCNICAS DE MANEJO (o que fazer agora)
  // ------------------------------------------------------------
  {
    nome: 'tecnica_ansiedade_agora',
    peso: 55,
    espelhar: false,
    palavras: [
      'como lidar com a ansiedade', 'como controlar a ansiedade', 'como controlar minha ansiedade', 'como acalmar a ansiedade',
      'como diminuir a ansiedade', 'o que fazer quando estou ansios', 'o que fazer na crise de ansiedade', 'me ensina a acalmar',
      'como me acalmar', 'preciso me acalmar', 'quero me acalmar', 'dicas para ansiedade', 'dicas contra ansiedade',
      'dica pra ansiedade', 'tecnica para ansiedade', 'tecnicas para ansiedade', 'exercicio para ansiedade',
      'exercicio de respiracao', 'me ensina a respirar', 'como respirar', 'tecnica de respiracao', 'como parar a crise',
      'como sair da crise de ansiedade', 'como parar de ficar ansios', 'o que fazer pra acalmar', 'o que fazer para acalmar',
      'como relaxar', 'quero relaxar', 'preciso relaxar',
    ],
    respostas: [
      'Vamos tentar uma técnica simples, a dos 5 sentidos: olhe ao redor e nomeie 5 coisas que você vê, 4 que consegue tocar, 3 que escuta, 2 que sente o cheiro e 1 que sente o gosto. Isso ajuda o corpo a voltar para o presente. Depois, se quiser, use a Respiração guiada que fica no menu inicial. Quer tentar agora e me contar como se sente?',
      'Tente assim: inspire pelo nariz contando até 4, segure por 4 e solte devagar pela boca contando até 6. Repita por alguns minutos, sem pressa, soltando os ombros e a mandíbula. A Respiração guiada do menu inicial acompanha exatamente esse ritmo. Me conta como você está depois.',
      'Algumas coisas costumam ajudar no momento da ansiedade: ancorar nos 5 sentidos, beber água devagar, soltar o corpo e lembrar que a sensação sobe, chega ao pico e desce. Ela passa. Se for frequente, um psicólogo ajuda com ferramentas mais profundas, e dá para agendar na aba Agendar.',
    ],
    so_voluntario: [
      'Vamos fazer juntas? Sinta os pés no chão, olhe ao redor e me diga uma coisa que você vê, uma que escuta e uma que consegue tocar. Depois respire fundo: inspira contando até 4 e solta contando até 6. Eu fico aqui, no seu ritmo.',
    ],
  },
  {
    nome: 'tecnica_ruminacao',
    peso: 50,
    espelhar: false,
    palavras: [
      'como parar de pensar', 'como parar de pensar demais', 'como parar os pensamentos', 'como desligar a cabeca',
      'como desligar a mente', 'como parar de remoer', 'como parar de ficar pensando', 'como parar de me preocupar',
      'como parar de pensar nisso', 'como parar de pensar nele', 'como parar de pensar nela', 'como tirar isso da cabeca',
      'como esquecer isso', 'como faco pra parar de pensar',
    ],
    respostas: [
      'Quando os pensamentos não param, ajuda tirá-los da cabeça: escreva tudo o que está passando por aí, sem organizar. Outra ideia é reservar 15 minutos do dia só para se preocupar e, fora dele, avisar a si mesmo(a): "isso fica para mais tarde". Quer tentar agora? Pode começar me contando o pensamento que mais se repete.',
      'Uma técnica que ajuda é nomear o pensamento: em vez de "eu sou um fracasso", dizer "estou tendo o pensamento de que sou um fracasso". Isso cria um pouco de distância. Mexer o corpo (caminhar, alongar) e voltar a atenção para os sentidos também ajuda a sair do ciclo. Qual é o pensamento que mais insiste?',
      'Tentar apagar o pensamento à força costuma fazê-lo voltar mais forte. Vale mais olhar para ele com curiosidade, escrever, e depois direcionar a atenção a algo concreto, como uma tarefa pequena ou a Respiração guiada do menu. Se isso toma muito do seu dia, um psicólogo pode ajudar bastante.',
    ],
  },
  {
    nome: 'tecnica_dormir',
    peso: 50,
    espelhar: false,
    palavras: [
      'como dormir melhor', 'dicas para dormir', 'dica pra dormir', 'como conseguir dormir', 'como faco para dormir',
      'o que fazer pra dormir', 'o que fazer para dormir', 'como dormir', 'como pegar no sono', 'como ter um sono melhor',
      'como melhorar meu sono', 'como melhorar o sono',
    ],
    respostas: [
      'Alguns hábitos ajudam o sono: dormir e acordar em horários parecidos, evitar telas na última hora antes de deitar, cortar cafeína à tarde e deixar o quarto escuro e fresco. Se você deitar e não dormir em uns 20 minutos, levante, faça algo calmo com pouca luz e volte quando sentir sono. A Respiração guiada do menu também pode ajudar a desacelerar.',
      'Para ajudar o corpo a desligar, tente um ritual curto antes de deitar: luz baixa, um banho morno, alongar e respirar devagar (inspira 4, solta 6). Se o problema durar semanas, vale conversar com um médico ou psicólogo, porque o sono muitas vezes está ligado a ansiedade e estresse. O que costuma passar pela sua cabeça quando você deita?',
    ],
  },
  {
    nome: 'tecnica_tristeza',
    peso: 50,
    espelhar: false,
    palavras: [
      'como sair da tristeza', 'como melhorar meu humor', 'como me sentir melhor', 'como ficar melhor', 'como superar a tristeza',
      'como lidar com a tristeza', 'como lidar com a depressao', 'como sair da depressao', 'como me animar',
      'o que fazer pra melhorar', 'o que posso fazer pra me sentir melhor', 'o que fazer quando estou triste',
      'o que fazer para melhorar', 'como voltar a ter vontade', 'como recuperar a vontade', 'como ter mais animo',
    ],
    respostas: [
      'Quando a tristeza pesa, passos pequenos valem mais que grandes planos: abrir a janela e pegar um pouco de sol, tomar um banho, comer algo, caminhar 10 minutos e mandar uma mensagem para uma pessoa de confiança. Não precisa forçar positividade, só dar o próximo passo possível. Qual desses parece mais viável hoje?',
      'Não existe fórmula rápida, mas algumas coisas ajudam: manter uma rotina mínima (acordar, comer, se mexer um pouco), não ficar totalmente isolado(a) e permitir sentir sem se cobrar. Se a tristeza dura mais de duas semanas ou atrapalha sua vida, procurar um psicólogo faz diferença, e dá para agendar na aba Agendar.',
    ],
  },
  {
    nome: 'tecnica_solidao',
    peso: 50,
    espelhar: false,
    palavras: [
      'como lidar com a solidao', 'como fazer amigos', 'como me sentir menos sozinho', 'como me sentir menos sozinha',
      'como conhecer pessoas', 'como sair da solidao', 'como fazer novas amizades', 'como arrumar amigos',
      'como me aproximar das pessoas', 'como puxar assunto',
    ],
    respostas: [
      'Criar vínculos leva tempo e começa pequeno: voltar a falar com alguém que você já conhece, entrar em um grupo ligado a algo que você gosta (curso, esporte, voluntariado, comunidade online) e ir com a meta de só aparecer, sem pressão. Não precisa ser perfeito. Tem algum interesse seu que poderia virar esse primeiro contato?',
      'A solidão dói, e dá para ir saindo dela aos poucos: uma mensagem curta para alguém, um café rápido, uma atividade em grupo com horário fixo. Convites recusados não dizem nada sobre o seu valor. Enquanto isso, você pode vir conversar aqui sempre que precisar.',
    ],
  },
  {
    nome: 'cuidar_de_si',
    peso: 45,
    espelhar: false,
    palavras: [
      'autocuidado', 'como cuidar de mim', 'como cuidar da minha saude mental', 'dicas de saude mental', 'rotina saudavel',
      'habitos saudaveis', 'cuidar da mente', 'como cuidar da mente', 'cuidar da saude mental', 'como ter saude mental',
      'como manter a saude mental', 'dicas de autocuidado',
    ],
    respostas: [
      'Cuidar da saúde mental é feito de hábitos simples e constantes: dormir bem, se alimentar com regularidade, mexer o corpo, manter contato com pessoas queridas, reservar momentos de pausa e pedir ajuda quando precisar. Aqui no site você também tem a Respiração guiada, os Lembretes e a aba de Artigos com fontes confiáveis. Por onde você gostaria de começar?',
      'Autocuidado não precisa ser grandioso: um copo de água, cinco minutos de respiração, uma caminhada, desligar as telas mais cedo. Vale também criar Lembretes aqui no site para pequenas pausas ao longo do dia. E procurar um profissional é parte do cuidado, não sinal de fraqueza.',
    ],
  },
  {
    nome: 'duvida_diagnostico',
    peso: 65,
    espelhar: false,
    palavras: [
      'acho que tenho depressao', 'sera que tenho depressao', 'sera que eu tenho depressao', 'tenho depressao', 'estou com depressao',
      'acho que estou com depressao', 'sera que tenho ansiedade', 'acho que tenho ansiedade', 'tenho transtorno',
      'tenho algum transtorno', 'estou depressivo', 'estou depressiva', 'sou depressivo', 'sou depressiva', 'fui diagnosticad',
      'como saber se tenho depressao', 'como saber se tenho ansiedade', 'sinais de depressao', 'sintomas de depressao',
      'sintomas de ansiedade', 'sinais de ansiedade', 'sera que e depressao', 'sera que e ansiedade', 'isso e depressao',
      'isso e ansiedade', 'preciso de um diagnostico', 'tenho ansiedade generalizada',
    ],
    respostas: [
      'Não posso diagnosticar, e só um profissional de saúde consegue avaliar isso direito. Mas o que você está sentindo é real e merece atenção. Um psicólogo ou psiquiatra pode fazer essa avaliação: dá para agendar na aba Agendar, ou pelo SUS, em uma UBS ou CAPS. Enquanto isso, me conta o que você tem sentido e há quanto tempo.',
      'Rótulos como depressão e ansiedade só podem ser confirmados por um profissional, mas você não precisa de um diagnóstico para merecer cuidado. Se esses sentimentos duram semanas ou atrapalham sua rotina, vale buscar avaliação. Se você já tem um diagnóstico, ótimo que esteja cuidando disso. O que tem pesado mais nos seus dias?',
      'É corajoso se perguntar isso. Eu não faço diagnóstico, mas posso te ouvir e te ajudar a organizar o que sente para levar a um psicólogo ou psiquiatra. Quando você começou a perceber essas mudanças?',
    ],
    so_voluntario: [
      'Eu sou voluntária e não faço diagnóstico, esse papel é de um psicólogo ou psiquiatra. Mas quero entender o que você vem sentindo. Me conta com calma, e depois a gente pensa em como você pode buscar essa avaliação.',
    ],
  },

  // ------------------------------------------------------------
  // SAÚDE MENTAL ESPECÍFICA
  // ------------------------------------------------------------
  {
    nome: 'apatia_anedonia',
    emocao: true,
    peso: 24,
    palavras: [
      'nao sinto prazer', 'perdi o interesse', 'nada me anima', 'nada me da prazer', 'nada me motiva',
      'nao tenho vontade de nada', 'nao tenho vontade de fazer nada', 'perdi a vontade de tudo', 'nao tenho animo',
      'apatia', 'apatic', 'anedonia', 'perdi o gosto pelas coisas', 'nao sinto mais alegria', 'nao consigo sentir alegria',
      'nao consigo sentir felicidade', 'nada tem graca', 'nada mais tem graca', 'tudo perdeu a graca',
      'as coisas que eu gostava', 'nao gosto mais de nada', 'nao tenho mais vontade',
    ],
    respostas: [
      'Perder o prazer pelas coisas que antes faziam bem é um dos sinais que mais pesam, e merece ser levado a sério. Desde quando você sente isso? Se já dura semanas, vale conversar com um psicólogo ou psiquiatra. Aqui, pode me contar como têm sido seus dias.',
      'Sinto muito que as coisas tenham perdido a cor. Isso é mais comum do que parece e não é preguiça nem falta de força de vontade. Quer me contar o que você gostava de fazer e quando isso mudou?',
      'Quando nada anima, o cansaço emocional costuma estar grande. Você não precisa dar conta de tudo agora. Um passo pequeno e gentil já é um passo. O que seria possível fazer hoje, mesmo que pouco?',
    ],
    so_voluntario: [
      'Imagino como deve ser difícil sentir que nada tem graça. Estou aqui e não tenho pressa. Quando você percebeu que isso começou?',
    ],
  },
  {
    nome: 'cama_dificuldade',
    emocao: true,
    peso: 28,
    palavras: [
      'nao consigo sair da cama', 'nao consigo levantar da cama', 'nao consigo levantar', 'fico na cama o dia todo',
      'passo o dia na cama', 'fico deitad o dia todo', 'nao tenho forca pra levantar', 'nao consigo me levantar',
      'nao consigo tomar banho', 'nao consigo me arrumar', 'nao consigo cuidar de mim', 'larguei tudo', 'abandonei tudo',
      'nao tenho forcas pra nada', 'nao consigo nem levantar',
    ],
    respostas: [
      'Quando levantar da cama parece impossível, o peso é real, e não é preguiça. Que tal começar pequenininho: sentar na beira da cama, beber um gole de água, abrir a janela. Um passo de cada vez. Há quanto tempo está assim?',
      'Sinto muito. Quando o corpo e a mente estão tão cansados, até tarefas básicas viram montanhas. Sem se cobrar: o que seria o menor passo possível agora? E se isso já dura semanas, vale buscar ajuda profissional, e eu posso te orientar.',
    ],
  },
  {
    nome: 'isolamento_social',
    emocao: true,
    peso: 28,
    palavras: [
      'me isolei', 'me isolando', 'estou isolad', 'nao saio de casa', 'nao quero sair de casa', 'nao quero ver ninguem',
      'nao quero falar com ninguem', 'evito as pessoas', 'evito todo mundo', 'fico trancad no quarto', 'fico no quarto o dia todo',
      'me afastei de todos', 'me afastei dos meus amigos', 'perdi contato com meus amigos', 'nao respondo mensagens',
      'nao respondo ninguem', 'sumi de todo mundo', 'prefiro ficar sozinh', 'quero ficar sozinh', 'so quero ficar sozinh',
    ],
    respostas: [
      'Muitas vezes a gente se afasta porque conviver cansa, e isso é uma forma de se proteger. Mas o isolamento prolongado costuma aumentar o peso. Não precisa fazer nada grande: uma mensagem curta para alguém de confiança já conta. O que torna mais difícil se aproximar das pessoas agora?',
      'Entendo a vontade de ficar sozinho(a) quando tudo está pesado. Só queria saber: há quanto tempo você está se afastando? E tem alguém, mesmo uma pessoa, com quem você se sentiria um pouco à vontade para falar?',
    ],
  },
  {
    nome: 'desespero',
    emocao: true,
    peso: 26,
    palavras: [
      'desespero', 'desesperad', 'desesperanca', 'sem saida', 'sem solucao', 'nao vejo solucao', 'nao tem solucao',
      'nao tem jeito', 'nao tem mais jeito', 'cheguei no meu limite', 'cheguei ao limite', 'cheguei ao meu limite',
      'estou no limite', 'nao vejo saida', 'preso numa situacao', 'encurralad', 'acabou pra mim', 'nao tem como melhorar',
    ],
    respostas: [
      'Sinto muito que você esteja nesse ponto. Quando tudo parece sem saída, a dor está enorme. Quero te perguntar com cuidado: neste momento você tem pensado em se machucar ou em desistir da vida? Pode me responder com sinceridade, eu continuo aqui. E se for demais, o CVV atende pelo 188, 24 horas.',
      'Chegar no limite é exaustivo, e o desespero faz tudo parecer permanente. Mas ele costuma ser um estado, não o fim. Eu quero te ouvir: o que aconteceu para você se sentir assim? E você está seguro(a) agora?',
    ],
    so_voluntario: [
      'Eu estou aqui com você. Quando a gente chega nesse limite, às vezes passam pensamentos muito pesados. Eu posso te perguntar com carinho: você tem pensado em se machucar ou em desistir da vida? Pode ser sincera comigo, sem julgamento.',
    ],
  },
  {
    nome: 'sentido_vida',
    peso: 70,
    espelhar: false,
    palavras: [
      'qual o sentido da vida', 'pra que serve a vida', 'para que serve viver', 'sentido da vida', 'nao vejo sentido',
      'nao vejo sentido em nada', 'nao vejo sentido na vida', 'vida sem sentido', 'tudo sem sentido', 'nao faz sentido viver',
      'pra que existir', 'para que existir', 'qual o proposito da vida', 'nao tenho proposito', 'perdi o proposito',
    ],
    respostas: [
      'É uma pergunta grande, e muita gente a faz em momentos difíceis. Às vezes ela vem de uma dor muito funda. Posso te perguntar com carinho: você tem tido pensamentos de desistir da vida ou de se machucar? Pode me contar com sinceridade, eu não vou te julgar.',
      'Perder o sentido costuma acontecer quando estamos muito cansados ou feridos, e não quer dizer que ele não exista. Quer me contar o que fez essa pergunta surgir agora? E se em algum momento vier vontade de desistir, o CVV atende pelo 188, 24 horas.',
    ],
  },
  {
    nome: 'dormencia_emocional',
    emocao: true,
    peso: 24,
    palavras: [
      'nao sinto nada', 'sem sentir nada', 'anestesiad', 'entorpecid', 'vazio por dentro', 'vazio emocional',
      'estou vazio por dentro', 'sinto um vazio', 'sinto um buraco', 'me sinto vazio', 'me sinto vazia', 'robotizad',
      'no automatico', 'vivendo no automatico', 'fora do corpo', 'irreal', 'despersonaliz', 'desrealiz', 'nao consigo sentir',
    ],
    respostas: [
      'Sentir um vazio ou nada sentir pode ser uma forma da mente se proteger quando a carga emocional foi grande demais. Não significa que você está quebrado(a). Quando você notou isso pela primeira vez? Aconteceu algo difícil antes?',
      'Essa sensação de anestesia emocional é mais comum do que se imagina, e merece atenção. Algo que ajuda é voltar para o corpo: sentir os pés no chão e a água nas mãos. Quer me contar como tem sido?',
    ],
  },
  {
    nome: 'trauma',
    emocao: true,
    peso: 28,
    palavras: [
      'trauma', 'traumatizad', 'estresse pos traumatico', 'tept', 'flashback', 'revivo', 'revivendo',
      'pesadelos com o que aconteceu', 'nao consigo esquecer o que aconteceu', 'cenas na minha cabeca',
      'memorias ruins', 'lembranca ruim', 'gatilho', 'gatilhos', 'algo me lembrou', 'me lembrou do que aconteceu',
    ],
    respostas: [
      'Reações fortes depois de algo difícil são esperadas, e não significam fraqueza. Você não precisa contar nada que não queira. Se quiser, posso apenas te ouvir. Para traumas, o acompanhamento de um psicólogo faz muita diferença, e dá para agendar na aba Agendar.',
      'Memórias e lembranças que voltam sem aviso são muito difíceis. Se aparecerem agora, tente voltar para o presente: olhe ao redor e nomeie 3 coisas que você vê e 2 que escuta. Você está seguro(a) neste momento. Quer me contar como está agora?',
    ],
  },
  {
    nome: 'toc_obsessao',
    emocao: true,
    peso: 28,
    palavras: [
      'toc', 'pensamentos intrusivos', 'pensamento intrusivo', 'obsessao', 'obsessivo', 'compulsao de checar', 'preciso checar',
      'verifico varias vezes', 'lavar as maos toda hora', 'lavo as maos toda hora', 'ritual', 'tenho que fazer de um jeito',
      'pensamentos que nao consigo controlar', 'pensamentos horriveis', 'pensamentos ruins que nao saem',
    ],
    respostas: [
      'Pensamentos intrusivos são muito mais comuns do que se fala, e ter um pensamento ruim não significa que você seja uma pessoa ruim, nem que vá agir sobre ele. Quando eles ocupam muito do dia, ou aparecem rituais, existe tratamento eficaz com psicólogo ou psiquiatra. Quer me contar como isso tem sido?',
      'Obrigado(a) por falar disso, não é fácil. O ciclo de pensamento e necessidade de repetir algo cansa muito, mas tem acompanhamento especializado que ajuda de verdade. Vale marcar com um profissional na aba Agendar. Como isso tem afetado seu dia a dia?',
    ],
  },
  {
    nome: 'fobia',
    emocao: true,
    peso: 26,
    palavras: [
      'fobia', 'pavor de', 'tenho pavor', 'medo de aviao', 'medo de altura', 'medo de elevador', 'medo de injecao',
      'medo de sangue', 'medo de barata', 'medo de dirigir', 'medo de multidao', 'claustrofobia', 'agorafobia',
      'medo de sair de casa', 'medo de lugares fechados', 'medo de cachorro', 'medo de escuro',
    ],
    respostas: [
      'Fobias são bem reais e mais comuns do que parece, e existe tratamento que funciona bem, geralmente com a terapia. Sentir isso não é frescura. Quer me contar o que acontece quando você se depara com isso?',
      'Entendo, o corpo reage de verdade a esses medos, mesmo quando a cabeça sabe que não há perigo. Dá para trabalhar isso aos poucos com um psicólogo. Enquanto isso, o que você costuma fazer para se acalmar nesses momentos?',
    ],
  },
  {
    nome: 'ruminacao',
    emocao: true,
    peso: 24,
    palavras: [
      'nao paro de pensar', 'nao consigo parar de pensar', 'pensando demais', 'penso demais', 'overthinking', 'remoendo',
      'remoer', 'fico remoendo', 'pensamentos nao param', 'pensamentos nao saem', 'cabeca nao desliga', 'minha cabeca nao para',
      'mente nao para', 'mente nao desliga', 'pensamentos em loop', 'pensamentos circulares', 'fico repassando',
      'ficar repassando', 'repasso na minha cabeca', 'nao consigo tirar da cabeca', 'nao saio da minha cabeca', 'cabeca cheia',
    ],
    respostas: [
      'Pensamentos que giram sem parar são exaustivos. Isso tem nome, ruminação, e é muito comum quando estamos ansiosos ou tristes. Quer me contar o pensamento que mais se repete? Colocar para fora costuma aliviar um pouco.',
      'Sua cabeça parece não dar trégua, deve ser cansativo. Um primeiro passo é escrever tudo o que passa por aí, sem organizar. Quer tentar fazer isso comigo, começando pelo que mais incomoda?',
      'Quando a mente não desliga, o corpo também paga. Se quiser, posso te passar uma técnica simples para tirar um pouco da força desses pensamentos. Mas antes, me conta: o que eles dizem?',
    ],
  },
  {
    nome: 'irritabilidade',
    emocao: true,
    peso: 22,
    palavras: [
      'sem paciencia', 'pavio curto', 'irritavel', 'irritabilidade', 'estourad', 'estourei', 'explodo', 'explodi',
      'perco a cabeca', 'perdi a cabeca', 'nao controlo minha raiva', 'nao consigo controlar a raiva', 'grito com todo mundo',
      'briguei sem motivo', 'descontei em', 'como controlar a raiva', 'como lidar com a raiva', 'como me controlar',
      'vontade de gritar', 'vontade de quebrar tudo',
    ],
    respostas: [
      'Explodir com quem a gente não queria costuma acontecer quando já estamos sobrecarregados, e muitas vezes por baixo da raiva existe cansaço, medo ou mágoa. Quando perceber que vai explodir, uma pausa ajuda: sair do ambiente, respirar fundo e contar até 10 antes de responder. O que costuma disparar isso em você?',
      'Sinto que você está no limite. A raiva não é errada, mas pode ser cansativa de carregar. Respirar devagar, beber água e se afastar por alguns minutos ajudam a baixar a intensidade. Quer me contar o que aconteceu?',
    ],
  },
  {
    nome: 'concentracao_motivacao',
    emocao: true,
    peso: 24,
    palavras: [
      'nao consigo me concentrar', 'sem concentracao', 'dificuldade de concentracao', 'falta de foco', 'nao consigo focar',
      'nao consigo estudar', 'nao consigo trabalhar', 'nao consigo fazer nada', 'sem motivacao', 'falta de motivacao',
      'procrastin', 'preguica', 'esquecimento', 'esquecendo tudo', 'branco na cabeca', 'nao rendo', 'improdutiv',
    ],
    respostas: [
      'Dificuldade de foco e de motivação costumam ser sinais de cansaço, ansiedade ou tristeza, e não de preguiça. Dividir a tarefa em partes minúsculas e trabalhar por blocos de 25 minutos, com pausas curtas, ajuda muita gente. Quer me contar o que você precisa fazer e o que mais trava?',
      'Quando a cabeça está cheia, concentrar vira um esforço enorme. Não se cobre tanto. Qual é a menor parte da tarefa que você consegue começar hoje? Se isso persistir por semanas, vale conversar com um profissional.',
    ],
  },
  {
    nome: 'tdah',
    emocao: true,
    peso: 28,
    palavras: [
      'tdah', 'deficit de atencao', 'hiperatividade', 'hiperativ', 'sou desatento', 'sou desatenta', 'sou muito distraid',
      'ja fui diagnosticad com tdah', 'acho que tenho tdah', 'sera que tenho tdah',
    ],
    respostas: [
      'Eu não faço diagnóstico, mas se você sente que a atenção e a organização são sempre um desafio, uma avaliação com psiquiatra ou neuropsicólogo pode esclarecer. Isso não é preguiça nem falta de caráter. O que mais atrapalha no seu dia a dia?',
      'Obrigado(a) por compartilhar isso. Muita gente passa a vida se cobrando por algo que, na verdade, tem explicação e tem manejo. Uma avaliação profissional ajuda. Como isso tem afetado seus estudos, seu trabalho ou suas relações?',
    ],
  },
  {
    nome: 'autismo_neurodiv',
    peso: 28,
    palavras: [
      'autismo', 'autista', 'espectro autista', 'neurodivergente', 'asperger', 'sensibilidade a barulho',
      'sobrecarga sensorial', 'meltdown', 'shutdown',
    ],
    respostas: [
      'Obrigado(a) por compartilhar isso comigo. Cada pessoa vive o espectro de um jeito, e sua forma de sentir o mundo é válida. O que tem sido mais difícil para você ultimamente? Se quiser, também posso te ajudar a pensar em como buscar acompanhamento de profissionais que entendam sua realidade.',
    ],
  },
  {
    nome: 'oscilacao_humor',
    emocao: true,
    peso: 28,
    palavras: [
      'bipolar', 'bipolaridade', 'transtorno bipolar', 'oscilacao de humor', 'oscilacoes de humor', 'mudancas de humor',
      'mudanca de humor', 'humor muda rapido', 'humor instavel', 'altos e baixos', 'montanha russa emocional',
      'borderline', 'ciclotimia', 'passo de muito feliz para muito triste',
    ],
    respostas: [
      'Variações fortes de humor podem ser muito desgastantes, para você e para quem convive com você. Eu não faço diagnóstico, mas vale levar isso a um psiquiatra, que pode avaliar com calma. Ajuda anotar, dia a dia, como você está. Como tem sido essa montanha-russa para você?',
      'Sinto muito que seus dias estejam tão instáveis. Isso merece avaliação profissional, e dá para agendar na aba Agendar. Enquanto isso, quer me contar como foram os últimos dias?',
    ],
  },
  {
    nome: 'ansiedade_desempenho',
    emocao: true,
    peso: 28,
    palavras: [
      'apresentacao', 'apresentar trabalho', 'entrevista de emprego', 'entrevista', 'defesa do tcc', 'defender o tcc',
      'minha banca', 'apresentacao do tcc', 'apresentar o tcc', 'apresentar meu tcc', 'medo da banca', 'nervoso com a banca', 'nervosa com a banca', 'prova importante', 'nervoso com a prova', 'ansioso com a prova', 'ansiosa com a prova',
      'medo de errar na apresentacao', 'dar branco', 'travar na hora', 'friozinho na barriga',
    ],
    respostas: [
      'Ficar nervoso(a) antes de algo importante é sinal de que aquilo importa para você. Algumas coisas ajudam: ensaiar em voz alta, respirar fundo (inspira 4, solta 6) antes de começar e lembrar que um branco rápido acontece com todo mundo e passa. A Respiração guiada do menu pode ajudar no dia. O que mais te preocupa nesse momento?',
      'Faz sentido sentir frio na barriga. Preparar o início da fala, treinar com alguém e descansar bem na véspera costumam acalmar. E lembre-se: quem avalia não espera perfeição. Quer me contar o que você teme que aconteça?',
    ],
  },
  {
    nome: 'burnout',
    emocao: true,
    peso: 28,
    palavras: [
      'burnout', 'esgotamento', 'esgotamento profissional', 'esgotamento mental', 'exausto do trabalho', 'trabalho me consome',
      'trabalho demais', 'horas extras', 'nao consigo desligar do trabalho', 'levo trabalho pra casa', 'sem folga', 'sem descanso',
      'sem ferias', 'nao descanso', 'nao consigo descansar', 'mesmo descansando continuo cansad',
    ],
    respostas: [
      'Esse esgotamento tem nome, burnout, e não é frescura: é o corpo e a mente pedindo pausa. Quando a pessoa não consegue desligar nem descansar, vale conversar com um profissional e rever limites e carga. Como está sua rotina de trabalho hoje?',
      'Sinto muito que você esteja exausto(a) assim. Pequenos limites ajudam: horário para parar, pausas curtas durante o dia e, quando possível, dividir tarefas. O que mais pesa no seu trabalho agora?',
    ],
  },
  {
    nome: 'sintomas_fisicos',
    peso: 22,
    palavras: [
      'dor de cabeca', 'dor de estomago', 'dor no estomago', 'enjoo', 'nausea', 'gastrite nervosa', 'tensao muscular',
      'dor no corpo', 'corpo doendo', 'corpo pesado', 'queda de cabelo', 'palpitacao', 'palpitacoes', 'tontura',
    ],
    respostas: [
      'O corpo e as emoções caminham juntos: ansiedade e estresse podem causar dor de cabeça, enjoo, tensão e cansaço. Mas é importante um médico avaliar esses sintomas para descartar outras causas. Enquanto isso, como estão suas emoções ultimamente?',
      'Sintomas físicos persistentes merecem avaliação médica, e muitas vezes tem relação com a carga emocional. Se quiser, me conta como tem sido sua rotina e seus sentimentos nas últimas semanas.',
    ],
  },
  {
    nome: 'alcool_drogas',
    peso: 30,
    palavras: [
      'bebo todo dia', 'bebo muito', 'bebo demais', 'bebendo para esquecer', 'bebendo pra esquecer', 'alcoolismo',
      'alcoolatra', 'maconha', 'cocaina', 'crack', 'drogas', 'usando drogas', 'vicio em drogas', 'nao consigo parar de usar',
      'recaida', 'recai', 'fumar muito', 'cigarro', 'vape', 'tabagismo', 'dependencia quimica', 'quero parar de beber',
      'quero parar de usar', 'abstinencia',
    ],
    respostas: [
      'Obrigado(a) por confiar isso a mim, sem julgamentos. Querer mudar já é um passo grande, e recaídas fazem parte do processo de muita gente. Existe apoio gratuito pelo SUS, nos CAPS AD (Centros de Atenção Psicossocial Álcool e Drogas), e o CVV também conversa sobre isso (188). Como isso tem afetado sua vida?',
      'Quando a substância vira uma forma de aguentar a dor, é sinal de que há muito sofrimento por trás, e isso merece cuidado. Se houver sintomas fortes de abstinência, procure um serviço de saúde. Quer me contar o que está por trás desse uso?',
    ],
  },
  {
    nome: 'apostas_jogos',
    peso: 28,
    palavras: [
      'bet', 'bets', 'tigrinho', 'jogo do tigrinho', 'apostando demais', 'apostas', 'apostar', 'apostei', 'viciado em apostas', 'viciada em apostas',
      'viciado em jogo', 'viciada em jogo', 'viciado em bet', 'viciada em bet', 'vicio em apostas', 'vicio em jogo', 'perdi tudo no jogo',
      'perdi dinheiro apostando', 'dividas de jogo', 'cassino', 'jogo de azar', 'vicio em jogos',
    ],
    respostas: [
      'Obrigado(a) por falar disso sem julgamento. A compulsão por apostas é um problema sério, que dá vergonha e dívidas, mas tem saída. Grupos de apoio como os Jogadores Anônimos e o atendimento nos CAPS pelo SUS podem ajudar. Como isso tem estado para você?',
    ],
  },
  {
    nome: 'algo_errado_comigo',
    peso: 40,
    espelhar: false,
    palavras: [
      'o que ha de errado comigo', 'o que tem de errado comigo', 'sera que tem algo errado comigo', 'estou ficando louc',
      'estou ficando maluc', 'sou louc', 'sou maluc', 'tem algo errado comigo', 'sou anormal', 'por que eu sou assim',
      'por que sou assim', 'por que me sinto assim', 'por que estou assim',
    ],
    respostas: [
      'Nada do que você contou indica que você seja louco(a). Emoções intensas são humanas e, muitas vezes, são resposta a algo que você está vivendo. Em vez de "o que há de errado comigo", talvez a pergunta seja "o que está pesando em mim". Quer me contar?',
      'Entendo que você esteja se perguntando isso. Sentir-se assim não é defeito seu, é um sinal de que algo precisa de atenção. Me conta um pouco do que tem acontecido?',
    ],
  },
  {
    nome: 'confusao_sentimentos',
    emocao: true,
    peso: 24,
    palavras: [
      'estou confus', 'confusao mental', 'nao sei o que sinto', 'nao sei o que estou sentindo', 'sentimentos misturados',
      'sentimento estranho', 'sentindo coisas estranhas', 'mistura de sentimentos', 'nao entendo o que sinto',
    ],
    respostas: [
      'Sentimentos misturados são comuns, a gente pode sentir tristeza, alívio e raiva ao mesmo tempo. Não precisa entender tudo agora. Se você tivesse que dar um nome ao que mais se destaca, qual seria?',
      'Tudo bem não saber o que está sentindo. Podemos ir descobrindo juntos. O que aconteceu recentemente que pode ter mexido com você?',
    ],
  },
  {
    nome: 'vazamento_intimo',
    peso: 40,
    espelhar: false,
    palavras: [
      'vazaram minhas fotos', 'vazaram meus nudes', 'nudes vazad', 'vazaram um video meu', 'fotos intimas', 'video intimo',
      'sextorsao', 'chantagem', 'me chantageia', 'ameaca de espalhar', 'vai espalhar minhas fotos', 'estao me chantageando',
    ],
    respostas: [
      'Sinto muito, deve ser assustador. A culpa não é sua, e divulgar ou ameaçar divulgar imagens íntimas é crime. Guarde provas (prints, links, mensagens), não pague nem ceda à chantagem e registre um boletim de ocorrência. A SaferNet Brasil (helpline.org.br) também orienta nesse tipo de situação. Você consegue contar com alguém de confiança agora? Eu estou aqui com você.',
    ],
  },
  {
    nome: 'assedio_trabalho',
    peso: 40,
    espelhar: false,
    palavras: [
      'assedio moral', 'assedio no trabalho', 'assedio na faculdade', 'meu chefe me humilha', 'minha chefe me humilha', 'meu chefe grita comigo',
      'minha chefe grita comigo', 'chefe abusivo', 'chefe toxico', 'chefe me assedia', 'sofro humilhacao no trabalho', 'trabalho abusivo',
      'meu gerente me humilha', 'meu professor me humilha', 'minha professora me humilha',
    ],
    respostas: [
      'Sinto muito que você esteja passando por isso. Ser humilhado(a) ou pressionado(a) de forma abusiva no trabalho ou nos estudos é assédio moral, e a culpa não é sua. Guardar provas (mensagens, e-mails, datas, testemunhas) ajuda, e há caminhos como o RH, a ouvidoria, o sindicato e o Ministério Público do Trabalho. Como isso tem afetado você?',
      'Isso é muito desgastante e você não precisa aguentar sozinho(a). Ambientes assim mexem com a autoestima e com o sono. Anotar o que acontece, com data e detalhes, é um bom primeiro passo. Quer me contar como tem sido?',
    ],
  },
  {
    nome: 'relacionamento_abusivo',
    peso: 60,
    palavras: [
      'relacionamento abusivo', 'ele me controla', 'ela me controla', 'controla meu celular', 'me proibe de', 'nao me deixa sair',
      'me isola dos meus amigos', 'manipula', 'manipulador', 'manipuladora', 'gaslighting', 'ele me humilha', 'ela me humilha', 'meu namorado me humilha', 'minha namorada me humilha', 'meu marido me humilha', 'minha esposa me humilha', 'ele vive me criticando', 'ela vive me criticando',
      'relacionamento toxico', 'ciume doentio', 'me vigia',
    ],
    respostas: [
      'O que você descreve tem sinais de um relacionamento que machuca: controle, humilhação e isolamento não são cuidado. Você merece ser tratado(a) com respeito. Se precisar de orientação, a Central de Atendimento à Mulher (180) atende com sigilo, e o 190 é para situações de perigo. Como você está se sentindo nessa relação?',
      'Obrigado(a) por me contar. Perceber isso já é um passo difícil. Você não está exagerando e não é culpa sua. Existe apoio e saída segura, e podemos conversar sobre isso no seu ritmo. Você se sente em segurança hoje?',
    ],
  },
  {
    nome: 'racismo_discriminacao',
    peso: 28,
    palavras: [
      'racismo', 'racista', 'sofri racismo', 'injuria racial', 'preconceito racial', 'discriminacao', 'discriminad', 'xenofobia',
      'xenofob', 'capacitismo', 'gordofobia', 'machismo', 'machista',
    ],
    respostas: [
      'Sinto muito que você tenha passado por isso. Discriminação é violência, e a culpa nunca é de quem a sofre. Racismo e injúria racial são crimes, e você pode registrar um boletim de ocorrência. Se quiser, me conta o que aconteceu e como você está se sentindo.',
      'Isso machuca muito e merece ser levado a sério. Você não precisa engolir calado(a). Quer me contar como foi? E se precisar de orientação, o Disque 100 recebe denúncias de violações de direitos.',
    ],
  },
  {
    nome: 'doenca_grave',
    peso: 30,
    palavras: [
      'cancer', 'quimioterapia', 'radioterapia', 'doenca grave', 'doenca cronica', 'recebi um diagnostico', 'meu diagnostico',
      'estou internad', 'internado', 'internada', 'tratamento de cancer', 'hiv', 'doenca terminal', 'cuidados paliativos',
      'dor cronica', 'fibromialgia', 'diabetes', 'lupus',
    ],
    respostas: [
      'Sinto muito que você esteja passando por isso. Receber um diagnóstico ou lidar com uma doença pesa no corpo e na cabeça, e é natural ter medo e tristeza. Você não precisa enfrentar isso sozinho(a). Como você está lidando com tudo isso?',
      'Lidar com uma condição de saúde é cansativo, física e emocionalmente. Cuidar das emoções também faz parte do tratamento, e dá para conversar com um psicólogo na aba Agendar. Quer me contar como você está se sentindo?',
    ],
  },
  {
    nome: 'menor_idade',
    peso: 30,
    palavras: [
      'sou adolescente', 'sou menor de idade', 'sou menor', 'tenho 12 anos', 'tenho 13 anos', 'tenho 14 anos', 'tenho 15 anos',
      'tenho 16 anos', 'tenho 17 anos', 'tenho doze anos', 'tenho treze anos', 'tenho quatorze anos', 'tenho quinze anos',
      'tenho dezesseis anos', 'tenho dezessete anos', 'sou crianca', 'estou no ensino medio', 'estou no fundamental',
      'meus pais nao sabem', 'nao posso contar pros meus pais',
    ],
    respostas: [
      'Obrigado(a) por me contar, e que bom que você procurou conversar. Eu estou aqui para te ouvir. Se possível, converse também com um adulto de confiança, como um parente, professor(a) ou alguém da escola, porque você merece ter apoio perto de você. O CVV atende o 188 gratuitamente, e o 100 recebe denúncias de violência contra crianças e adolescentes. Quer me contar o que está acontecendo?',
    ],
  },
  {
    nome: 'gravidez',
    peso: 28,
    palavras: [
      'estou gravida', 'estou gravido', 'gravidez inesperada', 'gravidez nao planejada', 'gravidez indesejada',
      'descobri que estou gravida', 'minha namorada esta gravida', 'minha namorada engravidou', 'engravidei', 'vou ser pai',
      'vou ser mae', 'teste de gravidez',
    ],
    respostas: [
      'Receber essa notícia pode trazer muitos sentimentos ao mesmo tempo, e todos são válidos: medo, dúvida, alegria, tristeza. Você não precisa decidir nada agora. Uma UBS pode orientar sobre pré-natal e informações confiáveis com profissionais de saúde. Como você está se sentindo com isso?',
    ],
  },
  {
    nome: 'maternidade',
    emocao: true,
    peso: 28,
    palavras: [
      'depressao pos parto', 'pos parto', 'pos-parto', 'baby blues', 'puerperio', 'sou mae solo', 'mae solo', 'sou pai solo',
      'pai solo', 'maternidade', 'nao aguento meu bebe', 'bebe chora muito', 'cansada de ser mae', 'culpa de mae',
    ],
    respostas: [
      'Ser mãe ou pai, principalmente nos primeiros meses, é lindo e muito exaustivo, e sentir tristeza, culpa ou sobrecarga não faz de você alguém ruim. Se esse peso dura mais de duas semanas depois do parto, procure uma UBS ou seu médico, porque existe tratamento. Se vier qualquer pensamento de se machucar ou machucar o bebê, procure ajuda imediatamente (192 ou CVV 188). Como você está?',
    ],
  },
  {
    nome: 'filhos',
    peso: 22,
    palavras: [
      'meu filho', 'minha filha', 'meus filhos', 'meu bebe', 'criar sozinh', 'educar meu filho', 'filho adolescente',
    ],
    respostas: [
      'Cuidar de um filho mexe com muita coisa dentro da gente, e a preocupação vem junto. Você não precisa dar conta de tudo sozinho(a). Quer me contar o que está acontecendo com você e com ele(a)?',
    ],
  },
];

const ampliar = {};

module.exports = { novas, ampliar };
