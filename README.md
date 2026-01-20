# Exercícios — Estrutura de Dados + Leitura de JSON (JavaScript)

Este repositório contém uma sequência de atividades para praticar **estrutura de dados**, **leitura de JSON** e iteração com **loops** em **JavaScript** (com foco em `for...in` e `for...of`), usando uma base com **clientes**, **produtos** e **vendas**.

---

## Objetivos do treino

- Ler e percorrer dados em formato JSON
- Entender a diferença de iteração em **arrays** e em **objetos**
- Praticar:
  - filtros (ex.: clientes ativos, produtos com estoque)
  - contagens (ex.: quantidade de tags)
  - acesso a estruturas aninhadas (arrays dentro de objetos)

---

## Estrutura do projeto

Exemplo de organização:

Atividade 1 — Leitura básica (clientes)
Enunciado

Usando loops, faça:

Imprima todos os nomes dos clientes.

Imprima apenas os clientes com ativo = true.

Para cada cliente, imprima: nome - quantidade de tags.

O que foi implementado

Filtra clientes ativo == true

Imprime nome

Conta a quantidade de tags através de iteração
------------------------------------------------------
Atividade 2 — Objeto pagamento (vendas)
Enunciado

Percorra o array de vendas e, para cada venda:

Mostre o tipo de pagamento e o número de parcelas.

(Extra para treino de objeto) Liste também as propriedades do objeto pagamento como chave: valor.

O que foi implementado

Imprime:

pagamento.tipo

pagamento.parcelas
------------------------------------------------------
Atividade 3 — Estoque de produtos
Enunciado

Percorra o array de produtos e:

Liste os produtos com estoque == 0 (ruptura).

Liste os produtos com estoque > 0 mostrando:

sku

nome

estoque
