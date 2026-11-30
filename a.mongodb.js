// AV2 Pratica - Projeto Final no Laboratorio
// Cenario C: E-commerce de tecnologia e hardware
//
// Justificativa NoSQL:
// Produtos de categorias diferentes podem ter especificacoes tecnicas distintas,
// sem exigir que todos os documentos tenham os mesmos campos. Arrays e documentos
// incorporados tambem permitem guardar itens e dados de entrega junto ao pedido.
// Esse modelo facilita a evolucao do catalogo e pode ser distribuido horizontalmente
// conforme o volume de produtos e pedidos cresce.

use("ProjetoAV2_EcommerceDB");

// ETAPA 1 - Arquitetura, modelagem e povoamento
// Cria as colecoes se ainda nao existirem.
["Produtos", "Clientes", "Pedidos"].forEach((nomeColecao) => {
  if (!db.getCollectionNames().includes(nomeColecao)) {
    db.createCollection(nomeColecao);
  }
});

// Remove somente os dados desta demonstracao, preservando outros documentos.
var marcadorProjeto = "AV2_2026";
db.Produtos.deleteMany({ projetoAV2: marcadorProjeto });
db.Clientes.deleteMany({ projetoAV2: marcadorProjeto });
db.Pedidos.deleteMany({ projetoAV2: marcadorProjeto });

// Um documento inserido com insertOne.
// O objeto especificacoes varia conforme o tipo de produto (schema-less).
db.Produtos.insertOne({
  projetoAV2: marcadorProjeto,
  nome: "Notebook Orion 15",
  categoria: "notebook",
  preco: 4299.9,
  estoque: 12,
  ativo: true,
  especificacoes: {
    processador: "Ryzen 7",
    memoriaGB: 16,
    armazenamento: "SSD 1 TB",
  },
  tags: ["trabalho", "estudo"],
});

// Outros produtos inseridos em lote. As especificacoes nao precisam ser iguais.
db.Produtos.insertMany([
  {
    projetoAV2: marcadorProjeto,
    nome: "Mouse Gamer Viper",
    categoria: "periferico",
    preco: 189.9,
    estoque: 4,
    ativo: true,
    especificacoes: {
      dpi: 16000,
      botoes: 6,
      iluminacaoRGB: true,
    },
    tags: ["gamer", "usb"],
  },
  {
    projetoAV2: marcadorProjeto,
    nome: "Monitor View 27",
    categoria: "monitor",
    preco: 1399.0,
    estoque: 7,
    ativo: true,
    especificacoes: {
      tamanhoPolegadas: 27,
      resolucao: "2560x1440",
      taxaAtualizacaoHz: 165,
    },
    tags: ["gamer", "imagem"],
  },
  {
    projetoAV2: marcadorProjeto,
    nome: "Teclado Mecanico K2",
    categoria: "periferico",
    preco: 349.5,
    estoque: 3,
    ativo: true,
    especificacoes: {
      layout: "ABNT2",
      tipoSwitch: "marrom",
    },
    tags: ["gamer", "mecanico"],
  },
  {
    projetoAV2: marcadorProjeto,
    nome: "SSD Flash 1 TB",
    categoria: "armazenamento",
    preco: 599.9,
    estoque: 20,
    ativo: true,
    especificacoes: {
      capacidadeGB: 1000,
      interface: "NVMe",
      leituraMBs: 3500,
    },
    tags: ["upgrade", "rapido"],
  },
]);

// Clientes com arrays e dados de contato incorporados.
db.Clientes.insertMany([
  {
    projetoAV2: marcadorProjeto,
    nome: "Ana Souza",
    email: "ana@example.com",
    ativo: true,
    telefones: ["11988887777"],
    favoritos: ["Notebook Orion 15"],
  },
  {
    projetoAV2: marcadorProjeto,
    nome: "Bruno Lima",
    email: "bruno@example.com",
    ativo: true,
    telefones: ["11977776666", "11977775555"],
    favoritos: ["Mouse Gamer Viper", "Teclado Mecanico K2"],
  },
  {
    projetoAV2: marcadorProjeto,
    nome: "Carla Mendes",
    email: "carla@example.com",
    ativo: true,
    telefones: ["11966665555"],
    favoritos: ["Monitor View 27"],
  },
]);

