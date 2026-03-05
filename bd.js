  const { Sequelize, DataTypes } = require("sequelize");

// Conexão com o banco de dados
const sequelize = new Sequelize("meu_banco", "postgres", "2020", {
  host: "localhost",
  dialect: "postgres",
});

// Teste de conexão
sequelize.authenticate()
  .then(() => {
    console.log("Conexão com o banco de dados realizada com sucesso.");
  })
  .catch((error) => {
    console.error("Erro ao conectar ao banco de dados:", error);
  });

// Definição da tabela Tb_Usuario
const TbUsuario = sequelize.define(
  "Tb_Usuario",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    nome: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    descricao: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    email: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },

    senha: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    tipoUsuario: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "tipoUsuario", // importante por causa das aspas no Postgres
    },

    foto: {
      type: DataTypes.TEXT, // pode ser URL ou base64
      allowNull: true,
    },
  },
  {
    tableName: "Tb_Usuario",
    timestamps: false,
  }
);

// Exportação
module.exports = {
  sequelize,
  TbUsuario,
};