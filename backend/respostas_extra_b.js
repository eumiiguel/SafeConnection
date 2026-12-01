// =============================================================
// Biblioteca ampliada B: vida cotidiana, relacionamentos, dúvidas
// sobre o site e ampliação das categorias que já existiam.
//
// REGRAS PARA EDITAR:
//  - palavras-chave: minúsculas e SEM acento
//  - respostas: COM acento, sem apóstrofo
//  - "novas" cria categorias; "ampliar" acrescenta palavras e respostas
//    a categorias que já existem (remover_palavras tira palavras antigas)
// =============================================================

const novas = [
  {
    nome: 'saudade',
    emocao: true,
    peso: 22,
    palavras: [
      'saudade', 'saudades', 'com saudade', 'sinto saudade', 'morrendo de saudade', 'saudade de casa', 'saudade da minha familia',
      'saudade dos meus amigos', 'saudade da minha cidade', 'moro longe', 'longe da minha familia', 'longe de casa',
      'longe dos meus pais', 'mudei de cidade', 'mudei de pais', 'intercambio', 'morando fora', 'sinto falta de casa',
    ],
    respostas: [
      'A saudade é um jeito de o coração mostrar o quanto algo ou alguém importa. De quem ou do que você está sentindo falta? Pode me contar mais.',
      'Sinto muito que a saudade esteja pesando. Estar longe de quem a gente ama é difícil. O que você mais sente falta?',
      'Saudade dói, mas também mostra que existe afeto. Quer me contar sobre essa pessoa ou esse lugar?',
    ],
  },
  {
    nome: 'datas_dificeis',
    emocao: true,
    peso: 30,
    palavras: [
      'no natal', 'o natal', 'do natal', 'esse natal', 'natal sozinh', 'passar o natal', 'ano novo', 'fim de ano', 'festas de fim de ano',
      'ceia', 'reveillon', 'dia das maes', 'dia dos pais', 'dia dos namorados', 'meu aniversario', 'ninguem lembrou do meu aniversario',
      'feriado', 'feriados', 'domingo a noite', 'final de semana sozinh', 'fim de semana sozinh', 'passar o ano novo',
    ],
    respostas: [
      'Datas como essa costumam amplificar o que a gente sente, principalmente quando falta alguém ou quando estamos sozinhos. Isso é mais comum do que parece. Como você está se sentindo com a aproximação dela?',
      'Festas e feriados podem ser muito difíceis para quem está de luto, longe de casa ou passando por um período pesado. Você não precisa fingir alegria. Quer me contar como tem sido?',
      'Sinto muito que essa data esteja pesando. Se ajudar, dá para planejar algo pequeno e seu, como uma ligação, uma atividade tranquila ou uma conversa aqui. O apoio do CVV (188) também funciona em feriados, 24 horas.',
    ],
  },
  {
    nome: 'transicao_mudanca',
    peso: 22,
    palavras: [
      'me mudei', 'mudanca de cidade', 'mudanca de vida', 'recomecar', 'recomecando', 'comecei faculdade', 'comecei um novo emprego',
      'novo emprego', 'novo trabalho', 'nova cidade', 'nova escola', 'mudei de escola', 'mudei de emprego', 'estou em transicao',
      'fase nova', 'fase de mudanca', 'sai da casa dos meus pais', 'sair da casa dos meus pais', 'formatura', 'me formei', 'me formando',
    ],
    respostas: [
      'Mudanças, mesmo as desejadas, cansam e assustam, porque tiram o chão conhecido. É normal sentir um misto de empolgação e medo. Como você tem se sentido nessa nova fase?',
      'Começar de novo é desafiador. Não precisa se adaptar de uma vez: dê tempo a si mesmo(a). O que tem sido mais difícil nessa mudança?',
    ],
  },
  {
    nome: 'desemprego',
    peso: 30,
    palavras: [
      'procurando emprego', 'procurando trabalho', 'sem emprego', 'nao consigo emprego', 'nao consigo trabalho', 'curriculo',
      'desemprego', 'demissao', 'ja mandei curriculo', 'estou desempregad',
    ],
    respostas: [
      'Ficar sem trabalho mexe com dinheiro, com autoestima e com a rotina, e é pesado de verdade. O valor de uma pessoa não depende do emprego. Quer me contar como está sendo essa fase?',
      'Sinto muito. Procurar emprego pode ser exaustivo, com muita espera e muitos nãos. Isso não diz nada sobre você. Há quanto tempo você está nessa busca e como você está lidando?',
    ],
  },
  {
    nome: 'tcc_academico',
    emocao: true,
    peso: 40,
    palavras: [
      'tcc', 'minha monografia', 'monografia', 'orientador', 'minha orientadora', 'banca do tcc', 'entregar o tcc', 'prazo do tcc',
      'prazo de entrega', 'prazo apertado', 'trabalho de conclusao', 'nao vou conseguir terminar', 'nao vou dar conta do tcc',
      'atrasei meu tcc', 'pressao da faculdade', 'pressao no curso', 'pressao do curso', 'reprovar de ano', 'repetir de ano',
      'trancar a faculdade', 'trancar o curso', 'desistir da faculdade', 'desistir do curso', 'evasao',
    ],
    respostas: [
      'A pressão de um trabalho de conclusão é pesada, e sentir ansiedade ou cansaço nessa fase é muito comum. Dividir o que falta em tarefas pequenas, com datas curtas, costuma aliviar. O que mais te preocupa agora: o prazo, a banca ou o tamanho do trabalho?',
      'Sinto que você está sob muita cobrança. Lembre-se de que o trabalho não define quem você é. Vale respirar, dormir direito e pedir apoio ao orientador ou colegas. Quer me contar em que ponto você está?',
      'Fases como essa mexem com a cabeça. Organizar o que falta em uma lista, fazer pausas e conversar sobre o que sente ajuda bastante. Como você tem se sentido nessa reta final?',
    ],
  },
  {
    nome: 'comparacao_inveja',
    emocao: true,
    peso: 22,
    palavras: [
      'me comparo', 'me comparando', 'fico comparando', 'comparacao', 'inveja', 'todo mundo esta melhor', 'todo mundo e melhor que eu',
      'os outros conseguem', 'os outros estao melhores', 'atrasad na vida', 'atrasada na vida', 'estou atrasad', 'minha vida parada',
      'vida estagnada', 'estagnad',
    ],
    respostas: [
      'Se comparar com os outros dói, principalmente porque vemos só o melhor da vida deles. Seu ritmo e sua história são só seus. O que você sente que os outros têm e você gostaria de ter?',
      'Sentir que está atrás dos outros é muito comum, e muitas vezes não reflete a realidade. Cada pessoa tem seu tempo. Quando essa comparação começou a pesar mais?',
    ],
  },
  {
    nome: 'vergonha_de_si',
    emocao: true,
    peso: 22,
    palavras: [
      'vergonha de mim', 'vergonha de mim mesm', 'me sinto envergonhad', 'passei vergonha', 'passei por vergonha', 'que vergonha',
      'morrendo de vergonha', 'vergonha do meu corpo', 'vergonha do que fiz', 'tenho vergonha', 'muita vergonha', 'tenho muita vergonha',
      'estou com vergonha', 'estou com muita vergonha', 'sinto vergonha', 'sinto muita vergonha', 'com vergonha',
    ],
    respostas: [
      'A vergonha pesa muito, e muitas vezes a gente a sente bem maior do que os outros percebem. Todo mundo erra e passa por momentos assim. Quer me contar o que aconteceu?',
      'Sinto muito que você esteja com tanta vergonha. Você não é o seu erro. Se quiser, pode me contar o que está te fazendo sentir assim, sem julgamento.',
    ],
  },
  {
    nome: 'superar_ex',
    emocao: true,
    peso: 24,
    palavras: [
      'esquecer meu ex', 'esquecer minha ex', 'superar meu ex', 'superar o termino', 'superar o fim', 'nao consigo superar', 'nao supero',
      'nao consigo esquecer ele', 'nao consigo esquecer ela', 'me bloqueou', 'voltar com meu ex', 'voltar com minha ex', 'meu ex voltou',
      'minha ex voltou', 'olhando o perfil dele', 'olhando o perfil dela', 'sinto falta do meu ex', 'sinto falta da minha ex',
    ],
    respostas: [
      'Superar o fim de uma relação leva tempo, e não existe prazo certo. É normal oscilar entre saudade, raiva e tristeza. Como você tem lidado com isso nos últimos dias?',
      'Sinto muito. Um término mexe com a rotina, com os planos e com a autoestima. Ir devagar, cuidar do básico e se apoiar em quem você confia ajuda. Quer me contar o que mais dói agora?',
    ],
  },
  {
    nome: 'rejeicao_paixao',
    emocao: true,
    peso: 22,
    palavras: [
      'apaixonad', 'paixao', 'gosto de alguem', 'gosto de um menino', 'gosto de uma menina', 'ele nao gosta de mim', 'ela nao gosta de mim',
      'nao sou correspondid', 'nao correspondid', 'amor nao correspondido', 'rejeitad', 'rejeicao', 'me rejeitou', 'levei um fora',
      'levei um nao', 'friendzone', 'nao me nota', 'nao percebe que existo',
    ],
    respostas: [
      'Gostar de alguém que não corresponde dói de verdade, e a rejeição mexe até com a nossa autoestima. Seus sentimentos são válidos. Quer me contar como tem sido?',
      'Sinto muito. A rejeição machuca, mas ela não diz nada sobre o seu valor. Como você está se sentindo com isso?',
    ],
  },
  {
    nome: 'divorcio',
    emocao: true,
    peso: 26,
    palavras: [
      'divorcio', 'divorciad', 'me separei', 'vou me separar', 'separacao', 'fim do casamento', 'casamento acabou', 'guarda dos filhos',
    ],
    respostas: [
      'Uma separação é uma perda grande, mesmo quando é a melhor decisão. É normal sentir tristeza, alívio, medo e culpa ao mesmo tempo. Como você está lidando com isso?',
      'Sinto muito pelo momento difícil. O fim de um casamento mexe com tudo: rotina, família, planos. Você não precisa dar conta de tudo de uma vez. O que mais pesa para você agora?',
    ],
  },
  {
    nome: 'redes_sociais',
    emocao: true,
    peso: 24,
    palavras: [
      'redes sociais', 'instagram', 'tiktok', 'facebook', 'twitter', 'vicio em celular', 'vicio no celular', 'nao largo o celular',
      'tempo de tela', 'me comparo nas redes', 'comparacao nas redes', 'vida perfeita nas redes', 'internet me deixa mal',
      'noticias me deixam mal', 'doomscroll', 'fomo',
    ],
    respostas: [
      'As redes mostram pedaços selecionados da vida das pessoas e isso pode machucar. Fazer pausas, limitar o tempo e seguir quem faz bem ajuda. Como você se sente depois de passar um tempo nelas?',
      'Muita gente sente o mesmo: o celular prende e depois deixa mais cansado(a) ou ansioso(a). Que tal tentar pequenas pausas, como um horário sem tela? Quando você percebeu que isso estava pesando?',
    ],
  },
  {
    nome: 'luto_pet',
    emocao: true,
    peso: 32,
    palavras: [
      'meu cachorro morreu', 'meu gato morreu', 'perdi meu cachorro', 'perdi meu gato', 'morte do meu cachorro', 'morte do meu gato',
      'meu pet morreu', 'perdi meu pet', 'minha cachorrinha morreu', 'meu cachorrinho morreu', 'meu animalzinho morreu', 'perdi meu bichinho',
    ],
    respostas: [
      'Sinto muito pela perda do seu companheiro. A dor por um animal de estimação é real e merece ser respeitada, ele fazia parte da sua família. Quer me contar como ele(a) era?',
      'Perder um bichinho é perder um amor diário. Não existe exagero nessa tristeza. Como você está se sentindo?',
    ],
  },
  {
    nome: 'resistencia_terapia',
    peso: 45,
    espelhar: false,
    palavras: [
      'vergonha de procurar ajuda', 'medo de procurar ajuda', 'nao quero ir ao psicologo', 'nao quero ir no psicologo', 'nao acredito em terapia',
      'terapia nao funciona', 'terapia funciona', 'terapia adianta', 'vale a pena fazer terapia', 'psicologo e caro', 'nao tenho dinheiro pra terapia',
      'terapia gratuita', 'psicologo gratuito', 'psicologo de graca', 'psicologo pelo sus', 'como conseguir um psicologo',
      'como achar um psicologo', 'como escolher um psicologo', 'primeira consulta com psicologo', 'como e a primeira sessao',
      'o que acontece na terapia', 'o que fazem na terapia', 'medo de ser julgad', 'preconceito com terapia',
      'meus pais nao deixam ir ao psicologo', 'nao posso pagar',
    ],
    respostas: [
      'Buscar ajuda não é fraqueza, é cuidado. A primeira sessão costuma ser uma conversa para o profissional te conhecer, sem cobrança. Existem opções gratuitas ou de baixo custo: UBS e CAPS pelo SUS, clínicas-escola de faculdades de Psicologia e o CVV (188). Aqui no site você também pode agendar na aba Agendar. O que mais te preocupa em procurar um profissional?',
      'É normal ter dúvida ou receio. A terapia funciona melhor com o tempo e com um profissional com quem você se sinta à vontade, e dá para trocar se não encaixar. Se o custo é o obstáculo, procure o SUS ou clínicas-escola de Psicologia. Quer me contar o que te trava?',
    ],
  },
  {
    nome: 'terapia_em_andamento',
    peso: 26,
    palavras: [
      'faco terapia', 'estou em terapia', 'meu psicologo', 'minha psicologa', 'meu terapeuta', 'minha terapeuta', 'meu psiquiatra',
      'minha psiquiatra', 'na terapia', 'na minha sessao', 'minha sessao', 'comecei terapia', 'comecei a fazer terapia',
    ],
    respostas: [
      'Que bom que você tem esse acompanhamento, é um cuidado importante. O que a gente conversa aqui pode complementar, mas não substitui o seu processo com o profissional. Como tem sido para você?',
      'Ótimo que você está se cuidando dessa forma. Se quiser, pode me contar o que está pesando e levar isso também para a sua sessão. Como você tem se sentido?',
    ],
  },
  {
    nome: 'repetir',
    peso: 20,
    max_palavras: 8,
    espelhar: false,
    palavras: [
      'nao entendi', 'nao compreendi', 'pode repetir', 'repete', 'o que voce quis dizer', 'como assim', 'explica melhor',
      'nao ficou claro', 'pode explicar',
    ],
    respostas: [
      'Desculpa se não fui claro(a). O que eu quis dizer é que estou aqui para te ouvir e acolher, sem pressa. Quer me contar como você está se sentindo agora?',
      'Deixa eu dizer de outro jeito: pode falar do jeito que for mais fácil para você, que eu estou acompanhando e vou te ouvir com atenção.',
    ],
  },
  {
    nome: 'distracao',
    peso: 26,
    espelhar: false,
    palavras: [
      'preciso me distrair', 'quero me distrair', 'quero esquecer tudo', 'quero pensar em outra coisa', 'quero falar de outra coisa',
      'vamos falar de outra coisa', 'muda de assunto', 'mudar de assunto', 'estou entediad', 'tedio', 'nao tenho nada pra fazer',
      'o que fazer pra passar o tempo', 'me conta uma curiosidade', 'me conta algo', 'conta uma historia', 'conta uma piada',
      'me faz rir', 'preciso rir',
    ],
    respostas: [
      'Claro, às vezes a gente só precisa de um respiro. Podemos conversar sobre algo leve: uma música que você gosta, um filme, um lugar que te faz bem. O que você curte? Se preferir, a Respiração guiada do menu também ajuda a dar uma pausa na cabeça.',
      'Tudo bem querer pensar em outra coisa. Me conta algo de que você gosta, pode ser qualquer coisa, e vamos conversando sem pressa.',
    ],
  },
  {
    nome: 'elogio_site',
    peso: 22,
    espelhar: false,
    palavras: [
      'parabens pelo site', 'gostei do site', 'site bonito', 'site legal', 'projeto lindo', 'projeto bonito', 'projeto incrivel',
      'projeto legal', 'ideia legal', 'parabens pelo projeto', 'muito bom o projeto', 'gostei do projeto', 'que legal o site',
      'trabalho lindo', 'trabalho incrivel', 'parabens',
    ],
    respostas: [
      'Muito obrigado(a)! O SafeConnection foi feito com muito cuidado para acolher quem precisa de apoio. Se tiver alguma sugestão, pode contar também. E você, como está se sentindo hoje?',
    ],
  },
  {
    nome: 'ajuda_site',
    peso: 30,
    espelhar: false,
    palavras: [
      'como uso o site', 'como usar o site', 'como funciona o chat', 'como agendo', 'tem aplicativo', 'tem app', 'baixar o app',
      'onde vejo minhas consultas', 'como cancelo', 'como cancelar consulta', 'como altero minha senha', 'como trocar senha',
      'como excluir minha conta', 'como apago minha conta', 'onde ficam os lembretes', 'como criar lembrete', 'como ver notificacoes',
      'tem versao em ingles', 'tem em ingles', 'tem em espanhol', 'muda o idioma', 'trocar idioma', 'como mudar a fonte',
      'aumentar a letra', 'aumentar a fonte', 'alto contraste', 'letra pequena', 'letra muito pequena', 'nao consigo ler',
    ],
    respostas: [
      'No menu de cima você encontra: Início, Chat, Agendar, Lembretes, Artigos e Privacidade. As suas consultas ficam em "Minhas consultas", e para editar seus dados ou trocar a senha é só clicar no seu nome. O botão redondo no canto inferior direito aumenta a letra e liga o alto contraste. A Respiração guiada está no menu inicial. O que você está procurando?',
      'Posso te orientar: para marcar uma consulta, use a aba Agendar. Para cancelar ou avaliar, vá em "Minhas consultas". Lembretes e notificações têm suas próprias abas. E o botão de acessibilidade (canto inferior direito) muda o tamanho da letra e o contraste. Falta algo?',
    ],
  },
  {
    nome: 'criadores',
    peso: 30,
    espelhar: false,
    palavras: [
      'quem criou', 'quem fez esse site', 'quem fez o site', 'quem desenvolveu', 'quem programou', 'quem sao os criadores',
      'quem sao os desenvolvedores', 'de quem e esse site', 'de quem e o projeto', 'quem esta por tras',
    ],
    respostas: [
      'O SafeConnection é um projeto acadêmico (TCC), criado por estudantes, inspirado no trabalho de apoio emocional do CVV. Ele é uma demonstração e não substitui atendimento profissional. Se tiver algo pesando em você agora, pode me contar.',
    ],
  },
  {
    nome: 'cvv_info',
    peso: 30,
    espelhar: false,
    palavras: [
      'o que e o cvv', 'o que e cvv', 'telefone do cvv', 'numero do cvv', 'qual o numero do cvv', 'ligar para o cvv', 'como ligar pro cvv',
      'cvv funciona', 'cvv e gratuito', 'cvv 188', '188', 'telefone de ajuda', 'numero de ajuda', 'numero pra ligar', 'tem telefone',
      'posso ligar',
    ],
    respostas: [
      'O CVV (Centro de Valorização da Vida) oferece apoio emocional gratuito e sigiloso, 24 horas por dia, pelo telefone 188, por chat e e-mail no site cvv.org.br. Em risco imediato, ligue 192 (SAMU) ou 190. Aqui no site, o cartão de ajuda urgente do menu leva ao site do CVV, e a Ligação 24h abre uma sala por vídeo.',
    ],
  },
  {
    nome: 'impotencia',
    emocao: true,
    peso: 15,
    max_palavras: 6,
    espelhar: false,
    palavras: ['nao consigo', 'nao da', 'nao tenho forca', 'nao sei se consigo', 'nao aguento', 'nao posso mais'],
    respostas: [
      'Parece que está muito difícil agora. Não precisa dar conta de tudo. O que seria possível, mesmo que um passo bem pequeno?',
      'Estou aqui com você. Quando parece que não dá, vale ir em partes: respirar, beber água, e me contar o que está mais pesado.',
    ],
  },
];

