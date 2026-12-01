# SafeConnection

Apoio emocional anonimo, inspirado no CVV. Chat 24h com bot e area do voluntario, ligacao 24h via Google Meet, agendamento com profissionais, lembretes, notificacoes, artigos e painel de administracao.

Leia `COMECAR_AQUI.md` para o passo a passo de configuracao.

## Estrutura

```
safeconnection-projeto/
├── backend/          -> API em Node.js + Express, conecta no MySQL
│   ├── config/db.js
│   ├── routes/        -> uma rota por entidade
│   ├── server.js
│   └── .env            -> ja vem preenchido (senha 1234 - troque se a sua for diferente)
├── frontend/          -> site em HTML + CSS + JavaScript puro
│   ├── css/
│   ├── js/
│   └── *.html          -> uma pagina por tela
└── database/
    ├── safeconnection_banco.sql   -> schema completo (12 tabelas)
    ├── seeds_profissionais.sql
    ├── seeds_horarios.sql
    └── migracao_admin.sql
```

## Contatos configurados no codigo

- Botao "Iniciar chamada" (menu) e icone de telefone (topo do chat): abrem `https://meet.google.com/atr-hjuh-uup` (constante `LINK_LIGACAO_MEET` em `frontend/js/api.js`)
- Card de emergencia no menu: leva ao site oficial do CVV (`cvv.org.br`)
- Nome usado na simulacao de voluntario no chat: "Franciele" (constante `NOME_VOLUNTARIO_SIMULADO` em `backend/routes/chat.js`)

Ver `COMECAR_AQUI.md` para avisos importantes antes de qualquer uso real do site.
"# SafeConnection" 
