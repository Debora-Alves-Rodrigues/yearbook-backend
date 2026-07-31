import 'dotenv/config';   
import express from 'express';             // importa o Express
import cors from 'cors';  
import logger from './middlewares/logger.js';   
import tratarErro from './middlewares/erro.js';
import alunosRouter from './routes/alunos.js'; // importa o router de alunos <- NOVO
import mensagensRouter from './routes/mensagens.js'; // novo import

const app = express();      // cria a aplicação Express
const PORT = process.env.PORT || 3000;  // lê do .env, com fallback para 3000

app.use(cors());            // 1º — libera CORS para qualquer origem
app.use(express.json());    // 2º — parseia body JSON
app.use(logger);            // 3º — registra log

// rotas
app.get('/', (req, res) => {
  res.json({ mensagem: 'Yearbook API está no ar! 🎓' });
});

app.get('/status', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.use('/alunos', alunosRouter);
app.use('/mensagens', mensagensRouter); // registra rotas de mensagens

app.use(tratarErro);

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

export default app;