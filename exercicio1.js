export const data = {
  "loja": "Tech&Food",
  "data": "2026-01-20",
  "clientes": [
    {
      "id": 1,
      "nome": "Carlos",
      "idade": 22,
      "ativo": true,
      "tags": ["vip", "cartao"],
      "enderecos": [
        { "tipo": "casa", "cidade": "Florianopolis", "uf": "SC" },
        { "tipo": "trabalho", "cidade": "Sao Jose", "uf": "SC" }
      ]
    },
    {
      "id": 2,
      "nome": "Yuri",
      "idade": 19,
      "ativo": false,
      "tags": ["pix"],
      "enderecos": [
        { "tipo": "casa", "cidade": "Palhoca", "uf": "SC" }
      ]
    },
    {
      "id": 3,
      "nome": "Joao",
      "idade": 27,
      "ativo": true,
      "tags": [],
      "enderecos": []
    }
  ],
  "produtos": [
    {
      "sku": "A100",
      "nome": "Teclado",
      "preco": 99.9,
      "estoque": 12,
      "categorias": ["perifericos"]
    },
    {
      "sku": "A200",
      "nome": "Mouse",
      "preco": 59.9,
      "estoque": 0,
      "categorias": ["perifericos"]
    },
    {
      "sku": "F100",
      "nome": "Guioza",
      "preco": 28.0,
      "estoque": 80,
      "categorias": ["alimentos", "congelados"]
    }
  ],
  "vendas": [
    {
      "id": 501,
      "idCliente": 1,
      "itens": [
        { "sku": "A100", "qt": 1 },
        { "sku": "F100", "qt": 2 }
      ],
      "pagamento": { "tipo": "cartao", "parcelas": 2 }
    },
    {
      "id": 502,
      "idCliente": 2,
      "itens": [
        { "sku": "A200", "qt": 1 }
      ],
      "pagamento": { "tipo": "pix", "parcelas": 1 }
    }
  ]
}

