 // Importa o framework Express
const express = require("express");

// Importa o CORS
const cors = require("cors");

// Importa a conexão e o model TbUsuario
const { sequelize, TbUsuario } = require("./bd");

// Cria a aplicação Express
const app = express();

// ============================
// MIDDLEWARES
// ============================

app.use(cors());
app.use(express.json());

// Porta do servidor
const PORT = 3000;

// ============================
// GET – LISTAR TODOS
// ============================

app.get("/usuarios", async (req, res) => {
  try {
    const usuarios = await TbUsuario.findAll();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar usuários" });
  }
});

// ============================
// GET – BUSCAR POR ID
// ============================

app.get("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await TbUsuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar usuário" });
  }
});

// ============================
// POST – CRIAR USUÁRIO
// ============================

app.post("/usuarios", async (req, res) => {
  try {
    const { nome, descricao, email, senha, tipoUsuario, foto } = req.body;

    const novoUsuario = await TbUsuario.create({
      nome,
      descricao,
      email,
      senha,
      tipoUsuario,
      foto,
    });

    res.status(201).json(novoUsuario);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao criar usuário" });
  }
});

// ============================
// PUT – ATUALIZAR USUÁRIO
// ============================

app.put("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, descricao, email, senha, tipoUsuario, foto } = req.body;

    const usuario = await TbUsuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    usuario.nome = nome;
    usuario.descricao = descricao;
    usuario.email = email;
    usuario.senha = senha;
    usuario.tipoUsuario = tipoUsuario;
    usuario.foto = foto;

    await usuario.save();

    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao atualizar usuário" });
  }
});

// ============================
// DELETE – EXCLUIR USUÁRIO
// ============================

app.delete("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await TbUsuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({ erro: "Usuário não encontrado" });
    }

    await usuario.destroy();

    res.status(200).json({ mensagem: "Usuário excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao excluir usuário" });
  }
});

// ============================
// INICIALIZAÇÃO DO SERVIDOR
// ============================

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});
