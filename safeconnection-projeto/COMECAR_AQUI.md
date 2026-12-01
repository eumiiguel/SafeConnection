# Comece por aqui - SafeConnection

## Passo 1 - Banco de dados

**Atalho para a demonstração:** depois de criar o banco (passo 1 abaixo), rode `database/preparar_demo.sql`. Ele cadastra os profissionais e gera horários para os próximos 150 dias, e pode ser rodado quantas vezes quiser (não duplica nada). Se a tela de profissionais aparecer vazia ou a de agendar ficar sem horários, é só rodar de novo.

**Pasta nova / banco novo:** no MySQL Workbench, rode nesta ordem:
1. `database/safeconnection_banco.sql` (cria o banco e as 12 tabelas; pode rodar de novo sem medo, não apaga nada)
2. `database/seeds_profissionais.sql`
3. `database/seeds_horarios.sql`

**Você já tinha o banco de antes?** Rode só:
- `database/migracao_admin.sql` (se ainda não tem a tabela de administradores)
- `database/atualizar_acentos.sql` (coloca os acentos nas bios dos profissionais que já estão gravadas)

## Passo 2 - Backend

1. Abra esta pasta no VS Code.
2. Terminal: `cd backend`
3. O `.env` já vem preenchido com a senha 1234. Se a sua senha do MySQL for outra, edite o `.env`.
4. `npm install` (só na primeira vez em cada pasta)
5. `npm run dev` e espere aparecer "Servidor rodando em http://localhost:3000".

## Todo dia

1. `cd backend` e `npm run dev` (deixe o terminal aberto)
2. Botão direito em `frontend/index.html` > Open with Live Server

## Como o chat funciona (para a apresentação)

- O cérebro do chat fica em `backend/respostas.js` (59 categorias, sem IA paga). Ele pontua as categorias, repete o que a pessoa disse ("Você disse que está se sentindo mal...") e evita repetir respostas.
- Para adicionar assuntos novos: copie uma categoria de `CATEGORIAS` em `respostas.js`. Palavras-chave sempre minúsculas e SEM acento.
- O bot fala como assistente virtual; depois que a Franciele assume, ela responde como pessoa.
- Depois da primeira mensagem aparece a caixa com: Conectar com um voluntário / Reiniciar / Encerrar.
- Se a pessoa digitar algo como "quero falar com um voluntário" a qualquer momento, também conecta.
- Depois de 8 segundos, "Franciele" assume e continua respondendo às mensagens.
- Mensagens de risco (ex.: falar em não querer mais viver) sempre apontam para o botão de ajuda urgente / CVV.

## Ligação

O ícone de telefone do chat e o botão "Iniciar chamada" do menu abrem o Google Meet (`frontend/js/api.js`, constante `LINK_LIGACAO_MEET`). Ative "Acesso rápido" nas configurações da chamada para visitantes entrarem sem aprovação. Cada clique em "Iniciar chamada" aparece no painel do voluntário em "Chamadas aguardando".

## Telas do site

Paciente: `login`, `cadastro`, `recuperar-senha`, `menu`, `chat`, `profissionais`, `profissional-detalhe`, `agendar`, `minhas-consultas`, `lembretes`, `notificacoes`, `artigos`, `privacidade`, `idioma`, `conta`.
Voluntário: `voluntario-login`, `voluntario-cadastro`, `voluntario-painel`, `voluntario-chat`.
Admin: `admin-login`, `admin-cadastro`, `admin`.

Nesta versão **não há nenhum SQL novo para rodar**. As fotos dos profissionais são de exemplo (precisam de internet; sem internet aparecem as iniciais). No "esqueci minha senha", o código aparece na tela (modo demonstração, controlado por `MODO_DEMO_CODIGO` no `.env`) e também no terminal do servidor.

Veja o `ROTEIRO_APRESENTACAO.md` para um passo a passo da apresentação.

## Acessibilidade e respiração guiada (novidade)

- **Botão flutuante** no canto inferior direito de toda página logada: aumenta/diminui a fonte do site inteiro (A+ / A-) e liga um modo de **alto contraste** (fundo preto, texto branco, destaques em amarelo). A preferência fica salva no navegador e continua ligada ao trocar de página.
- **Respiração guiada** (`respiracao.html`, atalho no menu): um círculo que cresce e encolhe no ritmo 4s inspira - 4s segura - 6s expira - 2s segura, com contador de ciclos.

Nenhuma das duas mexe no banco de dados nem precisa de configuração.

## Biblioteca do chat (ampliada)

O chat agora tem **122 categorias, mais de 2.400 palavras-chave e mais de 400 respostas**, cobrindo ansiedade, pânico, depressão, isolamento, solidão, luto, trauma, sono, vícios, trabalho, TCC, relacionamentos e dúvidas sobre o site. O bot e a Franciele têm vozes diferentes. Frases de risco (suicídio, automutilação, violência, emergência) sempre trazem CVV 188, SAMU 192 ou polícia 190.

Arquivos: `backend/respostas.js` (motor), `respostas_extra_a.js` e `respostas_extra_b.js` (conteúdo). Para ampliar: copie uma categoria, com palavras-chave em minúsculas e SEM acento, e reinicie o servidor.

## Segurança da API (novidade)

Agora a API exige login. Quem entra recebe um token assinado que o site envia sozinho em toda chamada:
- paciente só acessa os próprios dados e as próprias conversas;
- voluntário só acessa a fila e as conversas que assumiu;
- painel de admin só com conta de admin;
- 8 senhas erradas seguidas bloqueiam o login por 10 minutos;
- para criar uma conta de admin é preciso o **código de autorização** (`CODIGO_ADMIN` no `.env`, padrão `safeconnection2026`; troque antes de usar de verdade).

**Se você já estava logado antes de atualizar, o site pede login de novo uma vez. É normal.**

**Chave de segurança:** se algo estranho acontecer na apresentação (ex.: mensagem de "sessão inválida" em loop), abra `backend/.env`, troque `AUTENTICACAO=true` por `AUTENTICACAO=false`, reinicie o servidor (Ctrl+C e `npm run dev`) e o site volta a funcionar sem exigir token.

## Fotos dos profissionais

Os avatares ficam em `frontend/assets/profissionais/` e funcionam sem internet. Para usar uma foto real, coloque o arquivo nessa pasta e rode no Workbench:
`UPDATE profissionais SET foto_url = 'assets/profissionais/ana.jpg' WHERE email = 'ana.martins@safeconnection.com';`

## Avisos

- A "Franciele" é uma simulação feita para a apresentação do TCC. Não use com pessoas reais sem trocar por atendimento humano de verdade.
- Para uso público real ainda faltariam HTTPS, hospedagem e trocar `SEGREDO_TOKEN` e `CODIGO_ADMIN` do `.env`.
- Ao editar o código: nomes de arquivo, classes CSS, ids e colunas do banco ficam SEM acento. Acento só no texto que aparece na tela.
