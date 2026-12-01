require('dotenv').config();
const express = require('express');
const cors = require('cors');

const usuariosRoutes = require('./routes/usuarios');
const especialidadesRoutes = require('./routes/especialidades');
const authRoutes = require('./routes/auth');
const profissionaisRoutes = require('./routes/profissionais');
const chatRoutes = require('./routes/chat');
const consultasRoutes = require('./routes/consultas');
const voluntariosRoutes = require('./routes/voluntarios');
const lembretesRoutes = require('./routes/lembretes');
const notificacoesRoutes = require('./routes/notificacoes');
const adminRoutes = require('./routes/admin');
const chamadasRoutes = require('./routes/chamadas');
const { identificar } = require('./sessao');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(identificar);

app.get('/', (req, res) => {
  res.send('API do SafeConnection rodando');
});

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/especialidades', especialidadesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/profissionais', profissionaisRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/consultas', consultasRoutes);
app.use('/api/voluntarios', voluntariosRoutes);
app.use('/api/lembretes', lembretesRoutes);
app.use('/api/notificacoes', notificacoesRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/chamadas', chamadasRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