// Pedidos guardam endereco, pagamento e itens como documentos/arrays incorporados.
db.Pedidos.insertMany([
  {
    projetoAV2: marcadorProjeto,
    cliente: "Ana Souza",
    cidade: "Sao Paulo",
    status: "Concluido",
    total: 4489.8,
    pagamento: { metodo: "Cartao", parcelas: 3 },
    enderecoEntrega: { rua: "Rua das Flores", numero: 120, cep: "01010-000" },
    itens: [
      { produto: "Notebook Orion 15", quantidade: 1, precoUnitario: 4299.9 },
      { produto: "Mouse Gamer Viper", quantidade: 1, precoUnitario: 189.9 },
    ],
  },
  {
    projetoAV2: marcadorProjeto,
    cliente: "Bruno Lima",
    cidade: "Campinas",
    status: "Concluido",
    total: 949.4,
    pagamento: { metodo: "Pix" },
    enderecoEntrega: { rua: "Av. Central", numero: 45, cep: "13010-100" },
    itens: [
      { produto: "Teclado Mecanico K2", quantidade: 1, precoUnitario: 349.5 },
      { produto: "SSD Flash 1 TB", quantidade: 1, precoUnitario: 599.9 },
    ],
  },
  {
    projetoAV2: marcadorProjeto,
    cliente: "Carla Mendes",
    cidade: "Sao Paulo",
    status: "Concluido",
    total: 1399.0,
    pagamento: { metodo: "Cartao", parcelas: 2 },
    enderecoEntrega: { rua: "Rua do Comercio", numero: 88, cep: "02020-000" },
    itens: [
      { produto: "Monitor View 27", quantidade: 1, precoUnitario: 1399.0 },
    ],
    observacao: "Entregar no periodo da tarde",
  },
  {
    projetoAV2: marcadorProjeto,
    cliente: "Ana Souza",
    cidade: "Sao Paulo",
    status: "Cancelado",
    total: 599.9,
    pagamento: { metodo: "Pix" },
    enderecoEntrega: { rua: "Rua das Flores", numero: 120, cep: "01010-000" },
    itens: [{ produto: "SSD Flash 1 TB", quantidade: 1, precoUnitario: 599.9 }],
  },
]);

// ETAPA 2 - Consultas de leitura e filtros avancados

// 1. Comparacao numerica: produtos com preco maior que R$ 500.
db.Produtos.find({ preco: { $gt: 500 } });

// 2. Operador $in: produtos de mais de uma categoria.
db.Produtos.find({ categoria: { $in: ["periferico", "monitor"] } });

// 3. Projecao: exibe somente nome, categoria e preco, ocultando _id.
db.Produtos.find({ ativo: true }, { _id: 0, nome: 1, categoria: 1, preco: 1 });

// ETAPA 3 - Manipulacao e manutencao de dados

// 1. Altera somente o preco do produto indicado, preservando seus outros campos.
db.Produtos.updateOne(
  { nome: "Mouse Gamer Viper" },
  { $set: { preco: 179.9 } },
);

// 2. Atualiza em lote o status de todos os produtos com estoque abaixo de 5.
db.Produtos.updateMany(
  { estoque: { $lt: 5 } },
  { $set: { reposicaoNecessaria: true } },
);

// 3. Acrescenta um novo favorito ao array existente, sem substituir os anteriores.
db.Clientes.updateOne(
  { nome: "Ana Souza" },
  { $push: { favoritos: "SSD Flash 1 TB" } },
);

// 4. Remove somente o pedido cancelado; o filtro nao e vazio.
db.Pedidos.deleteOne({ status: "Cancelado", cliente: "Ana Souza" });

// ETAPA 4 - Inteligencia analitica com Aggregation Pipeline

// Pipeline 1: faturamento e ticket medio por cidade, considerando pedidos concluidos.
db.Pedidos.aggregate([
  { $match: { status: "Concluido" } },
  {
    $group: {
      _id: "$cidade",
      faturamentoTotal: { $sum: "$total" },
      ticketMedio: { $avg: "$total" },
    },
  },
  { $sort: { faturamentoTotal: -1 } },
]);

// Pipeline 2: resumo amigavel de faturamento por forma de pagamento.
db.Pedidos.aggregate([
  { $match: { status: "Concluido" } },
  {
    $group: {
      _id: "$pagamento.metodo",
      valorTotal: { $sum: "$total" },
      quantidade: { $sum: 1 },
    },
  },
  {
    $project: {
      _id: 0,
      formaDePagamento: "$_id",
      faturamentoTotal: "$valorTotal",
      quantidadeDePedidos: "$quantidade",
    },
  },
  { $sort: { faturamentoTotal: -1 } },
]);
