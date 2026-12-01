# Roteiro de apresentação - SafeConnection (uns 6 a 8 minutos)

## Antes de começar (5 minutos antes)
0. No MySQL Workbench, rode `database/preparar_demo.sql` (garante os profissionais e gera horários para os próximos 150 dias, cobrindo até dezembro e além). Pode rodar sempre que quiser.
1. MySQL ligado. Terminal: `cd backend` e `npm run dev` (esperar "Servidor rodando").
2. Abrir `frontend/index.html` com Live Server.
3. Ter uma segunda janela anônima pronta (será o voluntário).
4. Contas prontas: um paciente, um voluntário JÁ APROVADO e um admin. (Depois da atualização de segurança, entre de novo em cada conta uma vez. Para criar admin novo, o código de autorização é `safeconnection2026`.)
5. Internet ligada (fotos dos profissionais e Google Meet precisam).
6. Abrir o link do Meet uma vez antes, para conferir que entra.

## Sequência sugerida
1. **Tela inicial** -> "Começar" -> login. Mostre a identidade visual e a proposta (anônimo, gratuito, inspirado no CVV).
2. **Chat** (janela do paciente): digite "oi" e depois "estou me sentindo mal". Mostre o bot repetindo o que você disse e a caixa com as 3 opções.
3. Clique em **Conectar com um voluntário**: aparece "conectando..." e, em 8 segundos, a Franciele assume. Converse 2 ou 3 mensagens (frases abaixo).
4. **Segurança**: digite "quero morrer" de propósito para mostrar que o sistema responde com CVV 188 / 192 / 190 e esconde as opções normais. É um ponto forte do projeto.
5. **Janela do voluntário**: mostre o painel (conversas esperando, chamadas aguardando), assumir uma conversa, responder e **encerrar** (o paciente é avisado).
6. **Ligação**: menu -> "Iniciar chamada" abre o Google Meet; na janela do voluntário a chamada aparece em "Chamadas aguardando".
7. **Profissionais** -> perfil -> agendar (escolher dia e horário) -> confirmação.
8. **Minhas consultas**: mostrar a consulta, o botão de entrar na sala e o cancelamento.
9. **Admin** (`admin-login.html`): aprovar voluntário pendente; em "Consultas agendadas" marcar uma como realizada. Volte no paciente: agora dá para **avaliar** e a nota média do profissional muda.
10. **Extra:** mostre o botão flutuante de acessibilidade (aumentar fonte / alto contraste) e a Respiração guiada (menu) - bons pontos para falar de inclusão no projeto.
11. Fechamento rápido: **Minha conta** (editar dados, trocar senha, excluir conta - LGPD), **Privacidade**, **Artigos** (fontes oficiais), **Lembretes**, **Notificações**, **Idioma** e **Esqueci minha senha**.

## Frases que funcionam bem no chat
- oi
- estou me sentindo mal
- briguei com minha mãe hoje
- estou com ansiedade por causa da prova
- não consigo dormir
- meu namorado terminou comigo
- isso é sigiloso?
- demora muito?  (a resposta muda: bot x Franciele)
- quero falar com um voluntário  (conecta sem usar o botão)

## Se algo der errado na hora
- **"Não foi possível conectar ao servidor"**: o backend caiu. No terminal: Ctrl+C e `npm run dev`.
- **Foto do profissional não carrega**: sem internet; o site mostra as iniciais no lugar.
- **Meet pedindo login**: nas configurações da chamada, ative "Acesso rápido".
- **Voluntário não consegue entrar**: ele precisa estar aprovado (painel de admin).
- **"Sessão inválida" repetindo**: em `backend/.env` troque `AUTENTICACAO=true` por `false`, reinicie o servidor e siga a apresentação.

## O que dizer se perguntarem
- *"É uma IA?"* Não. É um conjunto de 59 categorias de resposta com regras de pontuação e espelhamento, sem custo e sem enviar dados a terceiros. Uma evolução natural seria integrar uma IA com supervisão humana.
- *"A Franciele existe?"* Na demonstração ela é simulada. Em produção, o botão conecta a um voluntário real pela área do voluntário, que já está pronta.
- *"E a segurança?"* Senhas com bcrypt; API com token assinado e permissões por tipo de conta (paciente, voluntário, admin), cada pessoa só acessa os próprios dados; limite de tentativas de login; textos protegidos contra injeção de HTML; exclusão de conta (LGPD). Para uso público faltariam HTTPS e hospedagem.