// ==============================================================
// AMPLIAÇÃO DAS CATEGORIAS QUE JÁ EXISTIAM
// ==============================================================
const ampliar = {
  risco: {
    remover_palavras: ['me machucar', 'me cortar', 'automutil'],
    palavras: [
      'vou me matar', 'vou acabar com minha vida', 'cansei de viver', 'nao quero mais estar aqui', 'nao quero estar aqui',
      'queria dormir pra sempre', 'dormir pra sempre', 'estou pensando em acabar com tudo', 'pensando em me matar', 'penso em me matar',
      'pensei em me matar', 'plano para morrer', 'plano pra morrer', 'nao aguento mais viver assim', 'vou pular da ponte',
      'vou pular do predio', 'vou me jogar da', 'vou me jogar na frente', 'carta de despedida', 'deixar uma carta', 'nao faco falta',
      'ninguem vai sentir minha falta', 'mundo seria melhor sem mim', 'seria melhor se eu nao existisse', 'pra que viver',
      'nao tenho porque viver', 'nao ha razao pra viver', 'nao tem saida pra mim', 'ja tentei me matar', 'tentei suicidio',
      'tentei me suicidar', 'quero acabar com a minha vida', 'quero me matar', 'queria me matar', 'me suicidar', 'me suicido',
      'vontade de morrer', 'quero sumir pra sempre', 'desaparecer pra sempre', 'nao quero existir', 'nao aguento mais a vida',
      'a vida nao vale', 'a vida nao tem sentido', 'prefiro estar morto', 'prefiro estar morta', 'melhor morrer', 'queria estar morto',
      'queria estar morta', 'cansad de viver', 'nao quero acordar amanha',
    ],
    respostas: [
      'Obrigado(a) por confiar isso a mim. O que você sente é real e sua vida importa. Por favor, procure agora o CVV pelo 188 (gratuito, sigiloso, 24 horas) ou o cartão de ajuda urgente do menu. Se houver risco imediato, ligue 192 (SAMU) ou 190, e avise alguém de confiança que esteja perto. Eu continuo aqui com você. Você está em um lugar seguro agora?',
      'Sinto muito que você esteja com tanta dor. Você não precisa enfrentar isso sozinho(a). Ligue agora para o CVV, 188, ou acesse cvv.org.br para conversar por chat. Em perigo imediato, 192 ou 190. Pode me contar o que aconteceu? Estou ouvindo, sem julgamento.',
      'Fico feliz que você tenha me contado, isso foi corajoso. Quero que você fique em segurança: se puder, afaste-se de qualquer coisa que possa te machucar e fique perto de alguém. O CVV (188) atende 24 horas e eu estou aqui. Há alguém com você agora?',
    ],
    so_voluntario: [
      'Eu estou aqui com você, e me importo com o que você está sentindo. Antes de tudo: você está em segurança agora? Por favor, ligue 188 (CVV), que atende 24 horas, e se houver perigo imediato, 192 ou 190. Eu não saio daqui.',
    ],
  },
  violencia: {
    remover_palavras: ['assedio', 'assediad'],
    palavras: [
      'me assedia', 'me assediou', 'estou sendo assediad', 'sofro assedio', 'sofri assedio',
      'meu marido me bate', 'meu namorado me bate', 'meu pai bate em mim', 'minha mae bate em mim', 'apanhei', 'me espancou', 'me agrediu',
      'agressao fisica', 'me ameacou de morte', 'ameaca de morte', 'tenho medo dele', 'tenho medo dela', 'tenho medo do meu marido',
      'me tranca', 'carcere', 'me persegue', 'stalker', 'perseguicao', 'bateu em mim', 'me bateu',
    ],
    respostas: [
      'Sinto muito que você esteja passando por isso. Ninguém merece ser machucado, e a culpa não é sua. Se estiver em perigo agora, ligue 190. Mulheres podem ligar para o 180, e o 100 atende denúncias de violações de direitos. Você está em um lugar seguro neste momento?',
    ],
  },
  ataque_panico: {
    palavras: [
      'ataque de panico', 'sindrome do panico', 'transtorno do panico', 'sinto que vou morrer', 'acho que vou morrer', 'vou desmaiar',
      'formigamento', 'tontura forte', 'coracao disparado', 'sensacao de morte', 'estou tendo uma crise', 'estou em crise',
    ],
    respostas: [
      'Você não está sozinho(a), estou aqui. Um ataque de pânico é assustador, mas passa, geralmente em poucos minutos, e não é perigoso por si só. Vamos respirar juntos: inspire pelo nariz contando até 4, segure 4 e solte devagar contando até 6. Repita algumas vezes. Me diga como você está agora.',
      'Tente ancorar no presente: sinta os pés no chão, olhe ao redor e nomeie 5 coisas que você vê, 4 que consegue tocar e 3 que escuta. O corpo reage como se houvesse perigo, mas você está seguro(a). Se estiver com dor forte no peito ou algo diferente do seu normal, ligue 192, é sempre melhor ser avaliado(a).',
      'Isso que você sente tem nome, é uma crise de ansiedade ou pânico, e vai baixar. Afrouxe a roupa, solte os ombros e faça uma respiração lenta e longa. Você não está enlouquecendo e não vai morrer disso. Estou aqui com você. Como está o seu corpo agora?',
    ],
    so_voluntario: [
      'Estou com você. Vamos fazer juntas: respira pelo nariz contando até 4, segura, e solta pela boca contando até 6. Sinta os pés no chão. Isso vai passar. Pode ir me contando como você está.',
    ],
  },
  es_robo: {
    palavras: [
      'chatgpt', 'chat gpt', 'voce usa ia', 'voce e uma maquina', 'e uma maquina', 'voce e programad', 'robo de verdade', 'tem alguem real',
      'tem gente de verdade',
    ],
    so_bot: [
      'Sou um assistente virtual com respostas preparadas pela equipe do projeto, não uso inteligência artificial externa. Estou aqui para te acolher enquanto conectamos um voluntário. Quer me contar como você está?',
    ],
  },
  sobre_voluntario: {
    palavras: [
      'voce tem formacao', 'e voluntaria de verdade', 'e voluntaria mesmo', 'voce e profissional', 'voce ganha pra isso', 'voce e paga',
      'voce e pago', 'por que voce e voluntaria', 'por que voce faz isso', 'voce trabalha aqui',
    ],
    so_bot: [
      'Sou um assistente virtual. Os voluntários do SafeConnection são pessoas dispostas a ouvir e acolher, sem julgamento, e não substituem psicólogos ou psiquiatras. Se quiser, posso te conectar com um.',
    ],
    so_voluntario: [
      'Sou voluntária do SafeConnection: meu papel é te ouvir e acolher, sem julgamento. Não sou psicóloga, então não faço diagnóstico nem tratamento, mas estou aqui com atenção total. Como você está agora?',
    ],
  },
  demora: {
    palavras: [
      'estou esperando', 'to esperando', 'esperando faz tempo', 'quanto falta', 'cade voce', 'voce esta ai', 'ainda esta ai',
      'tem alguem ai', 'ninguem responde',
    ],
    so_voluntario: [
      'Desculpa, estou aqui sim! Obrigada por esperar. Pode falar, estou com toda a atenção em você.',
      'Estou aqui, não sumi. Me conta com calma o que está acontecendo.',
    ],
    so_bot: [
      'Estamos conectando você a um voluntário, não deve demorar. Se quiser, pode ir me contando como está.',
    ],
  },
  mal_estar: {
    remover_palavras: ['tô mal'],
    palavras: [
      'me sinto horrivel', 'me sinto pessim', 'dia horrivel', 'dia ruim', 'semana horrivel', 'semana ruim', 'ando mal', 'ando pra baixo',
      'estou pra baixo', 'to pra baixo', 'nao ando bem', 'nao estou conseguindo ficar bem', 'tudo esta ruim', 'tudo ruim',
      'a vida esta dificil', 'a vida ta dificil', 'momento dificil', 'fase ruim', 'fase dificil', 'passando por um momento dificil',
    ],
    respostas: [
      'Sinto muito que você esteja nesse momento difícil. Você fez bem em vir conversar. O que tem pesado mais?',
      'Dias ruins cansam, principalmente quando se acumulam. Estou aqui para te ouvir, no seu ritmo. Quer me contar o que aconteceu?',
      'Obrigado(a) por dizer como você está de verdade. Isso importa. Existe algo específico que desencadeou isso, ou é uma sensação mais geral?',
      'Estou ouvindo, e você não precisa explicar tudo de uma vez. Por onde você gostaria de começar?',
    ],
    so_voluntario: [
      'Estou aqui com você. Fico feliz que tenha vindo conversar. Pode me contar do seu jeito, sem pressa.',
      'Imagino como deve estar sendo pesado. Eu te escuto. O que mais tem doído nesses dias?',
    ],
  },
  tristeza: {
    palavras: [
      'chorar', 'chorei', 'lagrimas', 'vontade de chorar', 'choro facil', 'choro sem motivo', 'choro toda hora', 'choro por tudo',
      'coracao pesado', 'coracao partido', 'coracao quebrado', 'dor emocional', 'dor na alma', 'estou sofrendo', 'sofrendo muito',
      'sofrimento', 'depressivo', 'depressiva', 'fundo do poco', 'no fundo do poco', 'desanimo', 'abatid', 'infeliz',
      'nao sou feliz', 'nao consigo ser feliz', 'tristeza profunda',
    ],
    respostas: [
      'Sinto muito que a tristeza esteja tão grande. Chorar também é uma forma de cuidar do que dói. Quer me contar o que está por trás disso?',
      'A tristeza profunda é cansativa, e você não precisa carregar isso em silêncio. Há quanto tempo você está se sentindo assim?',
      'Sinto que seu coração está pesado. Estou aqui, e podemos ir devagar. O que mais machuca neste momento?',
      'Sofrer assim não é fraqueza, é humano. Se quiser, me conta o que aconteceu, ou como foram seus últimos dias.',
      'Ser infeliz por muito tempo desgasta. Você merece ser ouvido(a) e cuidado(a). Quer me contar o que você gostaria que fosse diferente?',
      'A tristeza às vezes vem em ondas. Respirar, beber água e se permitir sentir ajudam um pouco. O que você precisa agora: desabafar ou só companhia?',
      'Obrigado(a) por confiar a sua dor a mim. Você não está sozinho(a). Desde quando você sente isso?',
    ],
    so_voluntario: [
      'Eu estou aqui, bem pertinho. Pode chorar, pode desabafar, não tenho pressa. O que está doendo mais?',
      'Que bom que você se permitiu falar. Imagino o quanto isso pesa. Quer me contar desde o começo?',
      'Eu te escuto, sem julgamento nenhum. Fica à vontade para falar do jeito que vier.',
    ],
  },
  ansiedade: {
    palavras: [
      'angustia', 'angustiad', 'aperto no peito', 'no na garganta', 'nao consigo relaxar', 'tenso', 'tensao', 'mente acelerada',
      'pensamentos correndo', 'coracao acelerado', 'estou nervos', 'nervosismo', 'ansiedade generalizada', 'preocupacao demais',
      'me preocupo demais', 'me preocupo com tudo', 'cabeca a mil', 'nao consigo parar de me preocupar', 'frio na barriga',
      'suor frio', 'maos suando', 'tremor', 'tremendo', 'nervoso demais', 'estou em panico', 'ansiedade de manha', 'ansiedade a noite',
      'acordo ansios', 'ansiedade constante', 'sempre ansios', 'inquietacao', 'agitad', 'nao paro quieto',
    ],
    respostas: [
      'A ansiedade pode parecer enorme, mas ela costuma subir, chegar ao pico e baixar. Respirar devagar ajuda: inspira contando até 4 e solta contando até 6. Quer me contar o que está deixando você assim?',
      'Sinto muito que a angústia esteja tão forte. O corpo realmente sente: aperto no peito, coração acelerado, nó na garganta. Você não está sozinho(a). Quando isso começou?',
      'Ficar sempre em alerta é exaustivo. Você merece alívio. O que você sente que mais alimenta essa preocupação hoje?',
      'Entendo, a mente acelerada cansa. Que tal pausar um instante: sentir os pés no chão, soltar os ombros e respirar fundo? Depois, me conta o que mais te preocupa.',
      'A ansiedade mente um pouco: ela faz tudo parecer urgente e perigoso. Uma coisa de cada vez. Qual é a preocupação número um agora?',
      'Isso que você descreve é muito comum e tem tratamento. Falar sobre o que sente já ajuda. Se quiser, também podemos ver como buscar um psicólogo na aba Agendar. O que você mais gostaria de aliviar agora?',
      'O corpo e a mente andam juntos, e a ansiedade se manifesta nos dois. Vale cuidar do sono, da alimentação e de pausas. Como estão essas partes na sua rotina?',
      'Estou aqui com você. A ansiedade passa, e você já sobreviveu a todas as crises anteriores. Quer tentar uma técnica de respiração juntos?',
    ],
    so_voluntario: [
      'Estou com você nisso. Vamos devagar: respira comigo, inspira contando até 4 e solta contando até 6. Depois você me conta o que está acontecendo.',
      'Imagino o quanto essa ansiedade desgasta. Pode desabafar, eu escuto. O que está pesando mais agora?',
      'Você não precisa dar conta de tudo agora. Uma coisa de cada vez. Qual preocupação está mais forte neste momento?',
    ],
  },
  solidao: {
    palavras: [
      'ninguem me ama', 'ninguem gosta de mim', 'ninguem me quer', 'nao tenho com quem conversar', 'nao tenho com quem falar',
      'nao tenho amigos', 'nao tenho ninguem pra conversar', 'me sinto invisivel', 'me sinto deslocad', 'nao pertenco', 'nao me encaixo',
      'sozinho no mundo', 'sozinha no mundo', 'sozinho mesmo cercado', 'sozinha mesmo cercada', 'mesmo com gente', 'cercado de pessoas',
      'solidao', 'solitari', 'abandono', 'ninguem se importa comigo', 'ninguem percebe', 'ninguem nota', 'ninguem me entende de verdade',
    ],
    respostas: [
      'Sinto muito que você esteja se sentindo tão sozinho(a). Essa dor é real, e você merece ser visto(a) e ouvido(a). Estou aqui agora. Quer me contar há quanto tempo você se sente assim?',
      'A sensação de não pertencer pesa muito, às vezes mais ainda quando há gente por perto. Você não é um peso. O que você mais gostaria de ter em termos de companhia ou de apoio?',
      'Se sentir invisível machuca profundamente. Eu estou aqui e quero te ouvir. Pode me contar sobre você, do que gosta, o que tem vivido?',
      'Quando parece que ninguém se importa, a solidão engana a gente, mas não é o fim da história. Existem pessoas e espaços onde você pode ser acolhido(a). Quer pensar nisso juntos?',
      'A solidão não diz que você é pouco, diz que você precisa de conexão, e isso é humano. Tem alguém, mesmo distante, com quem você gostaria de reconectar?',
      'Eu entendo. Mesmo cercado(a) de pessoas, dá para se sentir sozinho(a). Por aqui, você tem espaço para falar. O que você gostaria que as pessoas entendessem sobre você?',
    ],
    so_voluntario: [
      'Eu estou aqui com você agora, e isso conta. Você não está sozinha nesta conversa. Pode me contar do seu jeito.',
      'Fico feliz que você tenha vindo falar. Você importa. Quer me contar como a solidão tem aparecido no seu dia a dia?',
    ],
  },
  medo: {
    palavras: [
      'tenho medo de tudo', 'tenho medo do que pode acontecer', 'receio', 'pavor', 'assombrad', 'preocupado com o futuro',
      'preocupada com o futuro', 'medo do que vem', 'medo de perder', 'tenho medo de perder', 'medo de ficar sozinh', 'medo de morrer',
    ],
    respostas: [
      'O medo é uma forma de o corpo tentar nos proteger, mas às vezes ele fica maior do que o perigo real. O que exatamente você teme que aconteça?',
      'Entendo, o medo cansa. Você não precisa enfrentá-lo sozinho(a). Que parte dele pesa mais: o que pode acontecer ou o não saber o que vai acontecer?',
      'Sinto que isso te assusta bastante. Vamos olhar para ele juntos, no seu ritmo. Como é esse medo no seu corpo?',
      'Ter medo é humano. Colocar em palavras já diminui um pouco o tamanho dele. Quer me contar mais?',
    ],
  },
  raiva: {
    palavras: [
      'odio', 'revolta', 'indignad', 'estou com raiva de mim', 'raiva de mim mesm', 'raiva do mundo', 'vontade de gritar',
      'vontade de quebrar tudo', 'estou puto', 'estou puta', 'to puto', 'to puta', 'cansad dessa gente',
    ],
    respostas: [
      'A raiva costuma esconder dor, cansaço ou injustiça. Ela é válida. O que aconteceu para você se sentir assim?',
      'Sinto que você está carregando muita raiva. Antes de tudo, respirar fundo e beber água ajudam a baixar a intensidade. Depois, quer me contar o que te deixou assim?',
      'Faz sentido sentir raiva diante do que você viveu. O importante é ter um espaço para colocar isso para fora sem se machucar nem machucar ninguém. Pode falar aqui.',
    ],
  },
  exaustao: {
    palavras: [
      'exausto', 'exausta', 'mentalmente cansad', 'cansaco mental', 'cansaco emocional', 'cansad de tudo', 'cansad de fingir',
      'cansad de ser forte', 'nao tenho mais energia', 'bateria acabou', 'sem pique', 'sem disposicao', 'sem disposicao pra nada',
      'sono o dia todo',
    ],
    respostas: [
      'Esse cansaço emocional é de quem aguentou muito por muito tempo. Você tem direito de parar um pouco. O que você mais precisa agora: descanso, apoio ou alguém para ouvir?',
      'Estar cansado(a) de fingir que está bem é muito pesado. Aqui você não precisa fingir. Quer me contar como realmente está?',
      'Quando a bateria acaba, não é frescura, é limite. Que pequenas pausas seriam possíveis hoje, mesmo que de cinco minutos?',
      'Cansar de ser forte o tempo todo acontece. Você pode se permitir não estar bem. O que tem consumido mais a sua energia?',
    ],
  },
  familia: {
    palavras: [
      'meus pais brigam', 'meus pais se separaram', 'pais separados', 'meu pai bebe', 'minha mae bebe', 'pressao da familia',
      'familia nao me entende', 'minha familia nao me aceita', 'briguei com meus pais', 'briguei com minha mae', 'briguei com meu pai',
      'casa e um inferno', 'ambiente pesado em casa', 'nao me sinto bem em casa', 'fugir de casa', 'meus pais nao me escutam',
      'meus pais nao me entendem', 'meus pais nao aceitam', 'me comparam com meu irmao',
    ],
    respostas: [
      'Quando o conflito é dentro de casa, parece que não há para onde ir. Isso machuca muito. Quer me contar o que tem acontecido?',
      'Sinto muito pela situação com a sua família. Elas importam muito para a gente, e por isso as brigas doem tanto. Como você está lidando com isso?',
      'Se sentir incompreendido(a) pela família é muito solitário. Seus sentimentos são válidos. O que você gostaria que eles entendessem?',
      'Ambientes pesados em casa desgastam muito. Você tem algum lugar ou alguém com quem se sente mais tranquilo(a)? Quer me contar mais sobre isso?',
      'Conflitos familiares mexem com tudo, inclusive a autoestima. Você não é responsável por tudo o que acontece em casa. Como você tem se sentido?',
    ],
    so_voluntario: [
      'Imagino o quanto isso pesa, justamente com quem deveria ser sua base. Eu te escuto. O que aconteceu em casa?',
    ],
  },
  relacionamento: {
    palavras: [
      'briga com meu namorado', 'briga com minha namorada', 'discussao com meu parceiro', 'minha parceira', 'meu parceiro',
      'nao sei se amo', 'nao sei se continuo', 'quero terminar', 'pensando em terminar', 'vou terminar', 'terminei ontem',
      'sozinh no amor', 'traido', 'traida', 'corno', 'chifre', 'dependencia emocional', 'dependente emocional',
      'nao consigo ficar sem ele', 'nao consigo ficar sem ela', 'relacao a distancia', 'brigamos', 'discutimos',
    ],
    respostas: [
      'Relacionamentos mexem com a gente de um jeito muito profundo. Sinto muito pelo que você está passando. Quer me contar o que aconteceu?',
      'Ficar em dúvida sobre continuar ou terminar é muito desgastante. Não precisa ter resposta agora. O que você sente que é o mais importante para você nessa relação?',
      'Ser traído(a) machuca muito, a confiança e a autoestima. Sinto muito. Como você está lidando com isso?',
      'Sentir que não consegue ficar sem alguém pode ser um sinal de dependência emocional, e isso merece cuidado. Podemos conversar sobre como é essa relação. Quer me contar?',
    ],
  },
  amizade: {
    palavras: [
      'perdi um amigo', 'perdi minha melhor amiga', 'amigos me abandonaram', 'me deixaram de fora', 'nao me convidaram',
      'ninguem me chama pra sair', 'amigos falsos', 'amizade acabou', 'briguei com minha melhor amiga', 'traicao de amigo',
    ],
    respostas: [
      'Perder uma amizade dói quase como um término, porque envolve confiança e história. Sinto muito. Quer me contar o que aconteceu?',
      'Se sentir deixado(a) de lado pelos amigos machuca. Isso não diz nada sobre o seu valor. Como você tem se sentido?',
    ],
  },
  escola_trabalho: {
    palavras: [
      'nota baixa', 'tirei nota baixa', 'vou reprovar', 'pressao dos pais pra passar', 'cursinho', 'meu professor', 'minha professora',
      'meu coordenador', 'colega de trabalho', 'colega de classe', 'gestor', 'meu gerente', 'cobranca no trabalho', 'pressao no trabalho',
      'clima ruim no trabalho', 'trabalho toxico', 'ambiente toxico',
    ],
    respostas: [
      'A pressão nos estudos ou no trabalho pode virar um peso enorme, e isso afeta a saúde emocional. Quer me contar o que está mais difícil?',
      'Ambientes de cobrança constante desgastam. Você não precisa provar seu valor o tempo todo. Como você tem lidado com essa pressão?',
      'Entendo, isso ocupa a cabeça o dia inteiro. Dividir o problema em partes menores e conversar sobre ele ajuda. O que mais te incomoda hoje?',
    ],
  },
  autoestima: {
    palavras: [
      'nao sou suficiente', 'nao sou boa o suficiente', 'nao sou bom o suficiente', 'nao mereco', 'nao mereco ser feliz', 'nao sou digno',
      'sou um desastre', 'me detesto', 'nao me suporto', 'nao me aceito', 'odeio quem eu sou', 'nao tenho valor', 'sou feio', 'sou feia',
      'ninguem me acha bonit', 'sou chat', 'sou um incomodo', 'sou incomodo', 'atrapalho todo mundo', 'sou estranho', 'sou estranha',
      'sou diferente de todo mundo',
    ],
    respostas: [
      'Esses pensamentos sobre você mesmo(a) são muito dolorosos, mas nem sempre são verdadeiros: muitas vezes são o reflexo do cansaço e da dor. Você tem valor, independente do que a mente diz agora. De onde você acha que vem essa visão de si?',
      'Sinto muito que você se trate com tanta dureza. Se um amigo estivesse no seu lugar, o que você diria a ele? Às vezes merecemos a mesma gentileza.',
      'Você não é um incômodo, e sua presença importa. Quer me contar o que fez você se sentir assim?',
      'Não se achar suficiente é uma dor profunda, e merece cuidado. Um psicólogo pode ajudar bastante com isso. Enquanto isso, o que você já fez na vida de que se orgulha, mesmo que pouco?',
    ],
  },
  bullying: {
    remover_palavras: ['me humilha'],
    palavras: [
      'me zoam na escola', 'me chamam de', 'meus colegas me odeiam', 'me batem na escola', 'perfil falso me', 'riem de mim na escola',
      'ninguem senta comigo', 'me isolam na escola',
    ],
    respostas: [
      'Isso é bullying, e não é culpa sua. Ser humilhado(a) todos os dias machuca de verdade. Se possível, conte para um adulto de confiança ou para a coordenação da escola. Quer me contar como tem sido?',
    ],
  },
  imagem_corporal: {
    palavras: [
      'estou acima do peso', 'estou muito gord', 'me acho gord', 'me acho magr', 'odeio meu corpo', 'espelho', 'nao consigo me olhar no espelho',
      'corpo perfeito', 'dieta', 'dietas', 'emagrecer', 'emagrecimento',
    ],
    respostas: [
      'Não vou entrar em números nem em dicas de dieta, mas quero ouvir como você se sente em relação ao seu corpo. Essa relação pode doer muito. Há quanto tempo isso te incomoda?',
      'Sentir desconforto com a própria imagem é muito comum, e machuca. Você é muito mais que a sua aparência. Quer me contar como tem sido?',
    ],
  },
  alimentacao: {
    palavras: [
      'anorexia', 'bulimia', 'compulsao alimentar', 'compulsao', 'como pouco', 'como demais', 'nao tenho fome', 'perdi o apetite',
      'sem apetite', 'pulo refeicoes', 'passo fome', 'me forco a vomitar', 'vomito depois de comer', 'contar calorias',
      'medo de engordar', 'tenho medo de engordar',
    ],
    respostas: [
      'Obrigado(a) por confiar isso a mim. Uma relação difícil com a comida costuma esconder muito sofrimento e merece acompanhamento profissional, com psicólogo e médico. Não vou falar de números nem de dietas. Quer me contar como tem sido essa relação para você?',
      'Sinto muito que a comida esteja sendo uma fonte de angústia. Você não precisa enfrentar isso sozinho(a), e há tratamento. Dá para começar marcando com um profissional na aba Agendar. Como você está se sentindo?',
    ],
    so_voluntario: [
      'Fico feliz que você tenha me contado. Não vou te julgar. Quero te ouvir sobre isso, e depois a gente pensa em como você pode buscar acompanhamento. Como você tem se sentido?',
    ],
  },
  sono: {
    palavras: [
      'nao durmo', 'durmo pouco', 'durmo muito', 'acordo de madrugada', 'acordo varias vezes', 'sono ruim', 'sono leve',
      'sono desregulado', 'dormir de dia', 'virei a noite', 'virando a noite', 'noites em claro', 'nao consigo pegar no sono',
      'demoro pra dormir', 'terror noturno', 'paralisia do sono',
    ],
    respostas: [
      'Dormir mal desgasta o corpo e as emoções, e muitas vezes anda junto com ansiedade e tristeza. Quer me contar como tem sido suas noites e o que passa pela sua cabeça antes de dormir?',
      'Sinto muito pelas noites difíceis. Se isso dura semanas, vale conversar com um médico ou psicólogo. Enquanto isso, a Respiração guiada do menu pode ajudar a desacelerar. Há quanto tempo você está assim?',
      'O sono desregulado é um sinal de que algo precisa de atenção. O que costuma ocupar sua mente na hora de dormir?',
      'Acordar no meio da madrugada com a cabeça acelerada é muito comum. Quer me contar o que tem passado por aí?',
    ],
  },
  luto: {
    remover_palavras: ['saudade', 'saudade dele', 'saudade dela'],
    palavras: [
      'minha mae morreu', 'meu pai morreu', 'meu avo morreu', 'minha avo morreu', 'meu irmao morreu', 'minha irma morreu',
      'meu filho morreu', 'minha filha morreu', 'meu amigo morreu', 'minha amiga morreu', 'meu marido morreu', 'minha esposa morreu',
      'nao superei a morte', 'nao supero a perda', 'perda de um ente querido', 'ente querido', 'morte da minha mae', 'morte do meu pai',
      'morte do meu avo', 'morte da minha avo', 'morte do meu irmao', 'morte de um amigo', 'velando', 'sepultamento', 'cemiterio',
      'missa de setimo dia', 'aniversario de morte', 'data da morte',
    ],
    respostas: [
      'Sinto muito pela sua perda. A dor do luto não tem prazo nem forma certa, e você pode sentir tudo: tristeza, raiva, vazio. Quer me contar sobre essa pessoa?',
      'Perder alguém que amamos é uma das dores mais fortes que existem. Você não precisa ser forte agora. Como você tem passado os dias?',
      'Seu luto merece espaço. Falar sobre quem se foi ajuda a manter o vínculo vivo. Que lembrança você tem dele(a) que gostaria de compartilhar?',
    ],
    so_voluntario: [
      'Sinto muito, de verdade. Eu estou aqui para te ouvir, no seu tempo. Como ele(a) era?',
    ],
  },
  estresse: {
    palavras: [
      'muita pressao', 'tudo ao mesmo tempo', 'muita coisa acontecendo', 'nao tenho tempo', 'correria', 'vida corrida', 'prazo', 'prazos',
      'deadline', 'cobranca', 'muitas responsabilidades', 'responsabilidade demais', 'nao dou conta de tudo', 'acumulando',
    ],
    respostas: [
      'Quando tudo se acumula, é normal sentir que não dá conta. Vale escolher uma coisa de cada vez. O que é mais urgente na sua lista hoje?',
      'Pressão constante cansa o corpo e a mente. Respirar fundo e fazer pausas curtas ajudam. Quer me contar o que está pesando mais?',
    ],
  },
  financeiro: {
    palavras: [
      'endividad', 'nome sujo', 'nome negativado', 'negativad', 'serasa', 'cartao estourado', 'cartao de credito estourado',
      'emprestimo', 'nao consigo pagar as contas', 'aluguel atrasado', 'passando necessidade', 'passando fome', 'sem comida',
      'sem dinheiro pra comer', 'falta dinheiro', 'crise financeira',
    ],
    respostas: [
      'Dívidas e falta de dinheiro pesam muito, na cabeça e no corpo, e dão vergonha, mas é um problema que muita gente enfrenta e tem saída. Quer me contar a situação? Se estiver faltando comida, o CRAS da sua cidade oferece apoio gratuito.',
      'Sinto muito pela pressão financeira. Organizar uma lista de dívidas e conversar com os credores costuma abrir caminhos. Como você está lidando emocionalmente com isso?',
    ],
  },
  saude: {
    palavras: [
      'minha saude esta ruim', 'estou fazendo exames', 'resultado do exame', 'estou com medo do resultado', 'consulta medica', 'cirurgia',
      'preocupado com minha saude', 'preocupada com minha saude', 'hipocondria',
    ],
    respostas: [
      'Preocupações com a saúde mexem muito com o emocional. Sinto muito. Quer me contar o que está acontecendo?',
      'Esperar por exames ou resultados é angustiante. Você não precisa passar por isso sozinho(a). Como você está se sentindo?',
    ],
  },
  futuro: {
    palavras: [
      'nao sei o que quero da vida', 'nao sei o que quero ser', 'nao sei que carreira seguir', 'nao sei qual curso escolher', 'indecis',
      'decisao dificil', 'escolher uma faculdade', 'escolher profissao', 'medo de nao dar certo', 'medo do fracasso', 'medo de falhar',
      'e se der errado', 'e se eu falhar', 'nao vou conseguir nada na vida',
    ],
    respostas: [
      'Sentir incerteza sobre o rumo da vida é muito comum, principalmente em fases de escolha. Não precisa decidir tudo agora. O que você gosta de fazer, ou o que te dá curiosidade?',
      'O medo de dar errado paralisa, mas errar faz parte de qualquer caminho. Se você pudesse escolher sem medo, o que você tentaria?',
    ],
  },
  perfeccionismo: {
    palavras: [
      'nunca esta bom', 'nunca e suficiente', 'exigente demais', 'me cobro demais', 'autocobranca', 'cobranca excessiva', 'medo de errar',
    ],
    respostas: [
      'Se cobrar tanto cansa muito, e ninguém consegue ser perfeito o tempo todo. Errar faz parte de aprender. De onde você acha que vem essa exigência?',
    ],
  },
  social: {
    palavras: [
      'fobia social', 'medo de conversar', 'medo de falar com pessoas', 'nao sei conversar', 'nao sei puxar assunto', 'trava quando falo',
      'fico mudo', 'fico muda', 'suo quando falo', 'rosto vermelho', 'evito eventos', 'evito festas', 'evito reunioes', 'nao vou em festas',
      'medo do que pensam de mim', 'medo de passar vergonha',
    ],
    respostas: [
      'Situações sociais assustam muita gente, e não é um defeito seu. Começar com pequenos passos, em ambientes seguros, ajuda. O que costuma acontecer com você nesses momentos?',
      'Entendo que seja desconfortável. Preparar uma ou duas frases de abertura e respirar fundo antes ajudam. Um psicólogo também pode ajudar muito com isso. Quer me contar mais?',
    ],
  },
  culpa: {
    palavras: [
      'me culpo', 'me sinto responsavel', 'a culpa e minha', 'erro meu', 'fiz algo errado', 'estraguei tudo', 'estraguei', 'nao me perdoo',
      'nao consigo me perdoar', 'perdao', 'magoei', 'machuquei alguem', 'fiz alguem sofrer',
    ],
    respostas: [
      'Carregar culpa pesa muito. Muitas vezes a gente assume mais responsabilidade do que realmente tem. Quer me contar o que aconteceu?',
      'Se perdoar é difícil, mas necessário para seguir. Errar não define quem você é. O que você sente que precisa reparar, se for o caso?',
    ],
  },
  decepcao: {
    palavras: [
      'me enganou', 'promessa quebrada', 'me deixou na mao', 'fui abandonad', 'me abandonou', 'me abandonaram', 'confiei em quem nao devia',
      'nao confio em ninguem', 'dificuldade de confiar', 'perdi a confianca', 'quebraram minha confianca', 'desilusao', 'desiludid',
      'frustrad', 'frustracao', 'esperava mais',
    ],
    respostas: [
      'Ser decepcionado(a) por alguém que a gente confiava machuca muito. É natural ficar desconfiado(a) depois. Quer me contar o que aconteceu?',
    ],
  },
  vicios: {
    palavras: ['bebendo escondido', 'escondo que bebo', 'perdi o controle', 'nao consigo me controlar com', 'fico viciad'],
    respostas: [
      'Obrigado(a) por confiar isso a mim. Perder o controle sobre um hábito assusta, e buscar ajuda é um passo corajoso. Quer me contar como isso tem sido?',
    ],
  },
  identidade: {
    peso: 40,
    palavras: [
      'sou gay e', 'sou lesbica e', 'sou bissexual e', 'sou trans e', 'tenho medo de contar que sou', 'medo de me assumir',
      'orientacao sexual', 'sou homossexual', 'sou queer', 'sou nao binario', 'nao binarie', 'minha identidade de genero', 'disforia',
      'transicao de genero', 'minha familia nao aceita quem eu sou', 'tenho medo de me assumir', 'assumir minha sexualidade',
      'dentro do armario', 'nao posso ser eu mesmo', 'nao posso ser eu mesma', 'escondendo quem eu sou', 'sou lgbt', 'lgbt', 'lgbtqia',
    ],
    respostas: [
      'Você merece ser quem é, com respeito e segurança. Esse é um espaço sem julgamento. O que tem sido mais difícil para você nisso?',
      'Obrigado(a) por confiar isso a mim. No seu tempo, e do seu jeito: quer me contar como você está se sentindo?',
    ],
  },
  fe: {
    palavras: [
      'perdi a fe', 'crise de fe', 'fe abalada', 'deus me abandonou', 'deus esta me punindo', 'castigo de deus', 'rezo mas nao adianta',
      'culpa religiosa', 'pecado', 'pecador', 'religiao me cobra', 'minha religiao', 'na igreja', 'espiritualidade', 'espiritual',
    ],
    respostas: [
      'A fé pode ser um grande apoio e, em fases difíceis, também pode ser questionada. Ambas as coisas são humanas. Como você tem se sentido em relação a isso?',
      'Sentir que a fé foi abalada ou carregar culpa religiosa é um peso. Aqui você pode falar à vontade, sem julgamento. Quer me contar mais?',
    ],
  },
  relato_vago: {
    palavras: [
      'aconteceu muita coisa', 'muita coisa na minha vida', 'aconteceu uma situacao', 'tive um problema', 'estou com um problema',
      'tenho um problema', 'tenho uma situacao', 'uma situacao dificil', 'passando por uma situacao', 'e complicado', 'e uma longa historia',
      'longa historia', 'e dificil explicar',
    ],
    respostas: [
      'Pode contar no seu tempo e do jeito que for mais fácil. Eu estou ouvindo. Por onde você gostaria de começar?',
      'Entendi que é algo complicado. Não precisa explicar tudo de uma vez: vamos por partes. O que aconteceu primeiro?',
    ],
  },
  pedido_ajuda: {
    palavras: [
      'preciso de conselho', 'preciso de uma opiniao', 'queria conversar', 'quero conversar', 'quero falar', 'queria falar',
      'posso desabafar', 'posso falar com voce', 'posso te contar', 'posso contar uma coisa', 'preciso falar com alguem',
      'quero contar uma coisa', 'tenho uma coisa pra contar', 'preciso contar',
    ],
    respostas: [
      'Claro que pode, estou aqui para te ouvir. Pode falar do jeito que quiser, sem pressa.',
      'Fico feliz que você tenha vindo. Pode contar o que quiser, eu te escuto com atenção.',
      'Pode falar. Aqui você não será julgado(a). Por onde você quer começar?',
    ],
  },
  o_que_fazer: {
    palavras: [
      'o que voce faria', 'o que voce sugere', 'me orienta', 'me da uma luz', 'estou perdid', 'qual o proximo passo', 'por onde comeco',
    ],
    respostas: [
      'Eu não sei qual é o melhor caminho por você, mas posso te ajudar a pensar. O que você sente que está pesando mais nessa decisão?',
      'Podemos olhar as opções juntos. Quais você está considerando, e o que cada uma te faz sentir?',
    ],
  },
  porque: {
    palavras: [
      'por que sinto isso', 'por que eu sinto', 'por que isso acontece comigo', 'por que comigo', 'sera que um dia passa', 'sera que vai melhorar',
    ],
    respostas: [
      'Essas perguntas são muito humanas. Nem sempre existe uma resposta clara, mas olhar para o que você vive pode trazer pistas. O que você acha que pode estar por trás disso?',
      'Sinto muito que você se faça essas perguntas. Muitas vezes, passar por momentos difíceis traz esse tipo de pergunta. Quer pensar sobre isso comigo?',
    ],
  },
  nao_sei_explicar: {
    palavras: ['nao sei como dizer', 'nao sei o que dizer', 'nao sei por onde comecar a falar', 'esta dificil falar'],
    respostas: [
      'Sem pressa. Pode começar por uma única palavra, ou por algo bem pequeno que você esteja sentindo agora.',
      'Tudo bem não ter as palavras. Quando quiser, comece por qualquer pedaço, e a gente vai encaixando juntos.',
    ],
  },
  nao_quer_falar: {
    palavras: ['nao estou a fim de falar', 'nao quero explicar', 'prefiro nao falar', 'nao quero contar'],
    respostas: [
      'Tudo bem, sem pressão. Eu fico aqui, e você fala só quando e se quiser. Podemos conversar de outra coisa, se preferir.',
    ],
  },
  esta_bem: {
    palavras: [
      'to otimo', 'tudo certo', 'tudo tranquilo', 'estou tranquil', 'to tranquil', 'estou de boa', 'to de boa', 'estou melhor', 'estou feliz',
      'to feliz', 'estou animad', 'to animad', 'estou alegre', 'hoje foi um bom dia', 'dia bom', 'estou em paz', 'me sinto bem',
      'me sinto em paz', 'me sinto leve',
    ],
    respostas: [
      'Que ótimo ouvir isso! Aproveite esse momento bom. Quer me contar o que está te fazendo bem?',
      'Fico feliz que você esteja bem. Se quiser, podemos conversar sobre o que trouxe você aqui hoje, mesmo assim.',
      'Que bom! Dias assim merecem ser notados. O que contribuiu para você se sentir assim?',
    ],
  },
  conquista: {
    palavras: [
      'passei no vestibular', 'passei no enem', 'consegui o emprego', 'fui contratad', 'tirei nota boa', 'tirei 10', 'dei o primeiro passo',
      'consegui sair de casa', 'consegui dormir', 'consegui conversar', 'estou orgulhos', 'orgulho de mim', 'venci', 'superei',
    ],
    respostas: [
      'Que conquista! Você merece comemorar, cada passo importa. Como você está se sentindo com isso?',
      'Parabéns! Dá orgulho ver você chegando lá. O que foi mais difícil nesse caminho?',
    ],
  },
  esperanca: {
    palavras: [
      'esta melhorando', 'vai passar', 'tenho esperanca', 'tenho fe que vai melhorar', 'acredito que vai melhorar', 'dias melhores',
      'estou me recuperando', 'estou aos poucos melhorando', 'um dia de cada vez', 'passo a passo', 'estou fazendo terapia',
      'voltei a sair', 'voltei a dormir', 'voltei a comer bem',
    ],
    respostas: [
      'Que bom ouvir isso! Um dia de cada vez é um ótimo jeito de seguir. O que tem ajudado você nessa melhora?',
      'Fico feliz com esses sinais de melhora, mesmo os pequenos. Eles importam muito. Como você está se sentindo?',
    ],
  },
  como_funciona: {
    palavras: ['como e o atendimento', 'como e feito o atendimento', 'quem atende', 'quem vai me atender', 'como funciona o apoio'],
    so_bot: [
      'Aqui você pode conversar por chat, ligar pelo Meet e agendar consultas com psicólogos e psiquiatras. O chat começa comigo e, quando você quiser, conecta com um voluntário. Sobre o que você gostaria de conversar?',
    ],
    so_voluntario: [
      'Aqui você pode conversar por chat, ligar pelo Meet e agendar consultas com psicólogos e psiquiatras. Eu sou voluntária e estou aqui para te ouvir e acolher. Sobre o que você gostaria de conversar?',
    ],
  },
  confidencialidade: {
    palavras: ['guardam minhas conversas', 'alguem le minhas mensagens', 'quem ve minhas mensagens', 'meus dados estao seguros', 'dados seguros'],
    respostas: [
      'Suas conversas são tratadas com confidencialidade e você pode excluir sua conta e seus dados a qualquer momento em "Minha conta". Pode ficar tranquilo(a) para falar.',
    ],
  },
  custo: {
    palavras: ['e caro', 'quanto e', 'tem valor', 'cobra', 'cobram'],
    respostas: [
      'O chat e a ligação de apoio emocional são gratuitos. As consultas com psicólogos e psiquiatras seguem a agenda e as condições de cada profissional.',
    ],
  },
  funcionamento: {
    palavras: ['atende hoje', 'atende de noite', 'atende no fim de semana', 'atende domingo', 'atende aos domingos', 'tem atendimento agora'],
    respostas: [
      'O apoio funciona 24 horas por dia, todos os dias, inclusive à noite, aos finais de semana e feriados.',
    ],
  },
  consulta_profissional: {
    palavras: [
      'preciso de um profissional', 'quero marcar com um profissional', 'quero consultar', 'psicologa disponivel', 'psiquiatra disponivel',
      'quero uma consulta', 'como marco consulta', 'quero marcar',
    ],
    respostas: [
      'Para marcar, é só ir na aba Agendar, escolher o profissional, o dia e o horário. As suas consultas ficam em "Minhas consultas". Quer que eu te ajude a escolher entre psicólogo e psiquiatra?',
      'Você pode ver os profissionais na aba Agendar. O psicólogo acompanha com conversa e terapia, e o psiquiatra é médico e avalia, por exemplo, a necessidade de medicação. Qual faz mais sentido para você?',
    ],
  },
  medicacao: {
    palavras: [
      'efeito colateral', 'posso parar o remedio', 'posso misturar', 'mistura com alcool', 'aumentar a dose', 'diminuir a dose',
      'tarja preta', 'rivotril', 'clonazepam', 'fluoxetina', 'sertralina', 'escitalopram', 'ritalina', 'antidepressivos',
      'estou tomando remedio', 'esqueci de tomar', 'esqueci o remedio', 'tomo remedio',
    ],
    respostas: [
      'Sobre medicação, eu não posso orientar dose, troca ou interrupção, e parar ou mudar por conta própria pode ser perigoso. Converse com o médico que prescreveu, ou com um farmacêutico. Se você estiver se sentindo pior ou com pensamentos de se machucar, procure atendimento. Como você está?',
      'Dúvidas sobre remédio devem ir ao seu médico, que conhece o seu caso. Posso te ajudar a anotar o que perguntar. Quer me contar o que está sentindo?',
    ],
  },
  nome_bot: {
    palavras: ['como devo te chamar', 'qual seu apelido', 'posso te chamar de'],
    so_bot: ['Pode me chamar de assistente do SafeConnection. E você, como gostaria de ser chamado(a)?'],
    so_voluntario: ['Pode me chamar de Franciele. E você, como gostaria de ser chamada ou chamado?'],
  },
  como_esta_voce: {
    palavras: ['e vc', 'como vc esta', 'como voce ta', 'e com voce', 'e voce como esta'],
    so_bot: ['Obrigado por perguntar! Estou bem e aqui por você. Mas me conta: como você está se sentindo hoje?'],
    so_voluntario: ['Estou bem, obrigada por perguntar! Mas hoje o foco é você. Como você está?'],
  },
  elogio: {
    palavras: ['voce me ajuda muito', 'voce e muito atencios', 'voce e muito gentil', 'adoro conversar com voce', 'gosto de conversar com voce'],
    respostas: [
      'Fico muito feliz de você se sentir ouvido(a). Você merece ser escutado(a). Quer continuar?',
    ],
  },
  xingamento: {
    palavras: ['burra', 'imbecil', 'inutil', 'lixo', 'site horrivel', 'chato', 'voce so repete', 'respostas iguais', 'resposta repetida'],
    respostas: [
      'Entendo que você esteja frustrado(a). Se eu estiver ajudando pouco, me diz o que seria mais útil agora: desabafar, uma técnica para acalmar ou falar com uma pessoa.',
    ],
  },
  risada: {
    palavras: ['kkkkkkk', 'kkkkkkkk', 'ahahah', 'ahah', 'hahah', 'rs', 'rsrsrs', 'lol'],
    respostas: ['Que bom ver leveza por aqui! Quer me contar o que está passando pela sua cabeça?'],
  },
  confirmacao: {
    palavras: [
      'ok', 'entendi', 'certo', 'hum', 'hmm', 'ta bom', 'beleza', 'blz', 'tudo bem', 'combinado', 'concordo', 'faz sentido', 'verdade', 'exato',
    ],
    respostas: [
      'Certo. Fico por aqui, no seu ritmo. Se quiser continuar, pode me contar mais.',
      'Combinado. Estou acompanhando. Tem algo mais que você queira dizer?',
      'Entendi. Quando você quiser, é só continuar.',
    ],
  },
  negacao: {
    palavras: ['nao quero', 'nao posso', 'nem sempre', 'acho que nao', 'nao muito'],
    respostas: [
      'Tudo bem, respeito isso. Podemos ir no seu tempo. O que você prefere fazer agora?',
    ],
  },
  saudacao: {
    palavras: ['hello', 'hey', 'ei', 'e ae', 'fala', 'salve', 'td bem', 'como vai', 'bom dia pra voce'],
    respostas: [
      'Oi! Que bom que você veio. Como você está hoje?',
      'Olá! Fico feliz de te receber aqui. Como posso te ajudar?',
      'Oi, seja bem-vindo(a)! Aqui é um espaço seguro. O que você gostaria de conversar?',
    ],
  },
  agradecimento: {
    palavras: [
      'obrigadao', 'muito obrigado', 'muito obrigada', 'obrigadinho', 'me ajudou muito', 'ajudou bastante', 'voce ajudou', 'foi bom conversar',
      'gostei de conversar', 'me senti melhor', 'melhor depois de conversar', 'ajudou demais',
    ],
    respostas: [
      'Fico muito feliz em ter ajudado. Você foi corajoso(a) em falar. Estou aqui sempre que precisar.',
      'Que bom saber que ajudou! Cuide-se, e volte quando quiser. Estamos aqui 24 horas.',
    ],
  },
  despedida: {
    palavras: [
      'ate amanha', 'ate a proxima', 'vou dormir', 'vou dormir agora', 'tenho que sair', 'preciso sair', 'depois a gente conversa',
      'conversamos depois', 'falou', 'flw', 'abraco', 'beijo', 'tchau tchau', 'adeus', 'vou encerrar', 'quero encerrar',
    ],
    respostas: [
      'Cuide-se bem! Se precisar de qualquer coisa, volte quando quiser. Estamos aqui 24 horas.',
      'Até mais! Foi bom conversar com você. Lembre-se: você não está sozinho(a).',
    ],
  },
};

