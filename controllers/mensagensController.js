import prisma from '../prisma/client.js'; // importa o singleton do Prisma

// GET /mensagens — lista todas as mensagens (mais recentes primeiro, com dados do autor)
export async function listarMensagens(req, res, next) {
  try{
    const mensagens = await prisma.mensagem.findMany({
      orderBy: { criadoEm: 'desc' },  // mais recente primeiro
      include: {
        autor: {                        // traz dados do autor junto
          select: {
            nome: true,                 // nome do autor
            fotoUrl: true,              // foto do autor
          },
        },
      },
    });
    res.json(mensagens); // retorna a lista com autor embutido
  }catch (erro) {
    next(erro);
  }
}

// --- Stubs para o desafio do aluno ---

// 🎯 POST /mensagens — cria uma nova mensagem
// Siga o mesmo padrão do criarAluno
// Valide que texto não está vazio (400 se faltar)
export async function criarMensagem(req, res, next) {
  try{
    // 1. Extraia texto, imagemUrl e autorId de req.body
    const { id, texto, imagemUrl,autorId } = req.body;
    // 2. Valide: se texto não existir, retorne 400
    if (!texto) {
      return res.status(400).json({ erro: 'O campo texto é obrigatório' });
    }
    // 3. Crie com prisma.mensagem.create()
    const mensagemCriada = await prisma.mensagem.create({ 
      data: {id, texto, imagemUrl,autorId}, 
    });
    // 4. Retorne 201 com a mensagem criada
    res.status(201).json(mensagemCriada);
  } catch(erro){
    next(erro);
  }
}

// 🎯 DELETE /mensagens/:id — deleta uma mensagem
// Siga o mesmo padrão do deletarAluno
export async function deletarMensagem(req, res, next) {
  const { id } = req.params;
  try {
    await prisma.mensagem.delete({ 
      where: { id: Number(id) }, 
    });
    res.status(204).end();
  } catch (erro) {
    res.status(404).json({ erro: 'Mensagem não encontrada' });
  }
}