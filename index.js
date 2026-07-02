import express from 'express';             // importa o Express
import logger from './middlewares/logger.js';   
import alunosRouter from './routes/alunos.js'; // importa o router de alunos <- NOVO

const app = express();      // cria a aplicação Express
const PORT = 3000;          // porta do servidor

app.use(express.json());    // 1º — parseia JSON do body
app.use(logger);            // 2º — registra log de cada requisição

// rotas
app.get('/', (req, res) => {
  res.json({ mensagem: 'Yearbook API está no ar! 🎓' });
});

app.get('/status', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.use('/alunos', alunosRouter);

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

export default app;