// ==============================================================
// RESPOSTAS GENÉRICAS (quando nenhuma categoria combina)
// ==============================================================
const genericasComuns = [
  'Entendi. Pode continuar, eu acompanho.',
  'Isso parece ter sido importante para você. Quer me contar mais?',
  'Sinto muito se está sendo difícil. Estou aqui.',
  'Obrigado(a) por dividir isso comigo. O que mais você gostaria de dizer?',
  'Estou ouvindo com atenção. Como você se sente quando pensa nisso?',
  'Faz sentido o que você diz. E o que isso te faz sentir?',
  'Não precisa ter pressa. Vá me contando do seu jeito.',
  'Percebo que isso mexe com você. Quer falar um pouco mais?',
  'Estou aqui, ouvindo você. O que você precisa neste momento?',
  'Entendo. E há quanto tempo isso vem acontecendo?',
  'O que você sente é importante. Quer me contar mais detalhes?',
  'Isso deve ter sido bem marcante. Como você está agora, falando sobre isso?',
  'Estou com você nessa conversa. O que mais está passando pela sua cabeça?',
  'Compreendo. Se quiser, podemos ir passo a passo.',
  'Você fez bem em falar. O que você acha que poderia ajudar agora?',
  'Imagino que não seja fácil. Quer me explicar um pouco como foi?',
  'Sinto que há muita coisa aí dentro. Por onde você quer começar?',
  'Obrigado(a) por confiar em mim. Pode seguir, estou acompanhando.',
  'Entendo o que você quer dizer. Como isso tem afetado seus dias?',
  'Quer me contar o que você sentiu naquele momento?',
  'Estou aqui. E o que você gostaria que acontecesse agora?',
  'Isso faz sentido. Há mais alguma coisa que você queira desabafar?',
];

