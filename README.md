# AV2 Pratica - Projeto Final MongoDB

## Cenario escolhido

Opcao C: E-commerce de Tecnologia e Hardware.

O projeto gerencia produtos, clientes e pedidos de uma loja de hardware.

## Colecoes

- **Produtos:** catalogo de notebooks, perifericos, monitores e armazenamento.
- **Clientes:** dados dos clientes, contatos em array e lista de favoritos.
- **Pedidos:** pedidos com endereco, pagamento e itens incorporados.

## Por que MongoDB/NoSQL

Cada categoria de produto pode possuir especificacoes tecnicas diferentes.
Por exemplo, um notebook tem processador e memoria, enquanto um monitor tem
tamanho e taxa de atualizacao. Em um modelo relacional tradicional seria
necessario criar varias tabelas ou varias colunas, tornando a estrutura mais
rígida.

No MongoDB, os documentos podem ter atributos distintos na mesma colecao
(schema-less). Documentos incorporados permitem guardar endereco e pagamento
dentro do pedido, e arrays permitem guardar varios telefones, favoritos e
itens. Essa flexibilidade facilita a evolucao do catalogo. O banco tambem pode
ser distribuido em varios servidores para lidar com o crescimento de produtos,
clientes e pedidos (escalabilidade horizontal).

## Como executar

1. Abra o arquivo `a.js` no VS Code com a extensao MongoDB ou use o MongoDB Shell.
2. Conecte-se ao seu cluster local.
3. Execute o arquivo inteiro, do inicio ao fim.

O script remove o banco ao iniciar e o recria com dados de exemplo, permitindo
que seja executado varias vezes sem criar documentos duplicados.