const genericasVoluntario = [
  'Estou aqui, te escutando com muita atenção. Pode continuar.',
  'Obrigada por dividir isso comigo. Você não precisa passar por isso sozinha.',
  'Eu entendo. Quero ouvir mais sobre o que você sente, no seu tempo.',
  'Imagino que seja difícil. Estou com você nessa conversa.',
  'Fico feliz que você esteja falando. Como você está se sentindo agora?',
  'Eu te escuto sem julgamento. O que mais você gostaria de dizer?',
  'Isso importa, e eu quero entender melhor. Quer me contar mais?',
  'Pode ir devagar, eu não tenho pressa. O que está mais forte em você agora?',
  'Obrigada pela confiança. Quer me contar como isso começou?',
  'Estou aqui. O que você precisa de mim neste momento: desabafar, pensar junto ou só companhia?',
  'Entendi. E como você tem cuidado de você nesses dias?',
  'Sinto muito pelo peso disso. Você não está falando sozinha, estou aqui.',
];

const genericasBot = [
  'Estou aqui para te acolher enquanto conectamos um voluntário. Se quiser, pode ir me contando.',
  'Se em algum momento você quiser falar com uma pessoa, é só pedir: posso te conectar com um voluntário.',
  'Lembre-se: se for uma emergência, o cartão de ajuda urgente do menu leva ao CVV, que atende 24 horas pelo 188.',
  'Você pode continuar me contando. Quando quiser, posso conectar você a um voluntário.',
];

const perguntasSeguimento = [
  'O que você sentiu nesse momento?',
  'E isso tem acontecido há quanto tempo?',
  'Quem mais sabe disso?',
  'O que te ajudaria agora?',
  'Como isso afeta seus dias?',
  'O que você gostaria de dizer a essa situação, se pudesse?',
  'E como está o seu corpo quando isso vem?',
  'Tem algo que costuma te dar um pouco de alívio?',
];

module.exports = { novas, ampliar, genericasComuns, genericasVoluntario, genericasBot, perguntasSeguimento };
